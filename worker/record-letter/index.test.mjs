
test('calendar lock blocks bytes, expiry starts on release, owner can recall early',async()=>{
  const {call,post,box,packet,storage}=setup();
  const day=86400000,opens=Date.now()+day;
  for(const invalid of [0,'now',opens-2*day,opens+30*day,opens+'&open='+opens]){
    assert.equal((await post(160,'1&open='+invalid)).status,400);
  }
  const {id,owner,expiry}=await (await post(160,'7&open='+opens)).json();
  assert.equal(expiry,opens+7*day);
  assert.equal(storage.alarm,expiry);
  const dest=path+'/'+id;
  const locked=await call(dest);
  assert.equal(locked.status,423);
  assert.deepEqual(await locked.json(),{error:'locked',opens});
  assert.equal((await call(dest+'?open=0')).status,400);
  assert.equal((await call(dest,'DELETE',null,{Authorization:'Bearer '+owner})).status,204);
  assert.equal((await call(dest)).status,404);
  assert.equal(box.first('SELECT count(*) AS n FROM scheduled').n,0);
  const next=await (await post(160,'1&open='+opens)).json();
  box.sql.exec('UPDATE scheduled SET opens=? WHERE id=?',Date.now()-1,next.id);
  assert.deepEqual(new Uint8Array(await (await call(path+'/'+next.id)).arrayBuffer()),packet(160));
  box.sql.exec('UPDATE inbox SET expiry=0 WHERE id=?',next.id);
  await box.alarm();
  assert.equal(box.first('SELECT count(*) AS n FROM scheduled').n,0);
  assert.equal(storage.alarm,null);
});
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import service,{SealedLetters} from './index.mjs';
const path='/v1/letters',origin='https://mcroky.github.io';
function setup(){
  const db=new DatabaseSync(':memory:');
  const storage={
    sql:{exec:(q,...arg)=>db.prepare(q).all(...arg.map(x=>x instanceof ArrayBuffer?new Uint8Array(x):x))},
    transactionSync(fn){
      db.exec('BEGIN');
      try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}
    },
    setAlarm:async t=>{storage.alarm=t},deleteAlarm:async()=>{storage.alarm=null}
  };
  const box=new SealedLetters({storage});
  const accept={limit:async()=>({success:true})};
  const env={MAIL:{get:()=>box,idFromName:k=>k},SEND_LIMIT:accept,OPEN_LIMIT:accept};
  const call=(url,method='GET',body,headers={})=>service.fetch(new Request('https://mail.test'+url,{body,method,
    headers:{Origin:origin,...(body?{'Content-Length':String(body.byteLength),'Content-Type':'application/octet-stream'}:{}),...headers}}),env);
  const packet=n=>{const a=new Uint8Array(n);a.set([82,76,50,1]);a[n-1]=197;return a};
  const post=(n=160,d=7)=>call(path+'?days='+d,'POST',packet(n));
  return {storage,box,env,call,post,packet};
}
test('create, read exact bytes, separate owner credential and revoke',async()=>{
  const {call,post,box,packet,storage}=setup();
  const len=2714009;
  const result=await post(len);
  assert.equal(result.status,201);
  const {id,owner,expiry}=await result.json();
  assert.equal(storage.alarm,expiry);
  assert.equal(box.first('SELECT bytes FROM usage').bytes,len);
  assert.notEqual(box.first('SELECT receipt FROM inbox').receipt,owner);
  const dest=path+'/'+id;
  const got=await call(dest);
  assert.match(got.headers.get('Cache-Control'),/no-store/);
  assert.equal(got.headers.get('Access-Control-Allow-Origin'),origin);
  assert.deepEqual(new Uint8Array(await got.arrayBuffer()),packet(len));
  assert.equal((await call(dest,'DELETE')).status,403);
  assert.equal((await call(dest,'DELETE',null,{Authorization:'Bearer '+'0'.repeat(64)})).status,403);
  assert.equal((await call(dest,'DELETE',new Uint8Array(5),{Authorization:'Bearer '+owner})).status,400);
  assert.equal((await call(dest,'DELETE',new Uint8Array(0),{Authorization:'Bearer '+owner})).status,204);
  assert.equal((await call(dest)).status,404);
  assert.equal(storage.alarm,null);
  assert.equal(box.first('SELECT bytes FROM usage').bytes,0);
  assert.equal(box.first('SELECT COUNT(*) AS n FROM chunks').n,0);
});
test('expiry is enforced on access before cleanup, and alarms remove only expired data',async()=>{
  const {post,box,call,storage}=setup();
  const later=await (await post(257,30)).json();
  const first=await (await post(129,1)).json();
  assert.equal(storage.alarm,first.expiry);
  box.sql.exec('UPDATE inbox SET expiry=0 WHERE id=?',first.id);
  assert.equal((await call(path+'/'+first.id)).status,404);
  await box.alarm();
  assert.equal(box.first('SELECT bytes FROM usage').bytes,257);
  assert.equal(storage.alarm,later.expiry);
  assert.equal((await call(path+'/'+later.id)).status,200);
});
test('no listings, no arbitrary URLs, no oversized writes and no cross-origin access',async()=>{
  const {call,post,env,box,packet}=setup();
  assert.equal((await call(path,'OPTIONS')).status,204);
  assert.equal((await call(path)).status,405);
  assert.equal((await call(path+'/all')).status,404);
  assert.equal((await call(path,'GET',null,{Origin:'https://outside.invalid'})).status,403);
  assert.equal((await post(60)).status,413);
  assert.equal((await post(100,400)).status,400);
  const upload=path+'?days=1';
  assert.equal((await call(upload,'POST',packet(100),{'Content-Length':'99999999'})).status,413);
  assert.equal((await call(upload,'POST',packet(100),{'Content-Type':'text/html'})).status,415);
  assert.equal((await call(upload,'POST',new Uint8Array(70))).status,400);
  box.sql.exec('UPDATE usage SET bytes=2000000000');
  assert.equal((await post()).status,507);
  env.SEND_LIMIT={limit:async()=>({success:false})};
  assert.equal((await post()).status,429);
  assert.equal(box.first('SELECT count FROM usage').count,0);
});
