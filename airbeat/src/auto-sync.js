(function(root){
  'use strict';
  const key='airbeat.sync.v1',inputs=['cam','touch','keys'];
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  // Per-browser offsets only. Never store raw taps, audio device IDs, or video.
  class AutoSync{
    constructor(pref,storage){
      this.pref=pref;
      try{this.store=storage||root.localStorage;}catch{}
      this.values={};
      try{
        const saved=JSON.parse(this.store.getItem(key));
        for(const route of ['normal','buffered','media'])for(const input of inputs){
          const id=route+'-'+input;
          if(Number.isInteger(saved?.[id])&&Math.abs(saved[id])<=95)this.values[id]=saved[id];
        }
      }catch{}
      this.route='normal';
      this.start('keys');
    }
    start(input,learn=true){
      this.input=input;this.learn=learn;this.samples=[];this.since=0;this.last=-Infinity;
    }
    output(route){
      if(this.route===route)return;
      this.route=route;
      this.start(this.input,this.learn);
    }
    select(input){
      if(input!==this.input)this.start(input,this.learn);
    }
    value(input=this.input){return this.values[this.route+'-'+input];}
    get offset(){
      return (this.pref.autoSync?(this.value()||0):this.pref.latency)/1000;
    }
    observe(event){
      const n=event.note;
      if(!this.pref.autoSync||!this.learn||event.kind!=='judge'||event.rank===3||
        !n||n.body||n.len||n.pair||!Number.isFinite(event.diff)||n.time-this.last<.18)return;
      // Recover the uncorrected signed error. Never retime the note being judged.
      const current=this.value()||0;
      const ms=1000*event.diff+current;
      if(Math.abs(ms)>155)return;
      this.last=n.time;
      this.samples.push(ms);
      if(this.samples.length>15)this.samples.shift();
      this.since++;
      if(this.samples.length<9||this.since<3)return;
      this.since=0;
      const sorted=this.samples.slice().sort((a,b)=>a-b);
      const median=sorted[sorted.length>>1];
      const deviations=sorted.map(v=>Math.abs(v-median)).sort((a,b)=>a-b);
      const noise=deviations[deviations.length>>1];
      if(noise>(this.input==='cam'?32:23))return;
      const delta=median-current;
      const diff=Math.abs(delta);
      if(diff<Math.max(6,noise*.75)){
        if(this.value()==null){this.values[this.route+'-'+this.input]=0;this.dirty=true;}
        return;
      }
      const agreeing=this.samples.filter(v=>Math.sign(v-current)===Math.sign(delta)).length;
      if(agreeing<Math.ceil(sorted.length*.72))return;
      const step=clamp(delta*.55,-14,14);
      const next=clamp(Math.round(current+step),-95,95);
      if(next!==current){
        this.values[this.route+'-'+this.input]=next;
        this.dirty=true;
      }
    }
    save(){
      if(!this.dirty)return;
      try{this.store.setItem(key,JSON.stringify(this.values));this.dirty=false;}catch{}
    }
    reset(){
      this.values={};this.dirty=false;this.start(this.input,this.learn);
      try{this.store.removeItem(key);}catch{}
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={AutoSync};
  else root.Air.AutoSync=AutoSync;
})(globalThis);
