'use strict';
// Render short, non-musical impact and friction noises at the device sample
// rate. Keep the combat RNG, the replay clock and the audio clock independent.
const parrySound=(()=>{
  const TAU=Math.PI*2;
  const levels={parry:1.25,perfect:1.38,jab:1.26,cross:1.35,finish:1.47,smash:1.64,hurt:1.2,
    defended:.62,signal:.74,freeze:.85,powerReady:.87,windup:.56,break:1.04,
    dodge:.92,clash:1.2,flurry:.96,art:.95,transform:1.02,slam:1.29,
    sweepCue:.87,clashCue:.83,smashCue:.85,aim:.72,
    unsheathe:.76,bell:.87,coil:.85,wings:.75,ignition:.79,braced:.78,lure:.69,
    snap:.67,vanish:.68,sunCue:.87,
    awakenBlade:.94,awakenBronze:.89,awakenTide:1,awakenWings:.94,awakenFire:.97,
    pull:.57,flurryR:1.02,flurryHot:1.11,flurryHotR:1.08,
    star:.69,vine:.76,cog:.64,lunar:.67,spear:.77,lava:.79,unionHit:1.06,switchArt:.71,
    echo:1.27,bloom:1.26,sundial:1.28,prism:1.22,abyss:1.33,nova:1.42,ko:1.37};
  const weapons=['star','vine','cog','lunar','spear','lava'];
  const storyHits=['echo','bloom','sundial','prism','abyss','nova'];
  // The glove flight time is shared by the sample envelopes and the view.
  // The defaults also allow testing this little synthesizer in isolation.
  const leads={};
  for(const [name,kind,fallback] of [['jab','jab',.033],['cross','cross',.042],['finish','hook',.046],
    ['smash','upper',.055],['slam','slam',.05],['clash','clash',.026],['flurry','rush',.02]]){
    leads[name]=typeof impactMotion==='undefined'?fallback:impactMotion.profiles[kind][0];
  }
  function render(data,rate,name,leads){
    const N=data.length;
    let seed=0x91ca2399;
    for(const ch of name)seed=Math.imul(seed^ch.charCodeAt(0),1664525);
    const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const metal=(delay,frequency,decay,amp,drop=0,fall=.012)=>{
      const start=Math.round(delay*rate),stop=Math.min(N,start+Math.ceil(6*decay*rate));
      for(let i=start;i<stop;i++){
        const t=(i-start)/rate;
        const angle=TAU*(frequency*t+(drop?drop*fall*(1-Math.exp(-t/fall)):0));
        data[i]+=Math.sin(angle)*amp*Math.exp(-t/decay)*Math.min(1,t*1800);
      }
    };
    // A pair of first-order filters shapes a burst of noise. The long attack
    // on the sleeve swish and the sub-ms strike have very different contours.
    const burst=(delay,low,high,attack,decay,amp)=>{
      const start=Math.round(delay*rate),stop=Math.min(N,start+(attack+6*decay)*rate);
      const lo=1-Math.exp(-TAU*low/rate),hi=1-Math.exp(-TAU*high/rate);
      let a=0,b=0;
      for(let i=start;i<stop;i++){
        const t=(i-start)/rate,x=random()*2-1;
        a+=hi*(x-a);b+=lo*(x-b);
        const env=t<attack?t/attack:Math.exp(-(t-attack)/decay);
        data[i]+=(a-b)*env*amp;
      }
    };
    const strike=(delay,freq,weight)=>{
      burst(delay,1500,11600,.001,.010,1.20);
      burst(delay+.002,230,2280,.002,.026,2.40);
      burst(delay+.012,70,690,.003,.048*weight,1.9);
      metal(delay+.002,freq*2.23,.018,.42,152);
      metal(delay+.005,freq,.057*weight,.83,115,.009);
      metal(delay+.009,freq*.61,.069*weight,.46,81,.014);
    };
    const clang=(delay,amp,weight)=>{
      for(const [f,d,a] of [[537,.034,.43],[971,.047,.56],[1683,.089,.33],[2792,.066,.28],[3897,.048,.15],[6307,.029,.13]])
        metal(delay+random()*.003,f,d*weight,amp*a,15,.006);
      burst(delay,1500,14000,.0006,.022,amp*1.9);
    };
    if(name==='parry'||name==='perfect'){
      const perfect=name==='perfect';
      strike(0,134,.67);clang(.002,.9,perfect?1.48:.83);
      burst(.013,480,6400,.019,.073,.85);
      clang(.035,.28,.72);
      if(perfect){
        // One short snap and an airy ricochet above the glove.
        metal(.009,2442,.12,.20,66,.002);
        metal(.044,4726,.08,.09);
        burst(.075,3800,9800,.033,.096,.28);
        burst(.071,350,2700,.014,.044,1.68);
        metal(.084,87,.096,.57,141,.012);
        metal(.096,1969,.15,.16,460,.037);
      }
    }else if(['jab','cross','finish','smash'].includes(name)){
      const heavy=name==='smash',last=heavy||name==='finish';
      const d=leads[name];
      burst(0,260,2450,d,.015,.94);
      if(name==='cross')burst(.003,175,910,d*.63,.022,1.63);
      strike(d,heavy?67:last?82:name==='cross'?101:138,heavy?2.29:last?1.46:.86);
      burst(d+.006,650,4600,.0008,.008,.82);
      // The brittle plate reacts after the softer body of the glove.
      metal(d+.004,name==='jab'?1044:826,last?.029:.017,.25,92,.014);
      if(name==='cross'){
        burst(d+.017,157,1304,.002,.033,2.37);metal(d+.021,67,.068,.55,120);
      }
      // A second, asymmetric crack follows the compression of the glove.
      burst(d+(name==='cross'?.022:.011),470,6800,.0014,last?.035:.019,1.46);
      burst(d+.039,130,760,.008,.047,last?1.88:.66);
      if(last){
        clang(d+.015,.34,.87);
        burst(d+.034,110,2100,.014,.091,1.25);
        metal(d+.013,49,.14,.73,30);
      }
      if(heavy){
        strike(d+.071,58,1.65);
        burst(d+.051,46,400,.029,.141,2.3);
        burst(d+.114,460,5160,.003,.048,1.26);
        metal(d+.102,111,.097,.49,22);
        for(let j=0;j<14;j++)metal(d+.088+random()**1.5*.25,1780+random()*4900,.016+random()*.054,.09+random()*.09);
      }
    }else if(name==='hurt'||name==='defended'){
      const guarded=name==='defended';
      strike(0,guarded?164:74,guarded?.64:1.54);
      burst(.004,75,338,.002,.124,guarded?1.2:3.6);
      if(!guarded)metal(.027,58,.145,.39,57);
    }else if(name==='signal'){
      metal(0,1322,.027,.61,245);
      metal(.003,3647,.018,.4);
      burst(.002,1650,7600,.004,.023,.76);
    }else if(name==='pull'){
      burst(.063,1220,6700,.303,.029,.84);
      burst(.067,170,1054,.308,.038,1.52);
      for(let i=0;i<6;i++){
        const a=.074+Math.sqrt(i/5)*.29;
        metal(a,310+random()*1100,.011,.104,242,.018);
      }
    }else if(name==='powerReady'){
      clang(0,.63,.75);
      burst(0,900,6700,.044,.07,.48);
    }else if(name==='freeze'){
      for(const d of [0,.21]){
        metal(d,768,.023,.68,866,.003);
        burst(d+.002,930,6000,.002,.018,2.1);
      }
      burst(.09,2100,10400,.17,.067,.29);
    }else if(name==='dodge'){
      burst(0,750,5700,.048,.06,.92);
      burst(.038,110,1690,.043,.047,2.45);
      burst(.088,48,610,.035,.054,2.18);
    }else if(name==='clash'){
      const d=leads.clash;
      burst(0,110,2960,d,.013,1);
      strike(d,91,1.25);clang(d+.003,.85,1.1);
      burst(d+.012,930,9500,.008,.049,1.14);
      strike(d+.065,71,1.15);
      metal(d+.076,318,.061,.34,720,.027);
    }else if(name.startsWith('flurry')){
      const right=name.endsWith('R'),heavy=name.includes('Hot');
      const d=leads.flurry;
      burst(0,280,1890,.012,.009,.71);
      strike(d,right?119:159,heavy?.74:.5);
      burst(d+.011,right?345:541,5700,.002,.014,1.41);
      if(heavy){
        metal(d+.019,81,.029,.52,111);
        burst(d+.023,690,9100,.001,.022,.86);
      }
    }else if(name==='slam'){
      const d=leads.slam;
      burst(0,170,1500,d,.017,1.55);
      strike(d,79,2.3);strike(d+.086,45,1.79);
      burst(d+.077,32,520,.029,.168,3.22);
      clang(d+.102,.6,1.6);
      for(let j=0;j<18;j++)metal(d+.099+random()*.283,980+random()*5830,.034+random()*.057,.087);
    }else if(name==='art'){
      burst(0,168,2750,.093,.101,1.4);
      clang(.093,.35,1.7);metal(.12,102,.096,.45,132);
      burst(.173,1230,8770,.277,.14,.35);
    }else if(name==='echo'){
      strike(0,137,.94);
      for(let i=1;i<3;i++){
        strike(.064*i,137-i*24,.91-i*.12);
        burst(.064*i+.012,620,5900,.012,.036,.57);
      }
    }else if(name==='bloom'){
      strike(0,105,1.16);
      burst(.025,1100,9700,.092,.16,.66);
      for(let i=0;i<24;i++){
        const u=random();
        burst(.04+u*.3,390+u*2820,7900,.005,.013,.27);
        metal(.045+u*.3,460+random()*4610,.056,.073,480);
      }
    }else if(name==='sundial'){
      strike(0,114,1.04);
      for(const t of [0,.076,.172,.308]){
        burst(t,860,7600,.001,.013,.87);
        metal(t,1164,.034,.32,286,.006);
        metal(t+.006,2441,.079,.166);
      }
    }else if(name==='prism'){
      strike(0,99,1.04);clang(.012,.54,.52);
      for(let j=0;j<27;j++)metal(.01+random()**1.64*.31,1240+random()*4770,.048+random()*.05,.16);
    }else if(name==='abyss'){
      strike(0,75,1.24);
      burst(.014,56,940,.082,.135,3.09);
      for(let j=0;j<18;j++)metal(.024+random()*.25,133+random()*801,.019,.126,-84);
      burst(.114,950,7000,.061,.107,.47);
    }else if(name==='nova'){
      strike(0,69,1.85);strike(.085,51,1.67);
      burst(.004,88,975,.01,.178,3.28);
      burst(.044,670,3640,.063,.114,1.2);
      for(let i=0;i<26;i++)burst(.05+random()*.35,570,6700,.001,.008,.7);
    }else if(name==='ko'){
      // Leave the winning contact clear. Glass breaks out of the held pose,
      // then a falling rumble and scattered debris decay before the report.
      burst(.074,350,4000,.076,.028,.72);
      strike(.171,62,2.82);clang(.193,.71,1.27);
      burst(.19,55,920,.034,.237,3.32);
      burst(.22,1110,9450,.039,.167,.58);
      metal(.215,37,.235,.66,82,.042);
      for(let j=0;j<28;j++)metal(.205+random()**1.2*.538,1240+random()*5540,.082,.105,35);
    }else if(name.startsWith('awaken')){
      // The aperture bursts at 0.60 s. Give it an identifying lead-in
      // and leave a quiet gap before the next move can be answered.
      burst(.012,43,577,.184,.211,2.17);
      metal(.046,37,.246,.52,147,.141);
      if(name==='awakenBlade'){
        for(const d of [.035,.302,.597]){
          burst(d,728,7486,.041,.057,.97);
          burst(d+.059,211,3029,.004,.042,.94);
          for(const f of [1648,3256,4810])metal(d+.052,f,.106,.123,-f*.45,.071);
        }
        clang(.606,.41,1.91);
      }else if(name==='awakenBronze'){
        for(const d of [.04,.59]){
          for(const f of [99,216,313,502,942,1109,1794])
            metal(d+random()*.012,f,.39,.36/Math.sqrt(f/99),25,.013);
          clang(d,.49,1.31);
          burst(d,43,674,.035,.094,1.47);
        }
      }else if(name==='awakenTide'){
        burst(.031,72,2009,.521,.231,1.97);
        for(let i=0;i<43;i++){
          const t=random()*1.21,f=127+random()*678;
          metal(.032+t,f,.022,.24,-f*.61,.026);
          burst(.017+t,1110,7160,.004,.014,.39);
        }
      }else if(name==='awakenWings'){
        for(let i=0;i<16;i++){
          const d=.016+i**.78*.124;
          burst(d,1342,7861,.021,.021,.96);
          burst(d+.018,79,1451,.013,.033,1.86);
        }
        metal(.405,1338,.185,.19,-761,.341);
      }else{
        burst(.101,91,1780,.469,.309,2.34);
        burst(.449,2144,7643,.161,.189,.73);
        for(let i=0;i<46;i++)burst(.04+random()*1.18,1891,9634,.001,.011,.71);
        metal(.143,189,.23,.5,-158,.179);
      }
      strike(.602,54,1.92);
    }else if(name==='transform'){
      burst(.021,53,530,.162,.327,3.62);
      metal(.19,32,.316,.72,158,.072);
      for(let j=0;j<19;j++){
        const a=random();
        metal(.035+a*.63,660+random()*3560,.04+random()*.14,.078,141,.026);
      }
      clang(.61,.38,1.9);strike(.62,52,2);
    }else if(name==='unsheathe'){
      // Friction gives way to a short ringing edge.
      burst(0,490,7720,.046,.051,1.04);
      burst(.031,2990,10520,.085,.063,.67);
      for(const f of [1692,3325,5071])metal(.032,f,.092,.16,-f*.52,.055);
      metal(.051,203,.079,.39,166);
    }else if(name==='bell'){
      burst(0,40,780,.06,.13,2.26);
      for(const [hz,level] of [[106,.58],[226,.31],[304,.27],[518,.18],[998,.12],[1292,.11]])
        metal(.031+random()*.007,hz,.26,level,31,.008);
      clang(.047,.22,1.58);
    }else if(name==='coil'||name==='snap'){
      const short=name==='snap';
      const len=short?.072:.39;
      burst(0,98,1262,len*.24,len*.39,2.25);
      for(let i=0;i<17;i++){
        const d=random()*len,f=116+random()*520;
        metal(d,f,.012+random()*.014,.27,-f*.51,.017);
        burst(d,420,4600,.004,.014,.41);
      }
      if(short)strike(.012,162,.78);
    }else if(name==='wings'||name==='vanish'){
      const phasing=name==='vanish';
      for(let i=0;i<(phasing?3:7);i++){
        const d=.008+i*.067,weight=phasing?1:1-i*.106;
        burst(d,910,7260,.015,.019,weight*.94);
        burst(d+.012,114,1690,.008,.034,weight*1.83);
      }
      metal(.008,phasing?1450:601,.108,.184,phasing?-622:777,.094);
    }else if(name==='ignition'){
      burst(0,73,1028,.15,.16,2.71);
      burst(.069,910,5800,.16,.12,.8);
      metal(.018,219,.209,.45,-158,.20);
      for(let i=0;i<13;i++)burst(random()*.33,3130,9200,.001,.014,.64);
    }else if(name==='braced'){
      clang(0,.65,.46);strike(.041,98,.92);clang(.061,.55,.74);
    }else if(name==='lure'){
      burst(0,176,5600,.002,.086,.77);
      metal(.014,97,.088,.69,483,.051);
    }else if(name==='sunCue'){
      clang(0,.49,.39);metal(.012,1864,.076,.48,-725,.017);
      burst(.01,1741,9700,.01,.024,.87);
    }else if(name==='sweepCue'){
      burst(0,1250,8100,.021,.04,.69);
      metal(.009,233,.052,.74,321,.028);
    }else if(name==='clashCue'){
      clang(.001,.71,.27);clang(.063,.64,.45);
    }else if(name==='smashCue'){
      metal(0,1610,.104,.42,192);metal(0,3640,.068,.24);
      burst(.005,3700,10700,.003,.026,.83);
    }else if(name==='aim'){
      burst(.018,210,2700,.256,.097,1.1);
    }else if(name==='windup'){
      burst(0,90,1020,.164,.072,2.23);
      burst(.051,480,3710,.124,.046,.54);
    }else if(name==='star'){
      // Rotor, then three tiny electrical discharges.
      burst(0,1200,8850,.027,.034,.91);metal(.018,2090,.044,.36,1340,.024);
      for(const t of [.031,.054,.087])burst(t,820,12600,.0003,.009,1.61);
      metal(.031,154,.025,.82,775,.011);
    }else if(name==='vine'){
      burst(0,170,1670,.027,.017,1.85);burst(.033,840,9210,.001,.018,1.13);
      for(let i=0;i<12;i++)burst(.018+random()*.124,420,5740,.002,.01,.85);
      metal(.036,234,.031,.62,329,.009);
    }else if(name==='cog'){
      for(let i=0;i<5;i++){
        const t=.009+i*.024;
        burst(t,1200,6900,.0003,.006,1.52);
        metal(t,732+125*(i%2),.012,.46,381);
      }
      metal(.03,1362,.104,.37,131);metal(.034,211,.059,.45,240);
    }else if(name==='lunar'){
      burst(0,970,13800,.023,.022,.84);burst(.046,1390,10120,.016,.03,.94);
      for(const f of [1743,2465,3840,5723])metal(.03+random()*.043,f,.065,.245,173,.016);
      metal(.023,553,.053,.53,-255,.041);
    }else if(name==='spear'){
      burst(.002,90,860,.024,.051,2.97);
      for(let i=0;i<16;i++){
        const f=473+random()*1520;
        metal(.024+random()*.14,f,.015,.22,-f*.55,.012);
      }
      metal(.029,109,.078,.64,392,.019);
    }else if(name==='lava'){
      burst(0,190,1720,.035,.059,2.81);burst(.034,1500,7820,.003,.044,1.06);
      metal(.036,69,.088,.72,218,.016);
      for(let i=0;i<16;i++)burst(.05+random()*.203,1640,11200,.0004,.005,.72);
    }else if(name==='unionHit'){
      strike(0,83,1.73);clang(.018,.54,.86);
      burst(.023,111,1800,.027,.091,2.36);metal(.031,57,.092,.75,156);
    }else if(name==='switchArt'){
      burst(0,430,6300,.058,.061,1.02);clang(.058,.52,.49);
      metal(.034,1040,.081,.43,-796,.042);metal(.066,79,.088,.76,164);
    }else if(name==='break'){
      burst(.046,90,470,.094,.135,4.2);
      burst(.09,820,5800,.052,.138,.71);
      for(let i=0;i<18;i++)metal(.051+random()**1.5*.26,1280+random()*5210,.018+random()*.067,.11+random()*.12);
    }
    for(let i=0;i<N;i++){
      // A single reflection prevents a dry impact. The last 15 ms always
      // decay to silence, even when a high playback rate is selected.
      const echo=i-Math.round(rate*.048);
      const a=data[i]+(echo>=0?data[echo]*.116:0);
      data[i]=Math.tanh(a*1.18)*levels[name]*Math.min(1,(N-1-i)/(.015*rate));
    }
  }
  const length=(name,rate)=>Math.ceil(rate*(name==='transform'||name.startsWith('awaken')?1.63:name==='ko'?1.31:
    storyHits.includes(name)||['art','smash','break','perfect','freeze','slam','bell','ignition','coil','wings'].includes(name)?.85:.48));
  function create(context,bus){
    const samples=new Map(),pool=new Set(),counts={};
    const detune=[1,.963,1.052,.985,1.024];
    const rate=context.sampleRate;
    let preparation,pull;
    // A single local worker prepares the expensive metal/impact envelopes
    // during the opening countdown. No audio context or external files are
    // needed by the worker. play() can always synthesize a missing effect.
    function prepare(){
      if(preparation)return preparation;
      if(typeof Worker==='undefined')return Promise.resolve(false);
      preparation=new Promise(resolve=>{
        let worker,url;
        const close=ok=>{worker?.terminate();if(url)URL.revokeObjectURL(url);resolve(ok);};
        try{
          const program=`'use strict';
            const TAU=Math.PI*2;
            const render=${render.toString()};
            let levels;
            self.onmessage=({data})=>{
              levels=data.levels;
              for(const [name,n] of data.jobs){
                const pcm=new Float32Array(n);
                render(pcm,data.rate,name,data.leads);
                self.postMessage({name,pcm},[pcm.buffer]);
              }
              self.postMessage(null);
            };`;
          url=URL.createObjectURL(new Blob([program],{type:'text/javascript'}));
          worker=new Worker(url);
          worker.onerror=e=>{e.preventDefault();close(false);};
          worker.onmessageerror=()=>close(false);
          worker.onmessage=({data})=>{
            if(!data){close(true);return;}
            const {name,pcm}=data;
            if(samples.has(name))return;
            const sample=context.createBuffer(1,pcm.length,rate);
            sample.getChannelData(0).set(pcm);samples.set(name,sample);
          };
          const order=new Set(['windup','signal','parry','perfect','jab','cross','finish',...Object.keys(levels)]);
          const jobs=Array.from(order,name=>[name,length(name,rate)]);
          worker.postMessage({jobs,levels,rate,leads});
        }catch{close(false);}
      });
      return preparation;
    }
    function cancelPull(){
      if(pull){
        try{pull.stop(context.currentTime);}catch{}
        pull=null;
      }
    }
    function play(type,e={}){
      let name=type;
      if(type==='relicPull')name='pull';
      if(type==='relicDrop'||type==='techResult'){cancelPull();return true;}
      if(type==='relicReady')name='powerReady';
      if(type==='technique')name='aim';
      if(weapons[e.hero]){
        if(type==='punch'||type==='smash'||type==='artHit'&&e.branch||type==='relicHit'&&e.last)play('accent',e);
        if(type==='relicHit'||type==='accent')name=type==='relicHit'&&e.last?'unionHit':weapons[e.hero];
      }
      if(['punch','smash','powerReady','closed','end','powerLate','wind'].includes(type))cancelPull();
      if(type==='wind')name='pull';
      if(type==='punch')name=e.charged?'smash':e.finisher?'finish':e.count===2?'cross':'jab';
      if(type==='flurry')name='flurry'+(e.count>=8?'Hot':'')+(e.side===1?'R':'');
      if(type==='parry'&&e.perfect)name='perfect';
      if(type==='windup'&&e.tech)name=({slice:'unsheathe',brace:'bell',snare:'coil',phantom:'wings',sun:'ignition'})[e.tech]||'windup';
      if(type==='signature')name=({phantom:'vanish',snare:'snap'})[e.tech];
      if(type==='signal'&&e.tech)name=({dodge:'sweepCue',clash:'clashCue',smash:'smashCue',sun:'sunCue'})[e.tech]||'signal';
      if(type==='artHit')name=storyHits[e.hero]||'smash';
      if(type==='shatter')name='break';
      if(type==='reflectHit'||type==='veil')name='perfect';
      if(type==='hurt'&&e.guarded)name='defended';
      if(type==='phase'||type==='win')name=type==='win'&&e.outcome==='win'?'ko':'break';
      if(type==='transform'&&e.tech)name=({slice:'awakenBlade',brace:'awakenBronze',snare:'awakenTide',phantom:'awakenWings',sun:'awakenFire'})[e.tech]||'transform';
      if(type==='link'||type==='shot')return true;
      if(!Object.hasOwn(levels,name))return false;
      if(!samples.has(name)){
        const sample=context.createBuffer(1,length(name,rate),rate);
        render(sample.getChannelData(0),rate,name,leads);
        samples.set(name,sample);
      }
      const player=context.createBufferSource();
      player.buffer=samples.get(name);
      const n=counts[name]||0;
      counts[name]=(n+1)%detune.length;
      player.playbackRate.value=name==='ko'||name==='pull'?1:detune[n]*(type==='relicHit'&&!e.last?1.12:type==='flurry'?(.95+Math.min(20,e.count||0)*.01):type==='art'?(1+.036*((e.hero||0)-2)):1);
      if(name==='pull')pull=player;
      // Mirror the extension of each arm. Warning tones stay in the center.
      const moving=type==='dodge'||(['accent','relicHit'].includes(type)&&!!e.side)||(['punch','smash','parry','flurry','clash','slam','hurt'].includes(type)||type==='windup'&&name!=='windup')&&e.side;
      const pan=moving&&context.createStereoPanner?context.createStereoPanner():null;
      if(pan){
        const hand=e.side===1?1:-1,pass=type==='dodge';
        pan.pan.setValueAtTime((pass?-.10:type==='flurry'?.31:.24)*hand,context.currentTime);
        pan.pan.linearRampToValueAtTime(pass?-.91*hand:hand*.058,context.currentTime+(pass?.165:.085));
        player.connect(pan);pan.connect(bus);
      }else player.connect(bus);
      // Only overlapping voices use a slot. Offline rendering can schedule
      // a whole session before its first ended callback arrives.
      const when=context.currentTime;
      for(const v of pool)if(v.end<when)pool.delete(v);
      if(pool.size>=14){const oldest=pool.values().next().value;oldest.player.stop(when);pool.delete(oldest);}
      const voice={player,end:when+player.buffer.duration/player.playbackRate.value};
      pool.add(voice);
      player.onended=()=>{if(player===pull)pull=null;pool.delete(voice);player.disconnect();pan?.disconnect();};
      player.start(when);
      return true;
    }
    return {play,prepare,cancelPull};
  }
  return {create};
})();
