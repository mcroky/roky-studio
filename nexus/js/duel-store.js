'use strict';
// Keep unrelated saves independent. A damaged save is backed up before a
// replacement, and a newer version is never overwritten by this build.
const duelStore=(()=>{
  const memoryWarning='저장 공간이 부족하거나 잠겨 있어 이 창에만 기록됩니다.';
  function open(key,fresh,valid,storage=()=>localStorage){
    let value=fresh(),warning='',persistent=true;
    function fallback(message=memoryWarning){warning=message;persistent=false;}
    function read(){
      if(!persistent)return value;
      try{
        const raw=storage().getItem(key);
        if(raw===null){value=fresh();return value;}
        let parsed;
        try{parsed=JSON.parse(raw);}catch{}
        if(parsed?.version>1){
          fallback('더 새 버전의 기록을 보호하고 있어요. 지금 플레이는 이 창에만 남습니다.');
        }else if(parsed?.version===1&&valid(parsed)){
          value=parsed;
        }else{
          const backup=key+'.backup';
          if(storage().getItem(backup)!==raw)storage().setItem(backup,raw);
          warning='읽을 수 없는 이전 기록은 따로 보관했습니다.';
          value=fresh();
        }
      }catch{fallback();}
      return value;
    }
    function change(fn){
      const next=JSON.parse(JSON.stringify(read()));
      if(fn(next)===false)return false;
      if(next.version!==1||!valid(next))throw Error('Invalid save for '+key);
      if(persistent)try{storage().setItem(key,JSON.stringify(next));}catch{fallback();}
      value=next;
      return true;
    }
    read();
    return {get data(){return value;},get warning(){return warning;},change,read};
  }
  const int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
  const list=(a,length,check)=>Array.isArray(a)&&a.length===length&&a.every(check);
  return {open,int,list};
})();
