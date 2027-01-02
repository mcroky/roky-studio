// Airbeat weekly boards. Isolated from visitor analytics, including storage and alarms.
import { charts } from './airbeat-charts.mjs';
const home='https://mcroky.github.io';
const path='/airbeat/v1';
const period=7*86400000;
const start=Date.UTC(2026,11,27,15);
const hour=3600000;
const regions=new Set(('XX AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW').split(' '));
const cors={'Access-Control-Allow-Origin':home,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600',
  'Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
const json=(data,status=200)=>Response.json(data,{status,headers:cors});
const problem=(error,status=400)=>json({error},status);
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export function selection(now){
  const w=Math.floor((now-start)/period),reset=start+(w+1)*period;
  const i=((w*17+7)%charts.length+charts.length)%charts.length;
  const [song,seconds,count]=charts[i];
  return {week:w,reset,song,level:1,seconds,count};
}
export function tally(value,count){
  if(typeof value!=='string'||value.length!==Math.ceil(count/3)||!count)return null;
  let i=0,points=0,best=0,combo=0;
  for(const c of value){
    const a=alphabet.indexOf(c);
    if(a<0)return null;
    for(const shift of [4,2,0]){
      const rank=(a>>shift)&3;
      if(i++>=count){if(rank)return null;continue;}
      points+=[100,82,55,0][rank];
      combo=rank===3?0:combo+1;
      best=Math.max(best,combo);
    }
  }
  return {score:Math.round(points*10000/count),combo:best};
}
async function alias(key,w,mode){
  const bytes=new TextEncoder().encode('airbeat/league/'+w+'/'+mode+'/'+key);
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  return Array.from(digest.slice(0,7),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
}
const limits=new Map();
function allowed(request){
  // A short-lived burst budget. The edge address is never stored in the database.
  const ip=request.headers.get('CF-Connecting-IP');
  if(!ip||request.method==='OPTIONS')return true;
  const now=Date.now(),v=limits.get(ip);
  if(!v||v.at+60000<=now){
    if(limits.size>2048)limits.clear();
    limits.set(ip,{at:now,reads:0,writes:0});
  }
  const q=limits.get(ip);
  return request.method==='POST'?++q.writes<=36:++q.reads<=120;
}
export async function airbeat(request,env){
  const uri=new URL(request.url);
  if(uri.pathname!==path)return problem('route',404);
  const origin=request.headers.get('Origin');
  if((origin&&origin!==home)||(!origin&&request.method==='POST'))return problem('origin',403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(!['GET','POST'].includes(request.method))return problem('method',405);
  if(!allowed(request))return problem('limit',429);
  const mode=uri.searchParams.get('mode')||'cam';
  const scope=uri.searchParams.get('scope')||'ALL';
  if(!['cam','manual'].includes(mode)||!(scope==='ALL'||regions.has(scope)))return problem('category');
  const demo=uri.searchParams.get('sandbox')==='1'; // Isolated short-lived board for release verification.
  if(!env.AIRBEAT_LEAGUE)return problem('notReady',503);
  let data={action:'list'};
  const catalog=uri.searchParams.has('song')||uri.searchParams.has('level');
  let board;
  if(catalog){
    const song=uri.searchParams.get('song'),difficulty=uri.searchParams.get('level');
    const row=charts.find(x=>x[0]===song);
    if(!row||!['0','1','2'].includes(difficulty)||scope!=='ALL')return problem('category');
    const level=Number(difficulty);
    board={kind:'song',song,level,seconds:row[1],count:row[[3,2,4][level]]};
  }else board=selection(Date.now());
  if(request.method==='POST'){
    if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))return problem('content',415);
    const declared=request.headers.get('content-length');
    if(declared!==null&&(!/^\d{1,4}$/.test(declared)||Number(declared)>1024))return problem('size',413);
    let body;
    try{
      // Some HTTP/2 and mobile clients omit Content-Length. Enforce the same bound while reading.
      const reader=request.body.getReader(),bytes=new Uint8Array(1024);
      let length=0;
      for(;;){
        const {value,done}=await reader.read();
        if(done)break;
        if(value.length>bytes.length-length){
          reader.cancel().catch(()=>{});
          return problem('size',413);
        }
        bytes.set(value,length);length+=value.length;
      }
      body=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,length)));
    }catch{return problem('json');}
    const actions=catalog?['publish','withdraw','mine']:['start','finish','withdraw','mine'];
    if(!body||!actions.includes(body.action)||typeof body.key!=='string'||!/^[a-f0-9]{48}$/.test(body.key))return problem('payload');
    if(!catalog&&body.week!==board.week)return problem('week',409);
    const id=await alias(body.key,catalog?'track/'+board.song+'/'+board.level:board.week,mode);
    data={action:body.action,id};
    if(data.action==='publish'){
      const result=tally(body.trace,board.count);
      if(!result||!result.score)return problem('notes');
      Object.assign(data,result);
    }else if(data.action==='start'){
      if(!regions.has(body.country))return problem('country');
      data.country=body.country;
    }else if(data.action==='finish'){
      if(typeof body.ticket!=='string'||!/^[a-f0-9-]{36}$/.test(body.ticket))return problem('ticket');
      const result=tally(body.trace,board.count);
      if(!result||!result.score)return problem('notes');
      Object.assign(data,result,{ticket:body.ticket});
    }
  }
  // mode and week have bounded cardinality. The visitor ledger is never called here.
  try{
    const service=env.AIRBEAT_LEAGUE,space=demo?'test':'official';
    const name=catalog?'song-v1-'+space+'-'+board.song+'-'+board.level+'-'+mode:'tour-'+space+'-'+board.week+'-'+mode;
    const stub=service.getByName?service.getByName(name):service.get(service.idFromName(name));
    return await stub.fetch('https://airbeat.internal/score',{method:'POST',
      body:JSON.stringify({...data,board,mode,scope,demo})});
  }catch{return problem('busy',503);}
}

