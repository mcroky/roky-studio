/* AIRBEAT • local audio analysis. 12 kHz mono input, with no network or storage access. */
(function(root){
  'use strict';
  const fps=200, hop=60;
  const bound=(x,l,h)=>Math.max(l,Math.min(h,x));
  const percentile=(arr,q)=>{
    const a=Array.from(arr).sort((x,y)=>x-y);
    return a[Math.floor((a.length-1)*q)]||0;
  };
  // Spectral changes in three bands, half-wave rectified and locally whitened.
  function features(samples){
    const n=Math.floor(samples.length/hop);
    const bands=Array.from({length:3},()=>new Float32Array(n));
    const rms=new Float32Array(n);
    let low=0,lower=0,mid=0;
    for(let j=0;j<n;j++){
      let l=0,m=0,h=0,peak=0;
      for(let i=j*hop;i<(j+1)*hop;i++){
        const x=samples[i];
        low+=.078*(x-low);lower+=.078*(low-lower);
        mid+=.45*(x-mid);
        l+=lower*lower;m+=(mid-lower)**2;h+=(x-mid)**2;peak+=x*x;
      }
      rms[j]=Math.sqrt(peak/hop);
      bands[0][j]=Math.sqrt(l/hop);
      bands[1][j]=Math.sqrt(m/hop);
      bands[2][j]=Math.sqrt(h/hop);
    }
    const reference=Math.max(percentile(rms,.94),percentile(rms,.995)*.38);
    if(reference<.00007)throw Error('silence');
    const onset=new Float32Array(n);
    for(let k=0;k<bands.length;k++){
      const band=bands[k],scale=10/Math.max(.0001,percentile(band,.89),reference*.05);
      const diff=new Float32Array(n);
      let avg=0,prior=0;
      for(let j=1;j<n-1;j++){
        const v=(band[j-1]+2*band[j]+band[j+1])*.25;
        const e=Math.log1p(v*scale);
        const delta=Math.max(0,e-prior);
        prior=e;
        avg+=.095*(delta-avg);
        diff[j]=Math.max(0,delta-avg*.75);
      }
      const q=percentile(diff,.985)||1;
      for(let j=0;j<n;j++)onset[j]+=Math.min(diff[j]/q,2.15)*[1.25,.82,1.04][k];
    }
    const env=new Float32Array(n);
    for(let i=2;i<n-2;i++){
      env[i]=(onset[i-2]+onset[i+2])*.1+(onset[i-1]+onset[i+1])*.24+onset[i]*.32;
    }
    return {env,rms,reference};
  }
  function tempo(env){
    const n=env.length;
    const mean=env.reduce((a,b)=>a+b,0)/n;
    const y=env.map(v=>v-mean);
    const corr=new Float32Array(Math.ceil(fps*60/69*8)+3);
    for(let lag=0;lag<corr.length;lag++){
      let sum=0;
      for(let i=lag;i<n;i++)sum+=y[i]*y[i-lag];
      corr[lag]=sum/Math.max(n*.78,n-lag);
    }
    const at=lag=>{
      const i=Math.floor(lag),a=lag-i;
      return ((1-a)*corr[i]+a*corr[i+1])/(corr[0]||1);
    };
    let best=-Infinity,bpm=120;
    for(let b=70;b<=190;b+=.1){
      const p=60*fps/b;
      // Give bar-length repetitions a voice, even when a dotted snare dominates.
      const weighted=.79*at(p)+.63*at(2*p)+.28*at(3*p)+.8*at(4*p)+.52*at(8*p)+.065*at(p/2);
      const score=weighted*(.56+.44*Math.exp(-.5*(Math.log(b/129)/.33)**2));
      if(score>best){best=score;bpm=b;}
    }
    return {bpm:Math.round(bpm*10)/10,confidence:bound(best/1.2,0,1)};
  }
  // Align the phase to drum attacks. Refine the tempo over the whole excerpt so a small
  // autocorrelation error does not accumulate by the final chorus.
  function phaseFor(env,bpm){
    const period=60*fps/bpm;
    const hist=new Float64Array(Math.ceil(period));
    for(let i=0;i<env.length;i++){
      const index=Math.round((i%period)*hist.length/period)%hist.length;
      hist[index]+=env[i]*env[i];
    }
    let peak=0,m=-1;
    for(let i=0;i<hist.length;i++){
      let v=0;
      for(let j=-5;j<=5;j++)v+=hist[(i+j+hist.length)%hist.length]*(6-Math.abs(j));
      if(v>m){m=v;peak=i;}
    }
    return {offset:peak/hist.length*60/bpm,bpm,score:m*period};
  }
  function analyze(samples){
    const {env,rms,reference}=features(samples);
    const rough=tempo(env);
    let best=phaseFor(env,rough.bpm);
    for(let d=-.7;d<.701;d+=.02){
      const guess=phaseFor(env,rough.bpm+d);
      if(guess.score>best.score)best=guess;
    }
    const bpm=Math.round(best.bpm*100)/100;
    return {bpm,confidence:rough.confidence,env,rms,reference,duration:samples.length/12000};
  }
  function makeGrid(analysis,bpm=analysis.bpm,nudge=0){
    const {duration,env,rms,reference}=analysis;
    const phase=phaseFor(env,bpm);
    const step=60/bpm;
    const grid=[],power=[],holes=[];
    const offset=(phase.offset>step*.5?phase.offset-step:phase.offset)+nudge/1000;
    const last=Math.floor((duration-offset-.46)/step);
    let nearest=0;
    for(let i=0;i<=last+1;i++){
      const t0=offset+step*i;
      const ix=Math.round((t0-nudge/1000)*fps);
      const margin=Math.min(.08,.18*step);
      let strength=-1,attack=ix,energy=0;
      for(let k=Math.max(0,ix-18);k<Math.min(env.length,ix+Math.ceil(step*fps*.83));k++){
        energy=Math.max(energy,rms[k]);
        const d=Math.abs(k-ix)/fps;
        const v=env[k]*(1-d*.6/margin);
        if(d<margin&&v>strength){strength=v;attack=k;}
      }
      nearest=nearest*.72+(attack-ix)/fps*.28;
      grid.push(t0+nearest);
      power.push(energy);
      if(energy<reference*.06)holes.push([i,i+1]);
    }
    let order='0';
    for(let i=16;i<=last;i+=16){
      const volume=power.slice(i,i+16).reduce((a,b)=>a+b,0)/Math.min(16,power.length-i)/reference;
      const pool=volume<.84?'123':volume<1.19?'ABC2':'ACDEF';
      order+=pool[(Math.floor(volume*13)+i/16)%pool.length];
    }
    return {grid,power,order,offset,last,holes,bpm};
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={analyze,makeGrid,tempo,features,phaseFor};
  else if(root.document)Object.assign(root.Air,{analyze,makeGrid});
  else root.onmessage=event=>{
    try{
      const result=analyze(event.data);
      root.postMessage(result,[result.env.buffer,result.rms.buffer]);
    }catch(e){root.postMessage({error:e.message});}
  };
})(globalThis);
