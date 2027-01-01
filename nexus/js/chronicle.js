'use strict';
// One playable event in each personal episode, followed by its expedition.
// Chapter numbers are independent of the reader's scroll and completion flags.
const chronicle=(()=>{
  const tales=[
    {item:'열두 해 전의 초대장',skill:'속달 번개',gear:'첫 타 피해 +55',power:'서윤이 첫 타를 치면 같은 빈틈의 마지막 타격에 번개 피해 140 추가',
      scene:'사라진 집의 초인종',line:'“여기 사람 있음.” 반송매가 초대장에 도장을 찍기 전에, 건너편으로 신호를 두 번 보내자.',
      foe:'반송 도장',goal:'서윤으로 첫 타',need:2,how:'청록 원이 겹칠 때 막고 공격하세요. 서윤이 첫 번째로 때린 반격을 두 번 만들어요.',
      echo:'두 번째 신호가 돌아왔다. 서윤의 손바닥에 초대장의 푸른 잉크가 번졌다.',
      threat:'반송매가 사람들의 이름을 지우려 한다. 도하가 마지막 서명을 받을 때까지 봉투를 지켜라.',
      answer:'“누나, 저기 불 켜지는 거 보여?” 아파트 창문이 한 층씩 돌아왔다.'},
    {item:'엄마의 손도끼',skill:'여든세 번째 봄',gear:'적중 시 체력 3 회복',power:'리아가 2타를 맡으면 체력 7 회복. 넘치는 만큼 보호막으로 전환',
      scene:'거꾸로 떨어지는 잎',line:'집들이 종잇장처럼 접힌다. 리아와 함께 두 섬을 묶을 뿌리를 한 가닥씩 당겨 오자.',
      foe:'섬을 삼키는 뿌리',goal:'3타 연합기',need:2,how:'막기에 성공하면 공격을 세 번 누르세요. 세 영웅의 연합기를 두 번 완성하세요.',
      echo:'뿌리 끝에서 도끼 한 자루가 딸려 올라왔다. 손잡이에 익숙한 흠집이 있었다. 리아가 첫니로 낸 자국이었다.',
      threat:'뿌리왕이 마지막 매듭을 조인다. 엄마의 목소리가 다시 들리기 전에 뿌리를 끊어라.',
      answer:'싹 하나가 잘린 그루터기를 밀고 나왔다. 이번엔 리아의 목소리로 말을 걸었다.'},
    {item:'아버지의 흰 나이트',skill:'돌려받은 0.4초',gear:'적중 피해 +38',power:'라힘이 1·2타에 적중하면 이번 반격 시간 0.4초 연장',
      scene:'멈춘 금고의 바늘',line:'섭정이 빈 금병을 내밀었다. 금고가 두 번 숨을 멈추면 사람들에게서 떼어 낸 시간이 보인다.',
      foe:'금고 파수꾼',goal:'정지 후 패링',need:2,how:'황금 모래가 멎을 때 기다렸다가 주먹이 다시 움직이면 막으세요. 정지 공격을 두 번 막아요.',
      echo:'딸깍. 아버지의 마지막 수가 들렸다. 흰 나이트가 멈춘 자리에서 황금 모래가 샜다.',
      threat:'왕실의 자칼이 정오를 물고 달아난다. 해가 돌아오기 전에 열두 병의 시간을 풀어라.',
      answer:'금고 문턱에 쓰인 마지막 빚이 지워졌다. 라힘은 처음으로 시계를 보지 않고 점심을 먹었다.'},
    {item:'니샤의 은가면',skill:'세 번째 거울',gear:'완벽 반격 피해 +95',power:'이안이 완벽 패링 뒤 적중하면 거울에서 210 피해를 한 번 더 가함',
      scene:'문밖의 발소리',line:'현관 안쪽과 바깥에서 같은 목소리가 난다. 가면의 속임수를 두 번 걷어 내야 진짜 손이 보인다.',
      foe:'거울 속 대역',goal:'속임수 후 패링',need:2,how:'보라색 잔상에는 손을 떼고 기다리세요. 손이 바뀐 뒤 청록 원에서 두 번 막으세요.',
      echo:'니샤의 검은 실이 팽팽해졌다. 거울에 비친 은가면은 단 하나였다.',
      threat:'거울 배우가 서윤의 자리를 차지하려 한다. 세 번째 꿈의 배역을 빼앗아라.',
      answer:'객석에서 들리던 박수가 멎었다. 이안이 제 목소리로 처음 한 말은 “집에 가자”였다.'},
    {item:'고래 노래 원본 테이프',skill:'고래의 들숨',gear:'적중 시 보호막 +3',power:'마린이 연합기를 마치면 팀 보호막 +10, 가면에 85 추가 피해',
      scene:'잘려 나간 세 박자',line:'지워 버린 테이프에 침몰 직전의 신호가 남았다. 바닷속에서 들리는 세 번의 충격을 받아 내자.',
      foe:'해구의 메아리',goal:'파도 막기',need:3,how:'짧게 두 번, 마지막은 길게 옵니다. 막기를 매번 놓았다 다시 누르세요. 총 세 번 성공하면 돼요.',
      echo:'태오가 테이프를 뒤집었다. 잡음이라고 적힌 틈에서 아홉 사람의 숨소리가 들렸다.',
      threat:'새 여객선이 같은 항로로 들어온다. 잠수종을 깨고 고래가 쉴 틈을 만들어라.',
      answer:'침묵이 한 박자 길어졌다. 살구호의 뱃머리가 암초를 비껴갔다.'},
    {item:'로의 휴가 신청서',skill:'내일의 용광로',gear:'세 번째 타격 피해 +70',power:'레나가 금빛 강타에 성공하면 240 추가 피해, 팀 체력 5 회복',
      scene:'돌아오지 않은 한 사람',line:'병영 문틈에 로의 신청서가 끼었다. 종이가 타기 전에 달아오른 철문을 한 번에 밀어내라.',
      foe:'달궈진 철문',goal:'레나의 강타',need:1,how:'막은 뒤 공격 두 번. 세 번째 공격은 꾹 누르고 금빛이 되면 떼세요. 레나가 마지막을 맡아요.',
      echo:'접힌 휴가증이 펴졌다. 젖은 종이 위에 “동생이랑 낚시”라는 글자가 또렷했다.',
      threat:'재의 기사가 아이들이 건널 다리를 가로막았다. 어제의 쇳덩이를 내일의 난간으로 바꿔라.',
      answer:'첫 빗방울이 난간에서 식었다. 레나는 신청서 날짜 칸에 처음으로 내일을 적었다.'}
  ];
  const rank=(v,id)=>v.heroes[id].arc||0;
  const count=v=>v.heroes.filter(h=>h.arc===2).length;
  function next(v){
    const pending=v.heroes.findIndex(h=>h.arc===1);
    return pending>=0?pending:v.heroes.findIndex(h=>!h.arc);
  }
  const progress=v=>v.heroes.reduce((sum,h)=>sum+(h.arc||0),v.dawn?1:0);
  const crew=(id,team)=>{
    if(id===6)return team.slice();
    const others=team.filter(n=>n!==id).slice(0,2);
    others.splice([0,1,0,0,2,2][id],0,id);
    return others;
  };
  function config(id,part,team,difficulty,day){
    const c=duelModes.makeStage(id,crew(id,team),part?difficulty:0,day);
    if(part===0){
      c.kind='memory';c.hpScale=1;c.powerLesson=id===5;
      c.memory={id,count:0,need:tales[id].need};
      c.foe={...c.foe,name:tales[id].foe,tag:'기억 전투'};
    }
    return c;
  }
  // The practice team uses the actual saved build and the same strike code as a live match.
  function lesson(v,id,team){
    if(id===6?!v.dawn:v.heroes[id]?.arc!==2)return null;
    const order=crew(id,team);
    return {team:order,kind:'arcLesson',arcLesson:id,build:growthCore.pack(v,order),
      difficulty:0,hp:id===1||id===5?75:100,powerLesson:id===5};
  }
  // The first encounter is won by the action in the scene, never by raw DPS.
  function goal(s,hero=null,n=0,charged=false){
    const m=s.memory;
    const hit=hero!==null;
    if(s.kind==='request')return worldRequests.advance(s,hit,n,charged);
    const ok=[hero===0&&n===1,hit&&n===3,!hit&&s.attack.stall===0,
      !hit&&s.attack.switched,!hit,hero===5&&charged][m.id];
    return !!ok&&++m.count>=m.need;
  }
  function award(book,s){
    if(s.outcome!=='win'||s.practice||s.rival||!s.foe||!['story','memory'].includes(s.kind))return;
    const id=s.foe.id;
    let prize='';
    book.change(v=>{
      if(id===6){
        if(v.dawn||count(v)!==6)return false;
        if(s.storyReply!=null)v.finalReply=s.storyReply;
        v.dawn=true;prize='dawn';return;
      }
      const h=v.heroes[id];
      if(s.kind==='memory'){
        if(h.arc||s.memory?.count!==tales[id].need)return false;
        if(s.storyReply!=null)h.reply=s.storyReply;
        h.arc=1;prize='gear';
      }else{
        if(h.arc!==1||!(s.mods?.[id]?.arc&1))return false;
        h.arc=2;prize='skill';
      }
    });
    return prize;
  }
  function toggle(book,id){
    return book.change(v=>{
      const h=v.heroes[id];
      if(!h?.arc)return false;
      h.stowed=!h.stowed;
    });
  }
  function heal(s,n,convert=false){
    const gain=Math.min(n,100-s.hp);s.hp+=gain;
    if(convert)s.shield=Math.min(21,s.shield+n-gain);
  }
  function showSkill(s,id,name,text){
    (s.arcUsed??=new Set()).add(name);
    s.arcCue={id,name,text,special:true,until:s.time+1.05};
  }
  function strike(s,id,n,charged){
    const code=s.mods[id].arc,t=tales[id];
    let bonus=0,name='',text='';
    if(n===1)s.express=false;
    if(code&1){
      switch(id){
        case 0:if(n===1)bonus+=55;break;
        case 1:heal(s,3);break;
        case 2:bonus+=38;break;
        case 3:if(s.critical)bonus+=95;break;
        case 4:s.shield=Math.min(21,s.shield+3);break;
        case 5:if(n===3)bonus+=70;break;
      }
      if(bonus||id===1||id===4){name=t.item;text='전용 장비';}
    }
    if(code&2){
      if(id===0&&n===1)s.express=true;
      if(id===1&&n===2){heal(s,7,true);text='생명력 +7';name=t.skill;}
      if(id===2&&n<3){s.left+=.4;s.span+=.4;text='시간 +0.4초';name=t.skill;}
      if(id===3&&s.critical){bonus+=210;text='반사 +210';name=t.skill;}
      if(id===4&&n===3){s.shield=Math.min(21,s.shield+10);bonus+=85;text='보호막 +10';name=t.skill;}
      if(id===5&&charged){bonus+=240;heal(s,5);text='강타 +240';name=t.skill;}
    }
    // A single finishing punch can trigger the third hero, Seoyun and the relay.
    // Keep all of them in the report, even when the newest cue takes the screen.
    if(name&&text!=='전용 장비')showSkill(s,id,name,text);
    else if(name&&(!s.arcCue?.special||s.arcCue.until<=s.time)){
      s.arcCue={id,name,text,special:false,until:s.time+.67};
    }
    if(n===3&&s.express){
      bonus+=140;s.express=false;showSkill(s,0,tales[0].skill,'추격 +140');
    }
    if(n===3&&s.mods.dawn&&!s.firstTrain){
      bonus+=210;s.firstTrain=true;showSkill(s,6,'첫차 출발','합동 공격 +210');
    }
    return bonus;
  }
  return {tales,rank,count,progress,next,config,lesson,goal,award,toggle,strike};
})();