export class AirbeatLeague{
  constructor(ctx){
    this.ctx=ctx;
    this.sql=ctx.storage.sql;
    this.exec(`CREATE TABLE IF NOT EXISTS entries (
      id TEXT PRIMARY KEY,country TEXT NOT NULL,score INTEGER NOT NULL,combo INTEGER NOT NULL,attained INTEGER NOT NULL)`);
    this.exec('CREATE INDEX IF NOT EXISTS boardOrder ON entries(score DESC,combo DESC,attained,id)');
    this.exec('CREATE INDEX IF NOT EXISTS countryOrder ON entries(country,score DESC,combo DESC,attained,id)');
    this.exec('CREATE TABLE IF NOT EXISTS attempts(id TEXT PRIMARY KEY,ticket TEXT NOT NULL,country TEXT NOT NULL,opened INTEGER NOT NULL,completed INTEGER NOT NULL DEFAULT 0)');
    this.exec('CREATE INDEX IF NOT EXISTS attemptsTime ON attempts(opened)');
    this.exec('CREATE TABLE IF NOT EXISTS retention(reset INTEGER NOT NULL)');
  }
  exec(sql,...args){return [...this.sql.exec(sql,...args)];}
  view(scope,id,catalog=false){
    const order=' ORDER BY score DESC,combo DESC,attained ASC,id ASC';
    const condition=scope==='ALL'?'':' WHERE country=?';
    const args=condition?[scope]:[];
    const rows=this.exec('SELECT id,country,score,combo FROM entries'+condition+order+' LIMIT 50',...args);
    const count=this.exec('SELECT COUNT(*) AS n FROM entries'+condition,...args)[0].n;
    const countries=catalog?[]:this.exec(`SELECT country,SUM(score) AS points,COUNT(*) AS players FROM
      (SELECT country,score,ROW_NUMBER() OVER(PARTITION BY country ORDER BY score DESC,combo DESC,attained,id) AS rn
       FROM entries WHERE country<>'XX')
      WHERE rn<=3 GROUP BY country ORDER BY points DESC,country LIMIT 50`);
    let mine=null;
    if(id){
      const best=this.exec('SELECT country,score,combo,attained FROM entries WHERE id=?',id)[0];
      if(best){
        const {country,score,combo,attained}=best;
        const rank=this.exec('SELECT COUNT(*) AS ahead FROM entries WHERE score>? OR (score=? AND (combo>? OR (combo=? AND (attained<? OR (attained=? AND id<?)))))',
          score,score,combo,combo,attained,attained,id)[0].ahead+1;
        mine={id,country,score,combo,rank};
      }
    }
    return {rows,countries,count,mine};
  }
  async fetch(request){
    const {board,mode,scope,demo,action,id,country,ticket,score,combo}=await request.json();
    const now=Date.now();
    if(board.kind==='song'){
      // These objects are separate from the weekly objects. Only sandbox
      // leaderboards get an expiration alarm. No client score or raw trace is stored.
      if(action==='publish'){
        if(demo&&await this.ctx.storage.getAlarm()===null)await this.ctx.storage.setAlarm(now+2*hour);
        this.exec(`INSERT INTO entries(id,country,score,combo,attained) VALUES (?,'XX',?,?,?)
          ON CONFLICT(id) DO UPDATE SET score=excluded.score,combo=excluded.combo,attained=excluded.attained
          WHERE excluded.score>entries.score OR (excluded.score=entries.score AND excluded.combo>entries.combo)`,
          id,score,combo,now);
      }else if(action==='withdraw')this.exec('DELETE FROM entries WHERE id=?',id);
      return json({board,mode,...this.view('ALL',id,true)});
    }
    if(now>=board.reset)return problem('week',409);
    if(action==='start'){
      const existing=this.exec('SELECT opened FROM attempts WHERE id=?',id)[0];
      if(existing&&now-existing.opened<2000)return problem('limit',429);
      const token=crypto.randomUUID();
      const alarm=await this.ctx.storage.getAlarm();
      const ends=demo?Math.min(board.reset,now+2*hour):board.reset;
      if(alarm===null)await this.ctx.storage.setAlarm(Math.min(now+hour,ends));
      if(!this.exec('SELECT reset FROM retention LIMIT 1').length)this.exec('INSERT INTO retention VALUES (?)',ends);
      this.exec('INSERT OR REPLACE INTO attempts(id,ticket,country,opened) VALUES(?,?,?,?)',id,token,country,now);
      return json({board,mode,country,ticket:token,id});
    }
    if(action==='withdraw'){
      this.exec('DELETE FROM entries WHERE id=?',id);
      this.exec('DELETE FROM attempts WHERE id=?',id);
    }
    if(action==='finish'){
      const a=this.exec('SELECT country,opened,completed FROM attempts WHERE id=? AND ticket=?',id,ticket)[0];
      if(!a||now-a.opened>hour)return problem('expired',410);
      if(now-a.opened<(board.seconds-1)*1000)return problem('early',409);
      if(!a.completed){
        this.ctx.storage.transactionSync(()=>{
          this.exec(`INSERT INTO entries(id,country,score,combo,attained) VALUES (?,?,?,?,?)
          ON CONFLICT(id) DO UPDATE SET score=excluded.score,combo=excluded.combo,attained=excluded.attained,country=excluded.country
          WHERE excluded.score>entries.score OR (excluded.score=entries.score AND excluded.combo>entries.combo)`,id,a.country,score,combo,now);
          this.exec('UPDATE attempts SET completed=1 WHERE id=? AND ticket=?',id,ticket);
        });
      }
    }
    return json({board,mode,scope,...this.view(scope,id)});
  }
  async alarm(){
    const now=Date.now(),keep=this.exec('SELECT reset FROM retention LIMIT 1')[0];
    if(!keep||now>=keep.reset){
      this.exec('DELETE FROM entries');
      this.exec('DELETE FROM attempts');
      this.exec('DELETE FROM retention');
      return;
    }
    this.exec('DELETE FROM attempts WHERE opened<=?',now-hour);
    await this.ctx.storage.setAlarm(Math.min(keep.reset,now+hour));
  }
}
