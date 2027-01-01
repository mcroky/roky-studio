'use strict';
// Only battle boundaries are checkpoints. The route, offers and start state
// of a round remain identical when the player resumes or watches that fight.
const duelRush=(()=>{
  const R=parryCore,M=duelModes,{int,list}=duelStore;
  const broadcasts=[
    ['서윤의 배달 일지','마지막 집 문 앞에서 초인종을 눌렀다. 안에서 똑같은 소리가 났다. 도하도 반대편의 초인종을 누르고 있었다.'],
    ['리아의 아침 인사','역무실 벽을 뚫고 난 새싹이 첫 열차 시각을 외친다. “늦겠다. 밥은 먹었니?” 꼭 엄마처럼.'],
    ['라힘의 분실물','일 초를 훔친 건 나야. 돌려주려고 했지. 그런데 그 일 초 동안 울던 아이가 웃더라고.'],
    ['이안의 상영표','여섯 명이 같은 꿈을 꾸면 표를 몇 장 사야 하지? 매표소 직원이 웃으며 팝콘만 여섯 개 건넸다.'],
    ['마린의 수중 전화','수화기를 귀에 대자 고래 한 마리가 아주 작은 소리로 흥얼거렸다. 통화료는 조개껍데기 한 개.'],
    ['레나의 휴가 신청서','휴가 사유 칸에 아무것도 안 썼다. 전우들이 돌아가며 한 글자씩 채웠다. 잘. 쉬. 고. 와.'],
    ['솔의 안내 방송','잠시 후 이 열차는 여러분이 기다리던 곳에 도착합니다. 아빠, 이제 마이크 꺼도 돼? 아빠?']
  ];
  const rewards=[
    ['열차 도시락','체력 36 즉시 회복. 넘친 만큼 보호막을 얻어요.','box','#83f1bd'],
    ['잠수종 외피','매 전투를 보호막 21로 시작해요.','guard','#89d1ff'],
    ['나이테 반지','패링할 때마다 체력 4를 회복해요.','leaf','#79e591'],
    ['시간의 모래','패링 구간이 0.08초, 완벽 구간이 0.06초 늘어요.','time','#ffd178'],
    ['정거장 열쇠','반격할 시간이 0.65초 늘고 연합기마다 체력 5를 회복해요.','ticket','#a5caff'],
    ['거울 조각','완벽 패링 뒤 피해 보너스가 23%에서 68%로 올라요.','moon','#c2a5ff'],
    ['용광로 심장','강타 배율이 1.7배에서 2.5배로 올라요.','fire','#ff9766'],
    ['잔향 코일','매 반격의 첫 주먹에 피해 165를 더해요.','bolt','#89e8ff'],
    ['유리 주먹','주는 피해와 받는 피해가 모두 30% 늘어요.','gem','#ff9fb6']
  ].map(([name,tip,glyph,color],id)=>({id,name,tip,glyph,color}));
  const route=day=>{
    // All six get a turn as the lead. Vary the second slot independently.
    const lead=((day*5+3)%6+6)%6;
    const gap=1+((Math.imul(day,0x5a72cb65)>>>12)%5);
    return [lead,(lead+gap)%6,6];
  };
  function offers(day,round){
    // One survival tool, one timing tool and one damage tool. A choice from
    // the first stop is never repeated at the second one.
    return [0,3,6].map((base,i)=>{
      const seed=Math.imul(day+391+i*29181,0x6d2b79f5+i*24)>>>0;
      return base+((seed>>>9)%3+(round===2?1+(seed>>>19&1):0))%3;
    });
  }
  const total=r=>r.scores.reduce((a,b)=>a+b,0);
  const start=(day,team,difficulty,serial)=>({day,team:team.slice(),difficulty,serial,round:0,
    hp:100,shield:0,perks:[],scores:[],wait:false});
  const fresh=()=>({version:1,serial:0,active:null,day:0,daily:[0,0,0],best:[0,0,0],wins:0,lastWin:0,streak:0,tapes:0});
  const validDay=day=>int(day,0,1e6);
  function validRun(r){
    if(!r||!validDay(r.day)||!R.valid(r.team)||!int(r.difficulty,0,2)||!int(r.serial,1,1e9)||
      !int(r.round,0,2)||!int(r.hp,1,100)||!int(r.shield,0,21)||typeof r.wait!=='boolean')return false;
    return list(r.perks,r.round-Number(r.wait),(id,i)=>offers(r.day,i+1).includes(id))&&
      list(r.scores,r.round,n=>int(n,1,1e6));
  }
  const validScores=v=>list(v,3,n=>int(n,0,3e6));
  const valid=v=>validDay(v.day)&&validDay(v.lastWin)&&validScores(v.daily)&&validScores(v.best)&&
    int(v.wins,0,1e9)&&int(v.streak,0,v.wins)&&int(v.serial,0,1e9)&&int(v.tapes,0,127)&&
    (v.active===null||validRun(v.active)&&v.active.serial===v.serial);
  const open=storage=>duelStore.open('nexus.rush.v1',fresh,valid,storage);
  function prepare(book,day,team,d){
    return book.change(v=>{
      if(v.active||!validDay(day)||!R.valid(team)||!int(d,0,2))return false;
      v.active=start(day,team,d,++v.serial);
    });
  }
  function abandon(book,serial){
    return book.change(v=>{
      if(v.active?.serial!==serial)return false;
      v.active=null;
    });
  }
  function select(book,serial,round,id){
    return book.change(v=>{
      const r=v.active;
      if(!r?.wait||r.round!==round||r.serial!==serial||!offers(r.day,r.round).includes(id))return false;
      r.wait=false;r.perks.push(id);
      if(id===0){
        const restored=Math.min(100-r.hp,36);
        r.hp+=restored;r.shield=Math.min(21,r.shield+36-restored);
      }
    });
  }
  function config(r){
    if(!validRun(r)||r.wait)throw Error('Round is not ready');
    const {team,difficulty,day,perks,round,hp,shield,serial}=r;
    const f=M.foes[route(day)[round]];
    const foe=f.id<6?f:{...f,tag:'종점',tip:'정지, 속임수, 삼연타가 차례로 나와요. 지금 팀으로 끝까지 버티세요.'};
    return {kind:'rush',team:team.slice(),day,difficulty,foe,hpScale:[.72,.86,1.1][round],
      perks:perks.slice(),hp,shield:perks.includes(1)?21:shield,round,serial};
  }
  function settle(book,s){
    let result=null;
    book.change(v=>{
      const r=v.active;
      if(!r||r.serial!==s.serial||r.round!==s.round||r.wait||s.kind!=='rush'||!s.outcome)return false;
      const won=s.outcome==='win',finished=won&&s.round===2;
      const points=R.rating(s).points,d=r.difficulty;
      result={won,finished,points,score:total(r)+points,record:false};
      if(!won){v.active=null;return;}
      if(!finished){
        r.scores.push(points);r.hp=s.hp;r.shield=s.shield;
        r.round++;r.wait=true;
        return;
      }
      if(v.day!==s.day){v.day=s.day;v.daily=[0,0,0];}
      v.daily[d]=Math.max(v.daily[d],result.score);
      result.record=result.score>v.best[d];
      v.best[d]=Math.max(v.best[d],result.score);
      v.wins++;
      v.tapes|=1<<(s.day%7);
      if(v.lastWin!==s.day||!v.streak){
        v.streak=v.lastWin===s.day-1?v.streak+1:1;
        v.lastWin=s.day;
      }
      v.active=null;
    });
    return result;
  }
  return {route,rewards,offers,open,prepare,abandon,select,config,settle,validRun,total,broadcasts};
})();
