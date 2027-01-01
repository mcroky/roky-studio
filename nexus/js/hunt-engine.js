'use strict';
// Five rifts. Each beat has an authored tell in seconds. A sequence is dealt
// and committed before the first tell, never in response to a live button.
const huntCore=(()=>{
  const moves={P:'parry',D:'dodge',C:'clash',S:'slice',B:'brace',T:'snare',F:'phantom',R:'sun'};
  const labels={P:'막기',D:'회피',C:'끊기',S:'검 막기',B:'버티기',T:'연타',F:'손 떼기',R:'반사'};
  const colors={slice:'#55ffe6',brace:'#80c6ff',snare:'#4ff09f',phantom:'#ff91ce',sun:'#ffbd41'};
  const bosses=[
    {key:'byak',name:'쌍검 백야',short:'백야',world:'네오 서울',stage:0,color:'#72dfff',rage:'#40acff',
      tag:'연속 패링',form:'설풍 난무',signature:'slice',hp:.92,
      intro:'도하가 탄 막차를 쫓던 서윤 앞에 흰 범이 내려섰다. “지붕 위로 가려면 내 검 두 자루를 모두 넘겨 봐.”',
      outro:'백야가 쌍검을 포개 다리를 놓았다. 열차 지붕에 남은 작은 발자국은 분명 도하의 것이었다.',
      tip:'청록색 원이 겹칠 때마다 막기를 한 번씩 누르세요. 두 번째 검은 빠르게 오고, 금빛 검은 한 박자 늦게 와요.',
      twist:'빠른 두 칼 사이에 회피가 섞여요. 금빛 칼은 늦게 떨어져요.',
      patterns:[
        ['쌍월참','SS',1.88,.98],['빙판 가르기','DS',1.72,.94],['늦은 발도','SC',1.56,1.51],['엇갈린 칼끝','SD',1.46,1.27],
        ['설풍 삼연참','SSS',1.59,.77,1.39],['월하 돌진','DSS',1.31,.87,.69],['빙결 낙하','SDS',1.27,1.12,1.53],['백호의 발톱','SSDC',1.41,.71,1.14,1.13]
      ]},
    {key:'bron',name:'종지기 브론',short:'브론',world:'헬리온',stage:2,color:'#ffc665',rage:'#ff922c',
      tag:'충격 버티기',form:'자정의 종',signature:'brace',hp:.96,
      intro:'헬리온의 두 번째 정오가 다가온다. 브론이 대종을 한 번 더 울리면 라힘이 되찾은 일 초가 사라진다.',
      outro:'라힘이 종 안에 귀를 댔다. 우는 아이를 어르던 브론의 서툰 자장가가 작게 울렸다.',
      tip:'파란 방패가 뜨면 막기를 0.5초 이상 꾹 누르고 충돌할 때까지 버티세요. 다음이 청록색이면 손을 뗐다가 다시 막으세요.',
      twist:'종을 버틴 직후에 손을 떼야 다음 회피와 패링을 할 수 있어요.',
      patterns:[
        ['대종 낙하','B',2.17],['진자 휘두르기','DP',1.71,1.23],['쇳소리','BC',1.73,1.34],['뿔 밀치기','PB',1.48,1.61],
        ['깨진 종의 반동','BPD',1.71,1.15,1.23],['쌍종','BB',1.54,1.24],['추의 역류','DBP',1.42,1.45,1.05],['낙일','BDC',1.58,1.12,1.21]
      ]},
    {key:'mora',name:'해구의 모라',short:'모라',world:'펠라고스',stage:4,color:'#61f3ba',rage:'#10d5bc',
      tag:'포박 탈출',form:'심해 해일',signature:'snare',hp:1.06,
      intro:'살구호의 닻을 거대한 촉수가 붙잡았다. 마린의 수신기에 열 번째 선원의 구조 신호가 들어온다.',
      outro:'촉수가 펼쳐지며 구명정 한 척이 떠올랐다. 모라는 침몰한 배 위에서 마지막 선원을 지키고 있었다.',
      tip:'초록 촉수가 감기면 즉시 공격을 여러 번 눌러 끊으세요. 이름 아래 숫자만큼 누르면 풀려요. 한 번 길게 누르면 한 타만 들어가요.',
      twist:'촉수가 최대 다섯 겹까지 늘어나고 탈출 직후 옆에서 덮쳐요.',
      patterns:[
        ['휘감기','T',2.25],['너울','PD',1.62,1.27],['산호 올가미','TP',1.74,1.21],['역조','DT',1.62,1.87],
        ['심연 포박','TD',2.12,1.27],['이중 매듭','TPT',1.72,1.09,1.62],['검은 파도','DTC',1.52,1.88,1.14],['해구 소용돌이','PTD',1.36,1.91,1.19]
      ]},
    {key:'mira',name:'나방 여왕 미라',short:'미라',world:'루나리스',stage:3,color:'#ff9cdb',rage:'#ec5bd5',
      tag:'환영 간파',form:'겹친 꿈',signature:'phantom',hp:.94,
      intro:'루나리스의 극장에 아버지가 둘이다. 여왕 미라가 속삭인다. “먼저 손을 뻗는 쪽이 네 꿈을 갖게 돼.”',
      outro:'이안은 두 손을 주머니에 넣고 기다렸다. 객석 끝에서 진짜 아버지가 일어나 천천히 박수를 쳤다.',
      tip:'분홍색 ×가 보이면 손을 떼고 진짜 공격에만 대응하세요. 흘린 환영 하나당 첫 반격에 피해 210을 더해요.',
      twist:'환영이 두 번 이어지기도 해요. 물음표가 바뀔 때까지 기다리세요.',
      patterns:[
        ['빈 객석','FP',1.65,1.6],['장막 뒤에서','FD',1.32,1.46],['잠든 송곳니','FC',1.24,1.43],['눈속임','PFP',1.44,1.08,1.19],
        ['두 겹의 꿈','FFD',1.23,.96,1.29],['가면극','PFC',1.35,1.16,1.15],['나비의 역습','DFP',1.48,1.09,1.21],['마지막 박수','FPFC',1.29,1.18,1.11,1.17]
      ]},
    {key:'karon',name:'불사조 카론',short:'카론',world:'이그니스',stage:5,color:'#ff9671',rage:'#ff5239',
      tag:'태양탄 반사',form:'적색 쌍성',signature:'sun',hp:1.07,
      intro:'레나가 건넌 다리 위로 작은 태양이 떠오른다. 오늘도 카론이 새벽을 불태우면 같은 전쟁이 다시 시작된다.',
      outro:'되돌아간 불씨가 동쪽 하늘에 걸렸다. 레나는 처음 보는 날짜가 찍힌 낚시 허가증을 받아 들었다.',
      tip:'주황 태양탄이 뜨면 바로 공격을 꾹 누르세요. 0.3초 이상 모은 뒤 금빛 원이 겹칠 때 손을 떼서 돌려보내세요.',
      twist:'두 번째 태양탄은 더 빠르게 날아와요. 반사한 뒤 다시 모으세요.',
      patterns:[
        ['태양탄','R',2.22],['날개 돌진','DC',1.66,1.36],['잔불','RP',1.83,1.13],['일식','DR',1.59,1.86],
        ['쌍성 폭발','RR',1.92,1.48],['불새 강하','RDP',1.81,1.21,1.15],['홍염','PRC',1.39,1.66,1.17],['초신성','DRD',1.46,1.58,1.21]
      ]}
  ].map((b,id)=>({...b,id,art:'hunt-'+b.key,weapon:'hunt-'+b.key+'-weapon'}));
  const valid=id=>Number.isInteger(id)&&!!bosses[id];
  const today=day=>((day%bosses.length)+bosses.length)%bosses.length;
  const config=(hunt,opener=0)=>({kind:'hunt',hunt,opener});
  // Each alternative opens both phases with another pair of named moves.
  // Prefer the pair with most missing clears, then rotate in list order.
  function nextOpener(current,mastered){
    let best=-1,choice;
    for(let i=1;i<4;i++){
      const n=(current+i)%4;
      const missing=Number(!(mastered&(1<<n)))+Number(!(mastered&(16<<n)));
      if(missing>best){choice=n;best=missing;}
    }
    return choice;
  }
  const training=(hunt,index=0)=>({...config(hunt),drill:true,study:index});
  const braceTime=.5,sunTime=.3;
  const hold=s=>s.held&&s.attack.heldAt!=null?(s.frame-s.attack.heldAt)/parryCore.hz:0;
  const isSpecial=a=>!!colors[a?.tech];
  function create({change,random,open,judge,drillNext,send,defend,damage,notice}){
    function init(s,options){
      if(!valid(options.hunt))throw Error('Unknown hunt');
      const b=s.hunt=bosses[options.hunt];
      s.opener=options.opener??0;
      if(!Number.isInteger(s.opener)||s.opener<0||s.opener>3)throw Error('Unknown opener');
      s.level.hp=s.boss=Math.round(s.level.hp*b.hp);
      s.seed=(s.seed^Math.imul(b.id+1,0x9e3779b9))>>>0;
      s.eclipse.deck=[];
      s.stats.signatures=0;
      if(s.drill){
        const i=options.study??0;
        if(!s.pattern)s.pattern=build(s,i);
        s.phase=s.pattern.phase;
        s.drillTotal=s.pattern.num*3;
      }
    }
    // The standard match introduces the signature first. A different
    // opening is fixed before play, so a challenge never reads local medals.
    function pick(s){
      const x=s.eclipse,p=s.phase===1?0:4;
      if(!s.turn||s.phase===2&&x.second++===0){
        const start=p+s.opener;
        x.deck=[p,p+1,p+2,p+3].filter(i=>i!==start);
        return start;
      }
      if(!x.deck.length)x.deck=[p,p+1,p+2,p+3];
      let i=Math.floor(random(s)*x.deck.length);
      if(x.deck[i]===x.series.index)i=(i+1)%x.deck.length;
      return x.deck.splice(i,1)[0];
    }
    function build(s,index){
      const [name,code,...beats]=s.hunt.patterns[index];
      const phase=index>=4?2:1;
      let side=!s.turn?-1:random(s)<.75?-s.lastSide:s.lastSide;
      const steps=beats.map((beat,i)=>{
        const tech=moves[code[i]],first=!s.turn&&!i,heavy=['brace','sun','dodge'].includes(tech);
        if(i)side*=-1;
        let duration=beat/s.level.speed;
        let window=s.level.window+(s.team.includes(2)?.07:0);
        if(tech==='dodge')window+=.15;
        if(tech==='clash'||tech==='sun')window+=.115;
        if(tech==='slice')window+=.045;
        if(index===0&&s.difficulty===0)window+=.15;
        if(s.eclipse.slow>0){duration+=.33;window+=.25;s.eclipse.slow--;}
        const attack={code,tech,side,kind:heavy?'heavy':beats.length>1?'double':'jab',
          name,index,step:i+1,num:beats.length,duration,window:Math.min(duration-.19,window),first};
        if(tech==='snare')attack.need=index===4?5:phase===2&&index!==5?4:3;
        if(tech==='slice'&&i&&beat>1.3)attack.delay=true;
        return attack;
      });
      return {index,code,name,phase,steps,num:code.length};
    }
    function next(s,follow){
      const x=s.eclipse,step=follow?s.attack.step:0;
      if(!follow){
        x.dream=0;
        x.series=s.pattern||build(s,pick(s));s.turn++;
        s.patterns.push(x.series);
      }
      const a=s.attack={...x.series.steps[step]};
      s.lastSide=a.side;s.hitCue=false;
      if(a.tech==='brace'&&s.held)a.heldAt=s.frame;
      if(a.tech==='snare')a.taps=0;
      x.until=0;
      change(s,'swing',a.duration);
      send(s,'windup',a);
    }
    function complete(s,perfect,margin){
      const a=s.attack,type=a.tech,more=a.step<a.num;
      judge(s,perfect?'perfect':'parry',margin,type);
      if(perfect)s.stats.perfect++;
      s.stats.bestStreak=Math.max(s.stats.bestStreak,++s.streak);
      s.stats.signatures++;
      s.strikeLock=s.guardTimer=0;
      send(s,'signature',{tech:type,side:a.side,perfect,more});
      if(type==='brace')send(s,'parry',{side:a.side,more,perfect,margin,tech:type});
      if(type==='sun')damage(s,s.drill?0:perfect?720:480,'clash',{side:a.side,more,perfect,cut:0,tech:type});
      if(s.outcome)return;
      if(s.drill){drillNext(s,more);return;}
      if(type==='phantom')s.eclipse.dream+=210;
      defend(s,type,perfect);
      if(s.outcome)return;
      if(more)change(s,'rebound',type==='phantom'?.14:.28);
      else{s.critical=perfect;open(s);}
    }
    function act(s,input){
      if(s.flow!=='swing')return null;
      const a=s.attack,type=a.tech;
      if(type==='phantom'){
        if(!a.failed){
          a.failed='lure';s.stats.attempts++;
          send(s,'lure',{side:a.side});
        }
        return false;
      }
      if(type==='brace'){
        if(input!=='guard'){notice(s,'방패를 올리세요');return false;}
        s.stats.attempts++;s.held=true;a.heldAt=s.frame;a.braced=false;
        send(s,'raise',{early:false});return true;
      }
      if(type==='snare'){
        if(input!=='attack'){notice(s,'공격을 연타하세요');return false;}
        if(s.strikeLock>0)return false;
        if(!a.taps)s.stats.attempts++;
        const side=++a.taps%2?-1:1;
        s.strikeLock=.105;
        damage(s,s.drill?0:85,'flurry',{count:a.taps,side,tech:type});
        if(!s.outcome&&a.taps>=a.need)complete(s,s.left>=a.duration*.32,s.left);
        return true;
      }
      if(type==='sun'){
        if(input!=='attack'){notice(s,'공격을 꾹 누르세요');return false;}
        if(s.wind||a.failed)return false;
        s.stats.attempts++;
        s.wind={solar:true,began:s.frame,age:0};
        send(s,'wind',{solar:true});return true;
      }
      if(input==='dodge'&&type!=='dodge'){notice(s,type==='clash'?'보라는 먼저 치세요':'청록은 막으세요');return false;}
      return null;
    }
    function release(s,cancel){
      const {age}=s.wind;s.wind=null;
      if(cancel||s.outcome||s.flow!=='swing')return false;
      if(age<sunTime||s.left>s.attack.window){
        notice(s,age<sunTime?'더 길게 모으세요':'금빛에 떼세요');
        send(s,'powerLate');
        if(s.left<=sunTime)s.attack.failed='short';
        return false;
      }
      complete(s,s.left<=s.perfectWindow,s.left);
      return true;
    }
    function tick(s){
      const a=s.attack;
      if(a.tech==='brace'&&s.held&&!a.braced&&hold(s)>=braceTime){
        a.braced=true;send(s,'braced',{side:a.side});
      }
    }
    function expire(s){
      const a=s.attack;
      switch(a.tech){
        case 'brace':{
          const held=hold(s);
          if(held>=braceTime){complete(s,held>=.82,held);return true;}
          a.failed=s.held?'short':'dropped';break;
        }
        case 'phantom':
          if(!a.failed&&!s.held){complete(s,false,0);return true;}
          a.failed='lure';break;
        case 'snare':a.failed='bound';break;
        case 'sun':
          a.failed=a.failed||(s.wind?'lateRelease':'unarmed');s.wind=null;break;
      }
      return false;
    }
    return {init,next,act,release,tick,expire};
  }
  return {bosses,moves,labels,colors,valid,today,config,training,nextOpener,hold,isSpecial,braceTime,sunTime,create};
})();
