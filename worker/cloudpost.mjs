import {aiOwner,noteOwner,allowedLang,automaticNote,generate,makeQuestions,reactToAnswer} from './postbox-ai.mjs';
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
  list:['view','cursor'],read:['id','cursor','recent','next'],draw:['skip','recent','lang'],mine:['cursor'],
  practice:['id','body','agreed'],
  write:['id','parent','tag','body','agreed','openedAt','assist','origin'],assist:['id','assist'],pulse:[],remove:['id'],report:['id']
};
export async function cloudpost(request,env){
  if(new URL(request.url).pathname!=='/cloudpost/v1')return fail('path',404);
  const source=request.headers.get('Origin');
  if((source&&source!==origin)||(request.method!=='GET'&&source!==origin))return fail('origin',403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(!['GET','POST'].includes(request.method))return fail('method',405);
  if(!accept(request,false))return fail('limit',429);
  const health=new URL(request.url).searchParams.get('health');
  let body={act:health==='reply'?'health':health==='question'?'prepareQuestions':'stats'};
  if(request.method==='POST'){
    if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type')||''))return fail('content',415);
    if(Number(request.headers.get('Content-Length'))>byteLimit)return fail('size',413);
    const data=await decode(request);
    if(!data||typeof data.act!=='string'||!Object.hasOwn(schema,data.act))return fail('format');
    const {act,key='',cursor=0}=data;
    if(Object.keys(data).some(k=>k!=='act'&&k!=='key'&&!schema[act].includes(k)))return fail('format');
    if((key!==''||['write','remove','report','mine','assist','pulse'].includes(act))&&!keyOK(key))return fail('key',403);
    if(!integer(cursor,Number.MAX_SAFE_INTEGER))return fail('cursor');
    if(schema[act].includes('id')&&!idOK(data.id))return fail('id');
    if(act==='draw'&&data.skip!==''&&!idOK(data.skip))return fail('id');
    if(data.lang!==undefined&&!allowedLang(data.lang))return fail('format');
    if(data.recent!==undefined&&(!Array.isArray(data.recent)||data.recent.length>12||!data.recent.every(idOK)))return fail('format');
    if(data.next!==undefined&&!idOK(data.next))return fail('id');
    if(data.origin!==undefined&&(!data.parent||!idOK(data.origin)))return fail('id');
    if(act==='list'&&!['all','waiting'].includes(data.view))return fail('view');
    if((act==='assist'||data.assist!==undefined)&&data.assist!==false&&!allowedLang(data.assist))return fail('format');
    if(['write','remove','report','assist','practice'].includes(act)&&!accept(request,true))return fail('limit',429);
    if(act==='write'){
      if(data.agreed!==true||!(data.parent===''||idOK(data.parent))||data.parent===data.id||
        !integer(data.tag,7)||(data.parent&&data.tag!==0))return fail('format');
      if(data.openedAt!==undefined&&(!data.parent||!integer(data.openedAt,Number.MAX_SAFE_INTEGER)))return fail('format');
    }
    if(act==='practice'&&data.agreed!==true)return fail('format');
    if(act==='write'||act==='practice'){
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
const waiting=` AND NOT EXISTS(SELECT 1 FROM messages a WHERE a.parent=m.id AND a.held=0
  AND a.owner<>m.owner AND a.owner NOT IN ('${aiOwner}','${noteOwner}'))`;
// A draw never reserves a letter. Any reader may join several discussions.
const availableStory=`${firstLetter} AND m.owner NOT IN (?,?,?)
  AND NOT EXISTS(SELECT 1 FROM messages a WHERE a.parent=m.id AND a.owner=? AND a.held=0)`;
// A participant only gets notifications for the original writer's follow-up.
const responseDue=`m.parent<>'' AND m.held=0 AND p.held=0 AND m.owner<>p.owner
  AND p.sent_back>MAX(m.seq,m.seen)
  AND NOT EXISTS(SELECT 1 FROM flags f WHERE f.viewer=m.owner AND f.id=p.id)
  AND NOT EXISTS(SELECT 1 FROM messages own WHERE own.parent=p.id AND own.owner=m.owner AND own.held=0 AND own.seq>m.seq)
  AND EXISTS(SELECT 1 FROM messages a WHERE a.parent=p.id AND a.held=0 AND a.owner=p.owner
    AND a.seq>MAX(m.seq,m.seen) AND NOT EXISTS(SELECT 1 FROM flags f WHERE f.viewer=m.owner AND f.id=a.id))`;
export class CloudPostOffice {
  constructor(ctx,env={}){
    this.ai=env.AI;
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
      "CREATE INDEX IF NOT EXISTS recent_replies ON messages(at) WHERE parent<>'' AND held=0",
      'CREATE TABLE IF NOT EXISTS response_jobs(root TEXT PRIMARY KEY,source TEXT NOT NULL,lang TEXT NOT NULL,due INTEGER NOT NULL,ticket TEXT UNIQUE NOT NULL)',
      'CREATE INDEX IF NOT EXISTS response_due ON response_jobs(due)',
      'CREATE TABLE IF NOT EXISTS response_budget(id INTEGER PRIMARY KEY,day INTEGER NOT NULL,used INTEGER NOT NULL,probe TEXT NOT NULL)',
      'CREATE TABLE IF NOT EXISTS practice_budget(id INTEGER PRIMARY KEY,day INTEGER NOT NULL,used INTEGER NOT NULL)',
      'INSERT OR IGNORE INTO practice_budget VALUES(1,0,0)',
      'CREATE TABLE IF NOT EXISTS questions(id TEXT PRIMARY KEY,lang TEXT NOT NULL,day INTEGER NOT NULL,body TEXT NOT NULL,generated INTEGER NOT NULL)',
      'CREATE INDEX IF NOT EXISTS threads ON messages(parent,held,seq DESC)',
      'CREATE INDEX IF NOT EXISTS unanswered ON messages(parent,held,replies,seq)',
      'CREATE INDEX IF NOT EXISTS by_writer ON messages(owner,seq DESC)',
      'CREATE TABLE IF NOT EXISTS flags(id TEXT,viewer TEXT,at INTEGER NOT NULL,PRIMARY KEY(id,viewer))',
      'CREATE INDEX IF NOT EXISTS flag_rate ON flags(viewer,at)',
      'CREATE TABLE IF NOT EXISTS totals(row INTEGER PRIMARY KEY,letters INTEGER NOT NULL,replies INTEGER NOT NULL)',
      'INSERT OR IGNORE INTO totals VALUES(1,0,0)'
    ])this.sql.exec(stmt);
    this.sql.exec('INSERT OR IGNORE INTO response_budget VALUES(1,0,0,?)',this.ai?'pending':'fallback');
    this.first=true;
    this.loadingQuestions=new Map();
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
  // Activity sets the delay for a new automatic reply.
  active(now=Date.now()){
    return !!this.one(`SELECT 1 FROM messages a JOIN messages m ON m.id=a.parent
      WHERE a.at>? AND a.parent<>'' AND a.held=0 AND m.held=0
        AND a.owner<>m.owner AND a.owner NOT IN (?,?) LIMIT 1`,now-600000,aiOwner,noteOwner);
  }
  readyToReply(owner){
    if(!owner)return false;
    return !!this.one(`SELECT 1 FROM messages t JOIN messages a ON a.parent=t.id
      WHERE t.owner=? AND t.parent='' AND t.held=0 AND a.held=0 AND a.owner<>t.owner
        AND a.seq<=t.seen AND NOT EXISTS(
          SELECT 1 FROM flags f WHERE f.viewer=t.owner AND f.id=a.id) LIMIT 1`,owner);
  }
  // A reply receipt only points to a visible letter owned by this browser.
  receipt({id,parent,owner,at,origin}){
    const result={id,parent,at};
    if(!parent||owner===aiOwner||owner===noteOwner)return result;
    const root=this.thread(parent,owner);
    if(!root||root.owner===owner)return result;
    const from=origin&&this.thread(origin,owner);
    const mine=from?.owner===owner?from:this.one(
      `SELECT m.id FROM messages m WHERE ${firstLetter} AND m.owner=? ORDER BY m.seq DESC LIMIT 1`,owner,owner);
    if(mine)result.home=mine.id;
    return result;
  }
  // One pending job per conversation. The unique token also protects against
  // a stale inference completing after a new message or a cancellation.
  assistance(m){
    if(!m||m.held)return 'off';
    if(this.one('SELECT 1 FROM response_jobs WHERE root=?',m.id))return 'pending';
    const counts=this.one(`SELECT COUNT(*) AS total,COUNT(CASE WHEN owner IN (?,?) THEN 1 END) AS automated
      FROM messages WHERE parent=? AND owner<>? AND held=0`,aiOwner,noteOwner,m.id,m.owner);
    if(counts.automated>=2)return 'done';
    return counts.total?'followup':'available';
  }
  queue(root,source,lang,now){
    if(!lang||!['available','followup'].includes(this.assistance(root)))return;
    if(this.one('SELECT COUNT(*) AS n FROM response_jobs').n>=500)return;
    this.sql.exec('INSERT INTO response_jobs(root,source,lang,due,ticket) VALUES(?,?,?,?,?)',
      root.id,source,lang,now+(this.active(now)?45000:10000),crypto.randomUUID());
  }
  setAssistance({id,owner,assist},now){
    const root=this.thread(id,owner);
    if(!root||root.owner!==owner)return fail('owner',403);
    if(!assist){
      this.sql.exec('DELETE FROM response_jobs WHERE root=?',id);
      return respond({pending:false});
    }
    // An old letter is sent for inference only after the writer asks for it.
    const state=this.assistance(root);
    if(state==='pending')return respond({pending:true});
    if(state!=='available')return fail('unavailable',409);
    this.queue(root,id,assist,now);
    return respond({pending:this.assistance(root)==='pending'});
  }
  async arm(){
    if(!this.store.setAlarm)return;
    // Recompute after awaiting, so concurrent publications can't move an
    // earlier pending alarm past its deadline.
    const old=await this.store.getAlarm();
    const next=this.one('SELECT MIN(due) AS due FROM response_jobs').due;
    const probe=this.one('SELECT probe FROM response_budget WHERE id=1').probe;
    const due=probe==='pending'?Date.now()+1000:next;
    if(due&&(!old||old>due))await this.store.setAlarm(Math.max(Date.now()+100,due));
  }
  spend(now){
    const day=Math.floor(now/86400000);
    this.sql.exec('UPDATE response_budget SET used=0,day=? WHERE id=1 AND day<>?',day,day);
    if(!this.ai||this.one('SELECT used FROM response_budget WHERE id=1').used>=200)return false;
    this.sql.exec('UPDATE response_budget SET used=used+1 WHERE id=1');
    return true;
  }
  // Practice has its own budget. Even a busy practice desk leaves the budget
  // for replies to public letters intact. No practice answer enters SQLite.
  spendPractice(){
    if(!this.ai)return false;
    const day=Math.floor(Date.now()/86400000);
    this.sql.exec('UPDATE practice_budget SET used=0,day=? WHERE id=1 AND day<>?',day,day);
    if(this.one('SELECT used FROM practice_budget WHERE id=1').used>=40)return false;
    this.sql.exec('UPDATE practice_budget SET used=used+1 WHERE id=1');
    return true;
  }
  questions(lang){
    const day=Math.floor(Date.now()/86400000);
    const existing=this.rows('SELECT id,body,generated FROM questions WHERE lang=? AND day=?',lang,day);
    if(existing.length)return existing;
    // Concurrent visits in the same language share one model request.
    if(!this.loadingQuestions.has(lang)){
      const ai=this.spendPractice()?this.ai:null;
      const task=makeQuestions(ai,lang,publicText).then(batch=>{
        const entries=batch.map(q=>({...q,id:crypto.randomUUID().replaceAll('-','')}));
        this.store.transactionSync(()=>{
          this.sql.exec('DELETE FROM questions WHERE day<?',day-1);
          for(const q of entries)this.sql.exec('INSERT INTO questions VALUES(?,?,?,?,?)',
            q.id,lang,day,q.body,q.generated?1:0);
        });
        return entries;
      }).finally(()=>this.loadingQuestions.delete(lang));
      this.loadingQuestions.set(lang,task);
    }
    return this.loadingQuestions.get(lang);
  }
  async practice({id,body}){
    const question=this.one('SELECT lang,body FROM questions WHERE id=?',id);
    if(!question)return fail('missing',404);
    const feedback=this.spendPractice()?await reactToAnswer(this.ai,question.lang,question.body,body,publicText):null;
    return respond({feedback});
  }
  jobInput(ticket){
    return this.one(`SELECT j.*,s.body,m.owner,m.held FROM response_jobs j
      JOIN messages m ON m.id=j.root AND m.held=0
      JOIN messages s ON s.id=j.source AND s.held=0 AND s.owner=m.owner
      WHERE j.ticket=? AND NOT EXISTS(
        SELECT 1 FROM messages a WHERE a.parent=m.id AND a.held=0 AND a.seq>s.seq
          AND a.owner<>m.owner AND a.owner NOT IN (?,?))`,ticket,aiOwner,noteOwner);
  }
  async answer(job){
    const input=this.jobInput(job.ticket);
    if(!input){this.sql.exec('DELETE FROM response_jobs WHERE ticket=?',job.ticket);return;}
    // Send just the consenting author's latest text. Never include a preceding
    // letter from a non-consenting version, or a reply written by a third party.
    const result=this.spend(Date.now())?await generate(this.ai,input.lang,input.body,publicText):null;
    this.store.transactionSync(()=>{
      const current=this.jobInput(job.ticket);
      this.sql.exec('DELETE FROM response_jobs WHERE ticket=?',job.ticket);
      if(!current)return;
      const state=this.assistance({id:job.root,owner:current.owner});
      if(!['available','followup'].includes(state))return;
      let reply=result;
      if(!reply||this.one('SELECT 1 FROM messages WHERE parent=? AND body=? LIMIT 1',job.root,reply.body))
        reply=automaticNote(input.lang,state==='followup');
      const id=crypto.randomUUID().replaceAll('-','');
      this.write({...reply,id,parent:job.root,tag:0},Date.now());
    });
  }
  async alarm(){
    try{
      // A single fixed, non-user probe per installation verifies the real
      // model binding and alarm. Its response is discarded, never published.
      if(this.one('SELECT probe FROM response_budget WHERE id=1').probe==='pending'){
        const result=this.spend(Date.now())?await generate(this.ai,'ko','내일 처음 혼자 여행을 떠나. 응원해 줘.',publicText):null;
        this.sql.exec('UPDATE response_budget SET probe=? WHERE id=1',result?'ready':'fallback');
      }
      const jobs=this.rows('SELECT * FROM response_jobs WHERE due<=? ORDER BY due LIMIT 3',Date.now());
      await Promise.all(jobs.map(j=>this.answer(j)));
    }finally{await this.arm();}
  }
  // A notification only reveals the public thread ID to the associated browser.
  unread(owner){
    if(!owner)return null;
    const row=this.one(`SELECT id FROM (
      SELECT t.id,t.latest AS pos FROM messages t
        WHERE t.owner=? AND t.parent='' AND t.held=0 AND t.latest>t.seen
        AND EXISTS(SELECT 1 FROM messages a WHERE a.parent=t.id AND a.held=0
          AND a.seq>t.seen AND a.owner<>t.owner AND NOT EXISTS(
            SELECT 1 FROM flags f WHERE f.id=a.id AND f.viewer=t.owner))
      UNION ALL
      SELECT p.id,p.sent_back AS pos FROM messages m JOIN messages p ON p.id=m.parent
        WHERE m.owner=? AND ${responseDue}
    ) ORDER BY pos DESC LIMIT 1`,owner,owner);
    return row?.id||null;
  }
  // The browser only sees public letters. Resolve senders here and derive
  // the last recipient from saved replies, including after a reload.
  candidates(owner,skip){
    const current=skip&&this.one("SELECT owner FROM messages WHERE id=? AND parent=''",skip);
    const last=owner&&this.one(`SELECT t.owner FROM messages a JOIN messages t ON t.id=a.parent
      WHERE a.owner=? AND a.held=0 AND t.held=0 AND t.owner<>? ORDER BY a.seq DESC LIMIT 1`,owner,owner);
    return [owner,owner,current?.owner||'',last?.owner||'',owner];
  }
  pick(args,recent){
    // Give each writer a single chance, even if they published many letters.
    // Prefer people we have never answered, then the least recently answered.
    const avoid=recent.length?` AND m.owner NOT IN (
      SELECT owner FROM messages WHERE parent='' AND id IN (${recent.map(()=>'?').join(',')}))`:'';
    const find=(filter,params)=>this.one(`WITH history AS (
        SELECT t.owner AS recipient,MAX(a.seq) AS lastAnswer FROM messages a JOIN messages t ON t.id=a.parent
        WHERE a.owner=? AND a.held=0 AND t.held=0 GROUP BY t.owner
      ), authors AS (
        SELECT m.owner,MIN(m.seq) AS firstLetter,
          MIN(CASE WHEN 1 ${waiting} THEN m.seq END) AS unanswered
        FROM messages m WHERE ${availableStory} ${filter} GROUP BY m.owner
      )
      SELECT m.id FROM authors s
      JOIN messages m ON m.seq=COALESCE(s.unanswered,s.firstLetter)
      LEFT JOIN history h ON h.recipient=s.owner
      ORDER BY h.lastAnswer IS NOT NULL,s.unanswered IS NULL,h.lastAnswer,random() LIMIT 1`,
      args[0],...args,...params)?.id;
    return find(avoid,recent)||(recent.length&&find('',[]))||null;
  }
  async draw(result,args,lang,recent){
    const picked=result.canDraw&&this.pick(args,recent);
    if(picked||!lang)return respond({...result,picked:picked||null});
    const questions=await this.questions(lang);
    // A real letter can arrive during inference. Prefer it before handing
    // over a question, without interrupting an editor already on screen.
    const next=this.pick(args,recent);
    if(next)return respond({...result,canDraw:true,picked:next});
    const available=questions.filter(q=>!recent.includes(q.id));
    const pool=available.length?available:questions.filter(q=>q.id!==recent.at(-1));
    const question=pool[Math.floor(Math.random()*pool.length)];
    return respond({...result,picked:null,question:{id:question.id,body:question.body,generated:!!question.generated}});
  }
  inbox({act,view,owner,id,skip,cursor,recent,lang}){
    const before=cursor||Number.MAX_SAFE_INTEGER;
    const n=pageSize+1;
    const summary=this.stats();
    const unreadId=this.unread(owner);
    const args=this.candidates(owner,id||skip);
    const canDraw=this.one(`SELECT 1 FROM messages m WHERE ${availableStory} LIMIT 1`,...args);
    const result={...summary,news:!!unreadId,unreadId,canDraw:!!canDraw};
    if(act!=='read')result.canRelay=this.readyToReply(owner);
    if(act==='pulse')return respond(result);
    if(act==='draw')return this.draw(result,args,lang,recent||[]);
    if(act==='read'){
      const m=this.thread(id,owner);
      if(!m)return fail('missing',404);
      const author=m.owner===owner;
      const last=owner&&!author&&this.one('SELECT MAX(seq) AS seq FROM messages WHERE parent=? AND owner=? AND held=0',id,owner).seq;
      // New responders receive the prompt. Existing responders also see their
      // own replies and the writer's later messages, never another person's reply.
      const replies=this.rows(`SELECT m.*,m.owner=? AS writer, CASE WHEN ? THEN r.opened END AS opened
        FROM messages m LEFT JOIN reply_receipts r ON r.id=m.id WHERE m.parent=? AND ${visible}
        AND (? OR m.owner=? OR (? AND m.owner=?)) AND m.seq<? ORDER BY m.seq DESC LIMIT ?`,
        m.owner,author?1:0,id,owner,author?1:0,owner,last?1:0,m.owner,before,n);
      if(!cursor&&m.owner===owner&&m.seen<m.latest)this.sql.exec('UPDATE messages SET seen=latest WHERE id=?',id);
      if(!cursor&&last&&m.sent_back){
        this.sql.exec('UPDATE messages SET seen=? WHERE owner=? AND parent=? AND seen<? AND seq<?',
          m.sent_back,owner,id,m.sent_back,m.sent_back);
      }
      const other=unreadId===id?this.unread(owner):unreadId;
      if(last){
        result.joined=true;
        result.awaiting=last>=m.sent_back;
      }
      return respond({...result,unreadId:other,news:!!other,canRelay:this.readyToReply(owner),openedAt:Date.now(),
        ...(m.owner===owner?{assist:this.assistance(m)}:{}),letter:this.pack(m,owner),...this.page(replies,owner)});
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
  write({id,owner,parent,body,tag,openedAt,assist,origin},now){
    const prior=this.one('SELECT * FROM messages WHERE id=?',id);
    // A lost response and a retry must leave exactly one letter behind.
    if(prior){
      if(prior.owner!==owner||prior.parent!==parent||prior.tag!==tag||prior.body!==body)return fail('duplicate',409);
      return respond(this.receipt({id,parent,owner,at:prior.at,origin}));
    }
    const root=parent&&this.thread(parent,owner);
    if(parent&&!root)return fail('missing',404);
    const bot=owner===aiOwner||owner===noteOwner;
    if(root&&!bot&&owner!==root.owner&&this.one(
      'SELECT 1 FROM messages WHERE parent=? AND owner=? AND held=0 AND seq>? LIMIT 1',parent,owner,root.sent_back)){
      return fail('answered',409);
    }
    const latest=bot?[]:this.rows('SELECT body,parent,at FROM messages WHERE owner=? ORDER BY seq DESC LIMIT 31',owner);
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
    // Any new contribution invalidates earlier work, even during inference.
    if(parent)this.sql.exec('DELETE FROM response_jobs WHERE root=?',parent);
    if(!bot&&assist&&(!parent||root.owner===owner))
      this.queue(root||{id,owner},id,assist,now);
    this.updateTotals(parent?0:1,parent?1:0);
    return respond(this.receipt({id,parent,owner,at:now,origin}),201);
  }
  takeDown(m,hold){
    this.sql.exec('DELETE FROM response_jobs WHERE root=? OR source=?',m.id,m.id);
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
    if(act==='assist')return this.setAssistance(data,now);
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
    if(this.first){this.first=false;await this.arm();}
    if(data.act==='stats')return respond(this.stats());
    if(data.act==='health')return respond(this.one('SELECT probe FROM response_budget WHERE id=1'));
    if(data.act==='prepareQuestions'){
      const bank=await this.questions('ko');
      return respond({generated:bank.filter(q=>q.generated).length,available:bank.length});
    }
    if(data.act==='practice')return this.practice(data);
    if(['write','remove','report','assist'].includes(data.act)){
      const response=this.store.transactionSync(()=>this.act(data));
      await this.arm();
      return response;
    }
    return this.inbox(data);
  }
}
