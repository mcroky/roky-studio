/* Portable progress includes game IDs and numbers only. Merging never adds XP twice. */
(function(root){
  'use strict';
  const node=typeof module!=='undefined'&&module.exports;
  const A=node?require('./engine.js'):root.Air;
  const career=node?require('./career.js'):A.career;
  const tour=node?require('./tour.js'):A.tour;
  const ids=new Set(A.tracks.map(t=>t.id));
  const marker='roky.airbeat.player';
  const check=condition=>{if(!condition)throw Error('invalidPlayer');};
  const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  const object=o=>o&&typeof o==='object'&&!Array.isArray(o);
  function snapshot(p){
    return {format:marker,version:1,xp:p.career.xp,legacy:p.career.legacy,favorites:p.favorites.slice(),
      records:p.records,days:p.days,plays:p.plays,tour:tour.restore(p.tour,p.career.xp)};
  }
  function decode(raw){
    check(typeof raw==='string'&&raw.length<=600000);
    const b=JSON.parse(raw);
    check(b?.format===marker&&b.version===1&&integer(b.xp,career.cap)&&integer(b.legacy,b.xp));
    check(integer(b.plays,1e8)&&Array.isArray(b.favorites)&&b.favorites.every(id=>ids.has(id)));
    check(object(b.records)&&object(b.days));
    const records={},days={};
    for(const [key,r] of Object.entries(b.records)){
      check(/^[a-z]+_[0-2]_(manual|cam)$/.test(key)&&ids.has(key.split('_')[0]));
      check(object(r)&&integer(r.score,1000000)&&['D','C','B','A','S','SS'].includes(r.rating));
      check(Number.isFinite(r.accuracy)&&r.accuracy>=0&&r.accuracy<=100&&integer(r.maxCombo,9999)&&typeof r.full==='boolean');
      records[key]={score:r.score,rating:r.rating,accuracy:r.accuracy,maxCombo:r.maxCombo,full:r.full};
    }
    for(const [key,d] of Object.entries(b.days)){
      check(/^\d{5}$/.test(key)&&object(d)&&integer(d.mask,7)&&integer(d.score,1000000));
      days[key]={mask:d.mask,score:d.score};
    }
    if(b.tour!==undefined)check(object(b.tour));
    return {xp:b.xp,legacy:b.legacy,records,days,plays:b.plays,tour:tour.restore(b.tour,b.xp),favorites:[...new Set(b.favorites)]};
  }
  function merged(p,b){
    const xp=Math.max(p.career.xp,b.xp),legacy=Math.max(p.career.legacy,b.legacy);
    return {...career.combine(p,b),favorites:[...new Set([...p.favorites,...b.favorites])],
      tour:tour.merge(Object.keys(p.records).length?p.tour:b.tour,Object.keys(p.records).length?b.tour:p.tour,xp),
      career:{...p.career,xp,legacy}};
  }
  if(node){module.exports={snapshot,decode,merged};return;}
  const {icon,t,$,pref}=A;
  class Transfer{
    constructor(show){
      this.show=show;
      $('restoreFile').addEventListener('change',async e=>{
        const file=e.target.files?.[0];
        e.target.value='';
        if(!file)return;
        const request=++this.request;
        this.incoming=null;this.error='';
        try{
          check(file.size>0&&file.size<=600000);
          const next=decode(await file.text());
          if(request!==this.request)return;
          this.incoming=next;
        }catch{this.error='invalidPlayer';}
        if(request===this.request&&$('panel').open&&$('panel').dataset.page==='transfer')this.show('transfer');
      });
      this.reset();
    }
    reset(){
      this.request=(this.request||0)+1;this.error='';this.incoming=null;
    }
    view(){
      const info=this.incoming;
      if(info){
        const after=merged(pref,info);
        const before=career.status(pref.career.xp);
        const next=career.status(after.career.xp);
        return '<div class="importReview"><strong>LV '+before.level+' → LV '+next.level+'</strong>'+
          '<span>'+before.xp.toLocaleString()+' XP → '+next.xp.toLocaleString()+' XP</span>'+
          '<span>'+t('transferStats',Object.keys(after.records).length,after.favorites.length)+'</span></div>'+
          '<p>'+t('mergeRule')+'</p>'+(this.error?'<p role="alert" class="problem">'+t(this.error)+'</p>':'')+
          '<button class="btn primary" id="applyPlayer">'+icon('check')+t('mergePlayer')+'</button>'+
          '<button class="btn ghost" id="cancelImport">'+t('cancel')+'</button>';
      }
      return '<p>'+t('transferGuide')+'</p>'+
        '<button class="btn primary" id="exportPlayer">'+icon('save')+t('backupFile')+'</button>'+
        '<button class="btn ghost" id="importPlayer" '+(A.saveState.readOnly?'disabled':'')+'>'+icon('add')+t('restorePlayer')+'</button>'+
        (this.error?'<p class="problem" role="alert">'+t(this.error)+'</p>':'')+
        '<p class="note">'+t('transferPrivate')+'</p>';
    }
    click(id){
      if(id==='exportPlayer'){
        const anchor=document.createElement('a');
        const blob=new Blob([JSON.stringify(snapshot(pref))],{type:'application/json'});
        anchor.href=URL.createObjectURL(blob);
        anchor.download='AIRBEAT-LV'+career.status(pref.career.xp).level+'.json';
        document.body.append(anchor);anchor.click();anchor.remove();
        setTimeout(()=>URL.revokeObjectURL(anchor.href),30000);
      }else if(id==='importPlayer'){
        $('restoreFile').click();
      }else if(id==='cancelImport'){
        this.reset();this.show('transfer');
      }else if(id==='applyPlayer'&&this.incoming){
        const old={...pref};
        Object.assign(pref,merged(pref,this.incoming));
        if(A.save()){
          this.reset();A.profile.sync();A.world.ui.fresh=true;A.world.sync();this.show('profile');
        }else{
          Object.assign(pref,old);
          this.error='noSave';this.show('transfer');
        }
      }
    }
  }
  A.Transfer=Transfer;
})(globalThis);
