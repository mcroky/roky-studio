// Single-purpose Workers Free service. No R2, public object URLs or key directory.
// A letter ID locates ciphertext only. The AES key stays in the sender's URL fragment.
const origin='https://mcroky.github.io';
const cors={
  'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Max-Age':'600',
  'Vary':'Origin','Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff',
  'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'",'Referrer-Policy':'no-referrer'
};
const json=(data,status=200)=>Response.json(data,{status,headers:cors});
const fail=(error,status)=>json({error},status);
const empty=()=>new Response(null,{status:204,headers:cors});
const base='/v1/letters';
const max=8*1024*1024, block=512*1024, capacity=1500*1024*1024, day=86400000;
const letter=/^\/v1\/letters\/([0-9a-f]{32})$/;
const hex=arr=>Array.from(arr,n=>n.toString(16).padStart(2,'0')).join('');
const key=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const digest=async token=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))));
function same(a,b){
  if(a.length!==b.length)return false;
  let diff=0;
  for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);
  return diff===0;
}
export default {
  async fetch(req,env){
    try{
      const {pathname,search}=new URL(req.url),m=req.method;
      if(pathname==='/v1/status'&&m==='GET')return json({version:1,enabled:!!env.MAIL,max,capsule:true});
      if(req.headers.get('Origin')!==origin)return fail('origin',403);
      if(pathname!==base&&!letter.test(pathname))return fail('route',404);
      if(m==='OPTIONS')return empty();
      const send=pathname===base;
      if(send?m!=='POST':!['GET','DELETE'].includes(m))return fail('method',405);
      if(send){
        if(!/^\?days=(1|7|30)(&open=\d{13})?$/.test(search))return fail('lifetime',400);
        const n=Number(req.headers.get('Content-Length'));
        if(req.headers.get('Content-Type')!=='application/octet-stream'||req.headers.has('Content-Encoding'))return fail('type',415);
        if(!Number.isSafeInteger(n)||n<64||n>max)return fail('size',413);
      }else if(search||Number(req.headers.get('Content-Length')||0)!==0)return fail('format',400);
      if(m==='DELETE'&&!/^Bearer [a-f0-9]{64}$/.test(req.headers.get('Authorization')||''))return fail('owner',403);
      const limiter=send?env.SEND_LIMIT:env.OPEN_LIMIT;
      const ip=req.headers.get('CF-Connecting-IP')||'unknown';
      if(!(await limiter.limit({key:ip})).success)return fail('rate',429);
      // The edge may expose an empty DELETE as a non-null stream. Never
      // forward that stream, cookies or any unrelated client headers.
      const mail=env.MAIL.get(env.MAIL.idFromName('sealed-v1'));
      if(send)return await mail.fetch(req);
      const headers=m==='DELETE'?{Authorization:req.headers.get('Authorization')}:{};
      return await mail.fetch(new Request(req.url,{method:m,headers}));
    }catch{return fail('busy',503)}
  }
};
export class SealedLetters {
  constructor(ctx){
    this.store=ctx.storage;
    this.sql=ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS inbox(id TEXT PRIMARY KEY, receipt TEXT NOT NULL, expiry INTEGER NOT NULL, bytes INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS scheduled(id TEXT PRIMARY KEY, opens INTEGER NOT NULL)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS due ON inbox(expiry)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS chunks(id TEXT, seq INTEGER, part BLOB NOT NULL, PRIMARY KEY(id,seq))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS usage(k INTEGER PRIMARY KEY, bytes INTEGER, count INTEGER, today INTEGER, sent INTEGER)');
    this.sql.exec('INSERT OR IGNORE INTO usage VALUES(1,0,0,0,0)');
  }
  first(q,...args){return Array.from(this.sql.exec(q,...args))[0]}
  remove(row){
    this.sql.exec('DELETE FROM chunks WHERE id=?',row.id);
    this.sql.exec('DELETE FROM scheduled WHERE id=?',row.id);
    this.sql.exec('DELETE FROM inbox WHERE id=?',row.id);
    this.sql.exec('UPDATE usage SET bytes=bytes-?, count=count-1 WHERE k=1',row.bytes);
  }
  async schedule(){
    const first=this.first('SELECT expiry FROM inbox ORDER BY expiry LIMIT 1');
    if(first)await this.store.setAlarm(Math.max(Date.now()+1000,first.expiry));
    else await this.store.deleteAlarm();
  }
  async alarm(){
    this.store.transactionSync(()=>{
      const due=Array.from(this.sql.exec('SELECT id,bytes FROM inbox WHERE expiry<=? ORDER BY expiry LIMIT 12',Date.now()));
      for(const row of due)this.remove(row);
    });
    await this.schedule();
  }
  async fetch(req){
    const url=new URL(req.url);
    if(req.method==='POST'){
      const buf=await req.arrayBuffer(),n=buf.byteLength;
      if(n<64||n>max||n!==Number(req.headers.get('Content-Length')))return fail('size',413);
      if(new DataView(buf).getUint32(0)!==0x524c3201)return fail('format',400);
      const id=key(16),owner=key(32),receipt=await digest(owner),now=Date.now();
      const opens=Number(url.searchParams.get('open'));
      if(url.searchParams.has('open')&&(!Number.isSafeInteger(opens)||opens<=now||opens>now+30*day))return fail('schedule',400);
      const expiry=(opens||now)+Number(url.searchParams.get('days'))*day;
      const today=Math.floor(now/day);
      const saved=this.store.transactionSync(()=>{
        const used=this.first('SELECT * FROM usage WHERE k=1');
        const sent=used.today===today?used.sent:0;
        if(used.bytes+n>capacity||used.count>=3000||sent>=700)return false;
        this.sql.exec('INSERT INTO inbox VALUES(?,?,?,?)',id,receipt,expiry,n);
        if(opens)this.sql.exec('INSERT INTO scheduled VALUES(?,?)',id,opens);
        for(let i=0;i<n;i+=block)this.sql.exec('INSERT INTO chunks VALUES(?,?,?)',id,i/block,buf.slice(i,i+block));
        this.sql.exec('UPDATE usage SET bytes=bytes+?,count=count+1,today=?,sent=? WHERE k=1',n,today,sent+1);
        return true;
      });
      if(!saved)return fail('capacity',507);
      await this.schedule();
      return json({id,owner,expiry,opens},201);
    }
    const id=letter.exec(url.pathname)[1];
    const proof=req.method==='DELETE'?await digest(req.headers.get('Authorization').slice(7)):null;
    const row=this.first('SELECT * FROM inbox WHERE id=?',id);
    if(!row||row.expiry<=Date.now())return fail('gone',404);
    if(proof){
      if(!same(proof,row.receipt))return fail('owner',403);
      this.store.transactionSync(()=>this.remove(row));
      await this.schedule();
      return empty();
    }
    const schedule=this.first('SELECT opens FROM scheduled WHERE id=?',id);
    if(schedule&&schedule.opens>Date.now())return json({error:'locked',opens:schedule.opens},423);
    const bytes=new Uint8Array(row.bytes);
    for(const item of this.sql.exec('SELECT seq,part FROM chunks WHERE id=? ORDER BY seq',id)){
      bytes.set(new Uint8Array(item.part),item.seq*block);
    }
    return new Response(bytes,{headers:{...cors,'Content-Type':'application/octet-stream','Content-Disposition':'attachment','Content-Length':String(row.bytes)}});
  }
}
