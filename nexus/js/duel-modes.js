'use strict';
const duelModes=(()=>{
  const {heroes}=parryCore;
  const {int,list}=duelStore;
  const foes=[
    {name:'반송매',world:'네오 서울',style:'falcon',tag:'속사',ratio:.68,
      title:'보낸 사람에게',
      intro:'도하에게 보낸 생일 카드가 12년 만에 돌아왔다. 반송 도장 밑에 적힌 주소는 한서윤이 아직 가 본 적 없는 내일의 집이다.',
      outro:'반송매가 쥔 봉투엔 기차표 한 조각이 들었다. 도하가 그린 화살표가 발신인 칸을 가리킨다. “누나, 이번엔 내가 마중 갈게.”',
      tip:'짧은 잽이 빠르게 들어와요. 두 번 칠 때는 양쪽을 모두 막아야 반격할 수 있어요.',
      goals:['3연속 패링','30초 안에 승리'],check:s=>[s.stats.bestStreak>=3,s.time<=30]},
    {name:'뿌리왕',world:'아르카디아',style:'roots',tag:'재생',ratio:.74,
      title:'나이테 한 칸',
      intro:'엄마 목소리가 나는 나무에 기차표가 끼었다. 리아가 손을 뻗을 때마다 뿌리왕이 하루치 나이테를 덧씌운다.',
      outro:'리아는 표를 꺼내고 빈자리에 생일 초를 꽂았다. “소원 빌어, 엄마.” 숲 전체가 한숨에 불을 껐다.',
      tip:'공격을 맞거나 반격을 세 번 다 못 하면 뿌리왕의 체력이 230 회복돼요. 짧게 세 번 때려 보세요.',
      goals:['연합기 3회','체력 90 이상 남기기'],check:s=>[s.stats.links>=3,s.hp>=90]},
    {name:'정오의 자칼',world:'헬리온',style:'hourglass',tag:'시간 정지',ratio:.72,
      title:'밀린 일 초',
      intro:'왕실 금고 앞에 라힘 명의의 세금 고지서가 놓였다. 빚은 단 1초. 그 1초를 갚으면 어느 아이의 첫 울음이 사라진다.',
      outro:'“잔돈은 내가 갖지.” 라힘이 모래시계를 뒤집었다. 쩌렁쩌렁한 울음소리와 함께 주머니에 기차표 모서리가 돋았다.',
      tip:'금빛 모래가 뜨면 주먹이 잠시 멈춰요. 다시 움직인 뒤 두 원이 겹칠 때 막으세요.',
      goals:['완벽 패링 2회','성급한 방어 없이 승리'],check:s=>[s.stats.perfect>=2,!s.stats.blocked]},
    {name:'거울 배우',world:'루나리스',style:'mirror',tag:'속임수',ratio:.73,
      title:'커튼콜',
      intro:'꿈속 극장에서 아버지가 수박을 썬다. 이안은 두 번째 줄에서 그 풍경을 구경하는 또 한 명의 자신과 눈이 마주쳤다.',
      outro:'조명이 꺼지자 거울 뒤의 이안이 수박 한 쪽을 내밀었다. 씨앗인 줄 알았던 검은 점들은 기차표의 검표 자국이었다.',
      tip:'손을 바꾸며 빈 주먹을 보여 줘요. 보랏빛 잔상을 그냥 보내고 민트색 원에 맞춰 막으세요.',
      goals:['헛주먹 없이 승리','완벽 패링 3회'],check:s=>[!s.stats.missed,s.stats.perfect>=3]},
    {name:'심해 잠수종',world:'펠라고스',style:'tide',tag:'삼연타',ratio:.67,
      title:'열 번째 숟가락',
      intro:'살구호가 사라진 해구에서 식탁을 두드리는 소리가 난다. 두 번 짧게, 한 번 길게. 마린이 밥을 먹자고 부르던 신호다.',
      outro:'잠수종에서 툭 떨어진 숟가락을 마린이 제자리에 놓았다. 젖은 기차표 뒷면에 아직 따뜻한 밥알이 붙어 있었다.',
      tip:'두 번 빠르게, 마지막은 길게 뻗어요. 3타 표시가 있으면 세 번째까지 막고 반격하세요.',
      goals:['5연속 패링','보호막 10 이상 남기기'],check:s=>[s.stats.bestStreak>=5,s.shield>=10]},
    {name:'재의 기사',world:'이그니스',style:'forge',tag:'열갑옷',ratio:.72,
      title:'휴가 첫날',
      intro:'오백열네 번째 아침, 레나의 낚싯줄 끝에 투구가 걸렸다. 그 속에 아직 끝나지 않은 어제의 전투가 타고 있다.',
      outro:'갑옷을 식힌 물에 찌가 다시 떴다. “보고 있어? 나 진짜 쉬러 왔다.” 레나는 전우 몫의 휴가증 옆에 기차표를 끼웠다.',
      tip:'일반 피해는 35% 줄어요. 완벽 패링 뒤에 때리거나 세 번째 공격을 눌렀다 금색에서 놓으면 갑옷을 뚫어요.',
      goals:['강타 2회','40초 안에 승리'],check:s=>[s.stats.charged>=2,s.time<=40]},
    {name:'검표관 베른',world:'0번 승강장',style:'terminal',tag:'6인 교대',ratio:1.18,
      title:'종점에서 만나요',
      intro:'여섯 조각을 이으니 한 아이의 이름이 나타났다. 솔. 검표관이 표를 찢으려 하자 여섯 세계의 손이 동시에 올라왔다.',
      outro:'“아빠, 그 표는 왕복이야.” 솔이 베른의 손을 잡았다. 여섯 세계로 돌아가는 길이 열렸다. 서윤은 새 카드에 일곱 번째 주소를 썼다. 수취인, 검표관 가족.',
      tip:'베른이 정지와 속임수, 삼연타를 섞어 써요. 체력이 절반이 되면 대기 중인 세 영웅이 자동으로 이어받아요.',
      goals:['연합기 5회','피해 판정 없이 승리'],check:s=>[s.stats.links>=5,!s.stats.hits&&!s.stats.blocked]}
  ].map((f,id)=>({...f,id,art:id===6?'parry-vern-1':'watch-'+id,color:heroes[id]?.color||'#ffb87e'}));
  function makeStage(id,team,difficulty,day){
    const foe=foes[id],trio=team.slice();
    if(id<6&&!team.includes(id))trio[1]=id;
    const reserve=id===6?heroes.map(h=>h.id).filter(n=>!team.includes(n)):null;
    return {kind:'story',team:trio,difficulty,day,foe,hpScale:foe.ratio,reserve};
  }
  const count=mask=>(mask&1)+((mask>>1)&1)+((mask>>2)&1);
  const fresh=()=>({version:1,stages:foes.map(()=>({mask:0,best:[0,0,0]}))});
  function valid(v){
    return list(v.stages,foes.length,s=>s&&int(s.mask,0,7)&&(!s.mask||(s.mask&1))&&
      list(s.best,3,n=>int(n,0,parryCore.roundTime*parryCore.hz))&&!!s.mask===s.best.some(Boolean))&&
      (!v.stages[6].mask||unlocked(v,6));
  }
  const unlocked=(v,id)=>int(id,0,6)&&(id<6||v.stages.slice(0,6).every(s=>s.mask));
  const stars=v=>v.stages.reduce((a,s)=>a+count(s.mask),0);
  function earned(s){
    if(s.outcome!=='win')return 0;
    const [a,b]=s.foe.check(s);
    return 1+(a?2:0)+(b?4:0);
  }
  function record(book,s){
    const mask=earned(s);
    if(!mask)return;
    book.change(v=>{
      if(!unlocked(v,s.foe.id))return false;
      const node=v.stages[s.foe.id];
      node.mask|=mask;
      node.best[s.difficulty]=Math.min(s.frame,node.best[s.difficulty]||Infinity);
    });
  }
  const open=storage=>duelStore.open('nexus.worlds.v1',fresh,valid,storage);
  return {foes,makeStage,count,stars,unlocked,earned,record,open};
})();
