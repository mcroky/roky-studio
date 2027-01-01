// Only explicitly published New Year text belongs here. No letter import,
// analytics credentials, device names, unsent drafts or attachments.
const origin='https://mcroky.github.io';
const cors={
  'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600','Vary':'Origin',
  'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'
};
const respond=(data,status=200)=>Response.json(data,{status,headers:cors});
const fail=(error,status=400)=>respond({error},status);
const idOK=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v);
const keyOK=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
const byteLimit=2400;
const recent=new Map();
function accept(request,write){
  const address=request.headers.get('CF-Connecting-IP');
  if(!address)return true;
  const now=Date.now();
  if(recent.size>4000)recent.clear();
  let entry=recent.get(address);
  if(!entry||entry.at+60_000<=now){
    entry={at:now,read:0,write:0};recent.set(address,entry);
  }
  return write?++entry.write<=12:++entry.read<=100;
}
async function decode(request){
  const reader=request.body?.getReader();
  if(!reader)return null;
  const bytes=new Uint8Array(byteLimit);
  let n=0;
  try{
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      if(n+value.length>bytes.length){await reader.cancel();return null;}
      bytes.set(value,n);n+=value.length;
    }
    return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,n)));
  }catch{return null;}
}
async function ownerTag(key){
  const bytes=new TextEncoder().encode('roky/cloudpost/2027/'+key);
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
}
export function publicText(raw){
  if(typeof raw!=='string'||raw.length>560)return null;
  const body=raw.normalize('NFC').replace(/\r\n?/g,'\n').trim();
  if(Array.from(body).length>140||body.split('\n').length>7||
    !/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(body)||
    /[\x00-\x09\x0b-\x1f\x7f-\x9f\u00ad\u200b-\u200c\u200e-\u200f\u202a-\u202e\u2060-\u206f\ufeff<>]/u.test(body))return null;
  const flat=body.normalize('NFKC').toLowerCase().replace(/[\s\p{Cf}\p{Mn}]/gu,'');
  const words=flat.replace(/[^\p{L}\p{N}]/gu,'');
  // Simple first-pass guardrails. People can still report a letter or a reply.
  if(/@|https?[:/.]|www\.|[a-z0-9_-]+\.(?:com|org|io|app|dev|co|kr|cn|jp|net|xyz|me|gg|ly|link|ru|info|top|shop|site|cc|tv)\b|(?:t|wa)\.me\/|:\/\//u.test(flat)||
    /\p{Nd}{7,}/u.test(words)||/(?:카톡|카카오톡|텔레그램|오픈채팅|인스타|연락처|전화번호|디엠|kakaotalk|telegram|whatsapp|lineid|wechat|微信号|加微信|電話番号|メールアドレス)/u.test(words)||
    /(?:대출|고수익|바카라|카지노|조건만남|성매매|유흥알바|보이스피싱|섹스|야동|자살해|죽어라|시발놈|씨발|병신|개새끼|좆|꺼져|fuck|porn|nudes|kill(?:yourself|urself)|死ね|くたばれ|去死|操你妈)/u.test(words))return false;
  return body;
}
const schema={
  list:['view','cursor'],read:['id','cursor'],draw:['skip'],mine:['cursor'],
  write:['id','parent','tag','body','agreed','openedAt'],remove:['id'],report:['id']
};
export async function cloudpost(request,env){
  if(new URL(request.url).pathname!=='/cloudpost/v1')return fail('path',404);
  const source=request.headers.get('Origin');
  if((source&&source!==origin)||(request.method!=='GET'&&source!==origin))return fail('origin',403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(!['GET','POST'].includes(request.method))return fail('method',405);
  if(!accept(request,false))return fail('limit',429);
  let body={act:'stats'};
  if(request.method==='POST'){
    if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type')||''))return fail('content',415);
    if(Number(request.headers.get('Content-Length'))>byteLimit)return fail('size',413);
    const data=await decode(request);
    if(!data||typeof data.act!=='string'||!Object.hasOwn(schema,data.act))return fail('format');
    const {act,key='',cursor=0}=data;
    if(Object.keys(data).some(k=>k!=='act'&&k!=='key'&&!schema[act].includes(k)))return fail('format');
    if((key!==''||['write','remove','report','mine'].includes(act))&&!keyOK(key))return fail('key',403);
    if(!integer(cursor,Number.MAX_SAFE_INTEGER))return fail('cursor');
    if(schema[act].includes('id')&&!idOK(data.id))return fail('id');
    if(act==='draw'&&data.skip!==''&&!idOK(data.skip))return fail('id');
    if(act==='list'&&!['all','waiting'].includes(data.view))return fail('view');
    if(['write','remove','report'].includes(act)&&!accept(request,true))return fail('limit',429);
    if(act==='write'){
      if(data.agreed!==true||!(data.parent===''||idOK(data.parent))||data.parent===data.id||
        !integer(data.tag,7)||(data.parent&&data.tag!==0))return fail('format');
      if(data.openedAt!==undefined&&(!data.parent||!integer(data.openedAt,Number.MAX_SAFE_INTEGER)))return fail('format');
      const valid=publicText(data.body);
      if(valid===null)return fail('length');
      if(valid===false)return fail('unsafe',422);
      data.body=valid;
    }
    // Do not pass the original token, network headers or query to the database.
    delete data.key;
    body={...data,cursor,owner:key?await ownerTag(key):''};
  }
  if(!env.CLOUDPOST_OFFICE)return fail('offline',503);
  try{
    const binding=env.CLOUDPOST_OFFICE;
    const app=binding.get(binding.idFromName('cloudpost-new-year-2027'));
    return await app.fetch('https://cloudpost.internal/mail',{method:'POST',body:JSON.stringify(body)});
  }catch{return fail('offline',503);}
}

const pageSize=10;
const visible=`m.held=0 AND NOT EXISTS(SELECT 1 FROM flags f WHERE f.id=m.id AND f.viewer=?)`;
const firstLetter=`m.parent='' AND ${visible}`;
const waiting=` AND m.replies=0`;
// Do not hand someone their own story or one they have already answered.
// Responding again in an existing conversation is still possible via My posts.
const freshStory=`${firstLetter} AND m.owner<>? AND m.id<>? AND NOT EXISTS(
  SELECT 1 FROM messages a WHERE a.parent=m.id AND a.owner=? AND a.held=0)`;
// Return a reply to its author only in the list of their own posts. Public
// readers can see that a response is from the letter writer, never their key.
const responseDue=`m.parent<>'' AND m.held=0 AND p.held=0 AND m.owner<>p.owner
  AND p.sent_back>MAX(m.seq,m.seen) AND NOT EXISTS(
    SELECT 1 FROM flags f WHERE f.viewer=m.owner AND f.id IN (p.id,p.last_return))`;
export class CloudPostOffice {
  constructor(ctx){
    this.store=ctx.storage;
    this.sql=this.store.sql;
    for(const stmt of [
      `CREATE TABLE IF NOT EXISTS messages(
          seq INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL,
          parent TEXT NOT NULL, owner TEXT NOT NULL, tag INTEGER NOT NULL, body TEXT NOT NULL,
          at INTEGER NOT NULL, held INTEGER NOT NULL DEFAULT 0, replies INTEGER NOT NULL DEFAULT 0,
          latest INTEGER NOT NULL DEFAULT 0, seen INTEGER NOT NULL DEFAULT 0,
          sent_back INTEGER NOT NULL DEFAULT 0, last_return TEXT NOT NULL DEFAULT '')`,
      // The reply may include the timestamp from the read response. We don't
      // keep a log of readers. Only the addressee gets this optional field.
      'CREATE TABLE IF NOT EXISTS reply_receipts(id TEXT PRIMARY KEY,opened INTEGER NOT NULL)',
      'CREATE INDEX IF NOT EXISTS reply_by_writer ON messages(parent,owner,held)',
      'CREATE INDEX IF NOT EXISTS threads ON messages(parent,held,seq DESC)',
      'CREATE INDEX IF NOT EXISTS unanswered ON messages(parent,held,replies,seq)',
      'CREATE INDEX IF NOT EXISTS by_writer ON messages(owner,seq DESC)',
      'CREATE TABLE IF NOT EXISTS flags(id TEXT,viewer TEXT,at INTEGER NOT NULL,PRIMARY KEY(id,viewer))',
      'CREATE INDEX IF NOT EXISTS flag_rate ON flags(viewer,at)',
      'CREATE TABLE IF NOT EXISTS totals(row INTEGER PRIMARY KEY,letters INTEGER NOT NULL,replies INTEGER NOT NULL)',
      'INSERT OR IGNORE INTO totals VALUES(1,0,0)'
    ])this.sql.exec(stmt);
  }
  rows(query,...params){return Array.from(this.sql.exec(query,...params));}
  one(query,...params){return this.rows(query,...params)[0];}
  stats(){
    const {letters,replies}=this.one('SELECT letters,replies FROM totals WHERE row=1');
    return {letters,replies};
  }
  pack(m,owner){
    const {id,parent,tag,body,at,replies}=m;
    return {id,parent,tag,body,at,replies,mine:m.owner===owner,writer:!!m.writer,
      ...(m.opened?{openedAt:m.opened}:{}),
      unread:m.owner===owner&&(m.latest>m.seen||!!m.due),held:!!m.held,closed:!!m.closed};
  }
  page(rows,owner){
    const data=rows.slice(0,pageSize);
    return {items:data.map(x=>this.pack(x,owner)),more:rows.length>pageSize?data.at(-1).seq:0};
  }
  thread(id,owner){
    return this.one(`SELECT m.* FROM messages m WHERE m.id=? AND ${firstLetter}`,id,owner);
  }
  // Reuse existing thread read markers. No read log, countdown or public score.
  // A conversation is opened as a whole, including the replies fetched with it.
  readyToReply(owner){
    return !!owner&&!!this.one(`SELECT 1 FROM messages t JOIN messages a ON a.parent=t.id
      WHERE t.owner=? AND t.parent='' AND t.held=0 AND a.held=0 AND a.owner<>t.owner
      AND a.seq<=t.seen AND NOT EXISTS(
        SELECT 1 FROM flags f WHERE f.viewer=t.owner AND f.id=a.id)
      LIMIT 1 OFFSET 1`,owner);
  }
  inbox({act,view,owner,id,skip,cursor}){
    const before=cursor||Number.MAX_SAFE_INTEGER;
    const n=pageSize+1;
    const summary=this.stats();
    const news=owner&&(this.one(`SELECT 1 FROM messages WHERE owner=? AND parent='' AND held=0 AND latest>seen LIMIT 1`,owner)||
      this.one(`SELECT 1 FROM messages m JOIN messages p ON p.id=m.parent WHERE m.owner=? AND ${responseDue} LIMIT 1`,owner));
    const canDraw=this.one(`SELECT 1 FROM messages m WHERE ${freshStory} LIMIT 1`,owner,owner,id||'',owner);
    const result={...summary,news:!!news,canDraw:!!canDraw};
    if(act!=='read')result.canRelay=this.readyToReply(owner);
    if(act==='draw'){
      const find=(onlyNew)=>this.rows(`SELECT m.id FROM messages m WHERE ${freshStory}
        ${onlyNew?waiting:''} ORDER BY m.seq ${onlyNew?'ASC':'DESC'} LIMIT 24`,owner,owner,skip,owner);
      let pool=find(true);
      if(!pool.length)pool=find(false);
      const picked=pool.length?pool[Math.floor(Math.random()*pool.length)].id:null;
      return respond({...result,picked});
    }
    if(act==='read'){
      const m=this.thread(id,owner);
      if(!m)return fail('missing',404);
      const replies=this.rows(`SELECT m.*,m.owner=? AS writer, CASE WHEN ? THEN r.opened END AS opened
        FROM messages m LEFT JOIN reply_receipts r ON r.id=m.id WHERE m.parent=? AND ${visible}
        AND m.seq<? ORDER BY m.seq DESC LIMIT ?`,m.owner,m.owner===owner?1:0,id,owner,before,n);
      if(!cursor&&m.owner===owner&&m.seen<m.latest)this.sql.exec('UPDATE messages SET seen=latest WHERE id=?',id);
      if(!cursor&&owner&&owner!==m.owner&&m.sent_back){
        this.sql.exec('UPDATE messages SET seen=? WHERE owner=? AND parent=? AND seen<? AND seq<?',m.sent_back,owner,id,m.sent_back,m.sent_back);
      }
      return respond({...result,canRelay:this.readyToReply(owner),openedAt:Date.now(),letter:this.pack(m,owner),...this.page(replies,owner)});
    }
    const rows=act==='mine'
      ?this.rows(`SELECT m.*,${responseDue} AS due,CASE WHEN m.parent<>'' AND (p.held=1 OR EXISTS(
            SELECT 1 FROM flags f WHERE f.id=p.id AND f.viewer=m.owner)) THEN 1 ELSE 0 END AS closed
          FROM messages m LEFT JOIN messages p ON p.id=m.parent
          WHERE m.owner=? AND m.seq<? ORDER BY m.seq DESC LIMIT ?`,owner,before,n)
      :this.rows(`SELECT m.* FROM messages m WHERE ${firstLetter} ${view==='waiting'?waiting:''}
          AND m.seq<? ORDER BY m.seq DESC LIMIT ?`,owner,before,n);
    return respond({...result,...this.page(rows,owner)});
  }
  updateTotals(letters,replies){
    this.sql.exec('UPDATE totals SET letters=letters+?, replies=replies+? WHERE row=1',letters,replies);
  }
  write({id,owner,parent,body,tag,openedAt},now){
    const prior=this.one('SELECT * FROM messages WHERE id=?',id);
    // A lost response and a retry must leave exactly one letter behind.
    if(prior){
      if(prior.owner!==owner||prior.parent!==parent||prior.tag!==tag||prior.body!==body)return fail('duplicate',409);
      return respond({id,parent,at:prior.at});
    }
    const root=parent&&this.thread(parent,owner);
    if(parent&&!root)return fail('missing',404);
    const latest=this.rows('SELECT body,parent,at FROM messages WHERE owner=? ORDER BY seq DESC LIMIT 31',owner);
    if(latest.filter(m=>m.at>now-3600000).length>=30||latest.filter(m=>m.at>now-60000).length>=5)return fail('limit',429);
    if(latest.some(m=>m.parent===parent&&m.body===body&&m.at>now-86400000))return fail('duplicate',409);
    this.sql.exec('INSERT INTO messages(id,parent,owner,body,tag,at) VALUES(?,?,?,?,?,?)',id,parent,owner,body,tag,now);
    if(parent){
      if(owner!==root.owner&&openedAt>=root.at&&openedAt<=now){
        this.sql.exec('INSERT INTO reply_receipts(id,opened) VALUES(?,?)',id,openedAt);
      }
      const seq=this.one('SELECT seq FROM messages WHERE id=?',id).seq;
      if(owner===root.owner){
        this.sql.exec('UPDATE messages SET replies=replies+1, sent_back=?, last_return=? WHERE id=?',seq,id,parent);
      }else this.sql.exec('UPDATE messages SET replies=replies+1, latest=? WHERE id=?',seq,parent);
    }
    this.updateTotals(parent?0:1,parent?1:0);
    return respond({id,parent,at:now},201);
  }
  takeDown(m,hold){
    if(!m.held){
      if(m.parent){
        const root=this.one('SELECT owner,held FROM messages WHERE id=?',m.parent);
        if(!root.held)this.updateTotals(0,-1);
        this.sql.exec(`UPDATE messages SET replies=replies-1, latest=COALESCE((
          SELECT MAX(seq) FROM messages WHERE parent=? AND held=0 AND id<>? AND owner<>?
        ),0) WHERE id=?`,m.parent,m.id,root.owner,m.parent);
        if(root.owner===m.owner){
          const latest=this.one('SELECT seq,id FROM messages WHERE parent=? AND held=0 AND id<>? AND owner=? ORDER BY seq DESC LIMIT 1',m.parent,m.id,root.owner);
          this.sql.exec('UPDATE messages SET sent_back=?,last_return=? WHERE id=?',latest?.seq||0,latest?.id||'',m.parent);
        }
      }else this.updateTotals(-1,-m.replies);
    }
    if(hold){
      this.sql.exec('UPDATE messages SET held=1 WHERE id=?',m.id);
    }else{
      this.sql.exec('DELETE FROM reply_receipts WHERE id=? OR id IN (SELECT id FROM messages WHERE parent=?)',m.id,m.id);
      this.sql.exec('DELETE FROM flags WHERE id=? OR id IN (SELECT id FROM messages WHERE parent=?)',m.id,m.id);
      this.sql.exec('DELETE FROM messages WHERE id=? OR parent=?',m.id,m.id);
    }
  }
  act(data){
    const {act,owner,id}=data;
    const now=Date.now();
    if(act==='write')return this.write(data,now);
    const m=this.one('SELECT * FROM messages WHERE id=?',id);
    if(!m)return fail('missing',404);
    if(act==='remove'){
      if(m.owner!==owner)return fail('owner',403);
      this.takeDown(m,false);
      return respond({ok:true});
    }
    if(m.owner===owner||m.held)return fail('unavailable',409);
    if(m.parent&&!this.thread(m.parent,owner))return fail('missing',404);
    if(this.one('SELECT COUNT(*) AS n FROM flags WHERE viewer=? AND at>?',owner,now-3600000).n>=15)return fail('limit',429);
    this.sql.exec('INSERT OR IGNORE INTO flags(id,viewer,at) VALUES(?,?,?)',id,owner,now);
    if(this.one('SELECT COUNT(*) AS n FROM flags WHERE id=?',id).n>=2)this.takeDown(m,true);
    return respond({ok:true});
  }
  async fetch(request){
    const data=await request.json();
    if(data.act==='stats')return respond(this.stats());
    if(['write','remove','report'].includes(data.act))
      return this.store.transactionSync(()=>this.act(data));
    return this.inbox(data);
  }
}
