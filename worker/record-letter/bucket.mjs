// CI only. No key, request payload or credential is written to the build output.
const account=process.env.CLOUDFLARE_ACCOUNT_ID;
const token=process.env.CLOUDFLARE_API_TOKEN;
if(!account||!token)throw Error('Missing Cloudflare Workers deployment settings');
const name='roky-record-letter-v1';
const base='https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(account)+'/r2/buckets';
const headers={authorization:'Bearer '+token,'Content-Type':'application/json'};
async function api(suffix,options={}){
  const res=await fetch(base+suffix,{headers,redirect:'error',signal:AbortSignal.timeout(20000),...options});
  const data=await res.json().catch(()=>({}));
  return {ok:res.ok&&data.success,code:data.errors?.[0]?.code,status:res.status};
}
let check=await api('/'+name);
if(check.status===404||check.code===10006){
  check=await api('',{method:'POST',body:JSON.stringify({name,locationHint:'apac'})});
}
if(!check.ok){
  const reason=check.code===10042?'Activate R2 on the Cloudflare account':
    [401,403].includes(check.status)?'Check Workers R2 Storage Edit permission':'Check account R2 settings';
  console.error('::error::'+reason+' (R2 HTTP '+check.status+', code '+(check.code||'unknown')+')');
  process.exitCode=1;
}else console.log('Record Letter R2 bucket ready');
