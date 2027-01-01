'use strict';
// Each hero follows a two-part story. Choices are two playable routes, not
// alternate descriptions of the same fight. The log remembers both results.
const worldRequests=(()=>{
  const episodes=[
    [
      ['주소 없는 우편물','강도하','누나, 반송함 속에 손을 넣어 봐. 바닥이 없어. 봉투 안에서 누가 계속 벽을 두드려.',
        ['봉투에 두 번 답하기','first','첫 신호에 종이가 따뜻해졌다','똑, 똑. 맞은편에서 아빠 필체로 주소가 올라왔어. 서울이 아니야. 뿌리 도서관, 맨 위 서가래.'],
        ['반송 도장 막아 내기','guard','지워졌던 주소가 돌아온다','마지막 도장이 멎자 우표에서 싹이 났어. 잎맥을 지도처럼 펼치니 아르카디아라는 글자가 보여.']],
      ['봉투 안의 정류장','강도하','그 봉투 안쪽에 정류장이 생겼어. 버스가 올 때마다 이름 하나가 종이에서 떨어져.',
        ['이름을 다시 붙이기','hits','잉크가 종이로 스며든다','승객 이름을 다 붙였더니 맨 아래에 내 이름이 있어. 누나, 나 오늘은 늦어도 집에 갈 수 있겠다.'],
        ['막차 출발을 알리기','link','정류장에 불이 들어온다','두 번째 종이 울리자 빈 버스가 떠났어. 뒷유리에 누가 손가락으로 썼어. 첫차는 기다려 준대.']]
    ],[
      ['뿌리 밑의 우체국','바오','리아, 저 잎사귀에 찍힌 게 서울 소인이야. 편지를 문 뿌리들이 절벽 아래로 풀리고 있어.',
        ['뿌리를 세 가닥씩 잇기','link','건너편 섬이 가까워진다','매듭 사이로 편지 한 장이 빠졌어. 모래가 쏟아지는데, 땅에 닿기 전에 정오의 종이 울리더구나.'],
        ['떨어지는 씨앗 받기','guard','씨앗이 숨을 쉬기 시작한다','씨앗을 귀에 댔더니 네 어머니가 웃었어. 그 뒤에 누가 묻더라. 헬리온까지 몇 초나 남았냐고.']],
      ['여든세 번째 둥지','바오','숲이 아이 하나의 첫 숨을 잊었어. 어제까지만 해도 저 가지에 새 둥지가 있었는데.',
        ['나무 심장 깨우기','first','나이테에서 맥박이 뛴다','첫 숨을 돌려주자 나무가 기침을 했어. 그때 둥지에서 작년 봄이 통째로 쏟아졌단다.'],
        ['새 길 두드려 내기','hits','가지에 작은 발자국이 생긴다','나뭇길을 따라 아이가 걸어 나왔단다. 우릴 보자마자 묻더구나. 내일도 여기서 놀아도 되냐고.']]
    ],[
      ['정오에 맡긴 소리','사피라','라힘, 금고 안에서 숲 소리가 나. 전당포 주인이 종을 칠 때마다 아이들의 점심시간이 짧아져.',
        ['멈춘 초침 되돌리기','stop','식당의 문이 조금 열린다','국자가 수프에 닿았어. 사람들한테 돌려주고 남은 1초에서 누군가 유리문을 두드리는 소리가 나.'],
        ['금고 빗장 부수기','hits','시간이 병 밖으로 샌다','다섯 번째 빗장 뒤엔 작은 거울이 있었어. 내가 입을 다물었는데 거울 속 나는 이안을 부르고 있더군.']],
      ['시계공의 빈 의자','사피라','체스판 건너편 의자가 방금 움직였어. 아무도 없는데 흰 나이트가 네 다음 수를 기다려.',
        ['첫 수를 두 번 바꾸기','first','빈 의자가 바닥을 긁는다','네 아버지가 자주 쓰던 함정이야. 이번엔 네가 이겼네. 빈 의자에서 누군가 박수를 쳤어.'],
        ['모래시계 지키기','guard','모래가 거꾸로 떨어진다','모래가 다 떨어져도 의자가 남았어. 네 아버지 몫의 시간을 판 영수증이 팔걸이에 끼어 있더라.']]
    ],[
      ['혼자 웃는 거울','니샤','언니, 거울 속에서 모래가 새. 저쪽의 나는 내가 웃기도 전에 입꼬리를 올리고 있어.',
        ['진짜 손 찾아내기','mirror','거울의 미소가 사라진다','손을 잡아당겼더니 내 손 안에 소라가 있었어. 안쪽에서 바닷물이 차오르는 소리가 들려.'],
        ['거울에 출구 내기','link','은빛 실금이 길게 번진다','유리가 깨지자 객석에 파도가 쳤어. 마린이 저쪽에서 숨을 참으라고 손짓했어.']],
      ['두 번째 현관','니샤','현관이 둘이야. 안쪽에선 엄마가, 바깥쪽에선 언니가 내 이름을 불러. 둘 다 진짜 같아.',
        ['두 문에 같은 신호 보내기','first','초인종 두 개가 울린다','문을 동시에 여니까 주방이 하나였어. 식탁에 수박이 세 조각이야. 언니 것도 남겨 놨어.'],
        ['번갈아 닫히는 문 잡기','guard','문틈으로 식탁이 보인다','틈새로 고양이 한 마리가 들어왔어. 두 문이 한꺼번에 닫혔는데, 꼬리는 한 개야. 이제 안심해도 되겠지?']]
    ],[
      ['소라 속의 구조선','윤태오','마린, 수면 아래에 극장 좌석이 떠다닌다. 빈자리 사이로 살구호의 구조 신호가 새고 있어.',
        ['물결 따라 신호 받기','wave','저 멀리 부표가 떠오른다','네 번째 파도에 닻을 걸었다. 쇠사슬이 아직 뜨겁군. 이그니스의 용광로에서 막 꺼낸 것처럼.'],
        ['잠수종 두 번 울리기','link','기포가 뱃머리를 감싼다','마지막 종소리에 해류가 갈라졌다. 뜨거운 강 위로 이어진 다리에서 레나가 불빛을 흔들고 있어.']],
      ['녹음되지 않은 사람','윤태오','테이프에는 아홉 명이 숨 쉬는데 구명조끼가 열 벌이다. 마지막 한 벌이 배 밑에서 자꾸 걸려.',
        ['배 밑에 응답 보내기','first','선체가 낮게 울린다','대답이 왔다. 열 번째는 사람이 아니었어. 어린 고래가 조끼를 주둥이에 끼우고 따라오고 있었다.'],
        ['프로펠러에서 줄 풀기','hits','조끼의 매듭이 풀린다','마지막 조끼가 떠올랐다. 이름표에는 아직 태어나지 않은 내 딸 이름이 적혀 있더군.']]
    ],[
      ['강을 건너온 닻','마그다','레나, 다리 기둥에 낯선 닻이 걸렸어. 닻줄을 당길 때마다 건너편 아이들이 한 뼘씩 멀어진다.',
        ['닻줄을 끊어 다리 잇기','link','다리 양쪽이 맞물린다','아이들이 건너왔어. 제일 작은 녀석이 주머니에서 서울행 표를 꺼내더니 말하네. 우체부한테 꼭 전해 달래.'],
        ['불길에서 표 구하기','guard','잿속에서 글씨가 살아난다','표가 식자 받는 사람 이름이 나타났어. 한서윤. 이상하지? 이 동네에선 못 본 글씨인데 읽을 수 있어.']],
      ['쉬는 날의 대장간','마그다','내일은 다들 쉬는 날인데 용광로가 혼자 일하기 시작했어. 낚싯바늘을 수천 개나 찍어 내고 있어.',
        ['금빛에 망치 내리기','charge','쇳물이 하얗게 달아오른다','딱 한 번에 멎었군. 마지막 바늘에는 로의 이름이 새겨져 있어. 이건 동생한테 갖다줘야겠다.'],
        ['작업 종 멈추기','hits','풀무 소리가 잦아든다','조용해지니 강 건너 웃음소리가 여기까지 들려. 내일 아침엔 우리도 낚시나 가자고, 기사단장.']]
    ]
  ];
  const moves={
    guard:['막기 성공',3,'두 원이 겹칠 때 막고 바로 손을 떼세요.'],
    wave:['파도 막기',4,'짧게 두 번, 길게 한 번. 매번 막았다 떼세요.'],
    stop:['정지 후 막기',2,'모래가 멎을 땐 기다렸다 다시 움직이면 막으세요.'],
    mirror:['속임수 막기',2,'보라색 잔상이 사라지고 손이 바뀐 뒤 막으세요.'],
    first:['첫 타 적중',2,'막고 공격을 한 번 이상 누르세요. 두 번의 반격 기회가 필요해요.'],
    link:['3타 연합기',2,'막은 뒤 공격을 빠르게 세 번 누르세요. 두 세트를 완성해요.'],
    hits:['반격 적중',5,'막은 뒤 공격을 세 번씩 눌러 총 다섯 번 맞히세요.'],
    charge:['금빛 강타',1,'막고 두 번 공격한 뒤 세 번째는 길게 눌러 금빛에 떼세요.']
  };
  const drill=[['parries',3,'공격 막기'],['links',1,'3타 연합기'],['punches',4,'반격 적중']];
  const target=day=>drill[(day+Math.floor(day/6))%drill.length];
  const worldsDone=r=>r.cards.filter(Boolean).length;
  const shield=(v,id)=>5*(v.requests?.cards?.[id]&&valid(v.requests)?v.requests.cards[id].toString(2).replaceAll('0','').length:0);
  const total=r=>r.cards.reduce((n,m)=>n+m.toString(2).replaceAll('0','').length,0);
  function next(cards,day){
    const flags=cards[day%6];
    if(!(flags&3))return 0;
    if((flags&12)!==12)return 1;
    return flags===15?Math.floor(day/6)%2:0;
  }
  const ok=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
  function valid(r){
    return r&&r.version===1&&ok(r.day,1e6)&&ok(r.visits,1e6)&&ok(r.pending,1e9)&&
      ok(r.part,1)&&ok(r.fought,target(r.day)[1])&&['checked','cleared','solved'].every(k=>typeof r[k]==='boolean')&&
      Array.isArray(r.cards)&&r.cards.length===6&&r.cards.every(n=>ok(n,15));
  }
  // This optional section travels with the crystal balance in one growth save.
  // A clock rollback cannot reopen a claimed date. No XP is added here.
  function state(v,day){
    const prior=v.requests;
    if(prior&&(!valid(prior)||prior.day>=day))return valid(prior)?prior:null;
    const cards=prior?.cards||[0,0,0,0,0,0];
    return {version:1,day,cards,latest:prior?.latest||[],visits:prior?.visits||0,pending:prior?.pending||0,part:next(cards,day),
      checked:false,cleared:false,fought:0,solved:false};
  }
  const complete=r=>[r.cleared,r.fought===target(r.day)[1],r.solved];
  const done=r=>complete(r).filter(Boolean).length;
  const rewards=[5,3,4],bonus=4,supply=3;
  const item=r=>Math.floor((r.visits-Number(r.checked))/7)%12;
  function record(book,day,change){
    let receipt;
    book.change(v=>{
      const r=state(v,day);
      if(!r||r.day!==day)return false;
      const before=complete(r),count=total(r),worlds=worldsDone(r),old=r.fought;
      change(r);
      const earned=complete(r).map((pass,i)=>pass&&!before[i]?rewards[i]:0);
      const full=done(r)===3&&!before.every(Boolean);
      const stamp=worlds<6&&worldsDone(r)===6?6:count<24&&total(r)===24?24:0;
      const dust=earned.reduce((n,d)=>n+d,0)+(full?bonus:0)+stamp;
      const card=total(r)>count;
      if(!dust&&!card&&old===r.fought)return false;
      r.pending=Math.min(1e9,r.pending+dust);
      v.requests=r;
      receipt={dust,card,full,stamp};
    });
    return receipt;
  }
  function solve(book,day){return record(book,day,r=>{r.solved=true;});}
  function claim(book,day){
    let ticket;
    book.change(v=>{
      const r=state(v,day);
      if(!r||day!==r.day||r.checked&&!r.pending)return false;
      const check=!r.checked,loot=check&&r.visits%7===6?item(r):-1;
      const converted=loot!==-1&&v.gear[loot]>0;
      const amount=r.pending+(check?supply:0)+(converted?growthCore.price(loot,0):0);
      const after=Math.min(1e9,v.dust+amount);
      ticket={check,loot,converted,dust:after-v.dust};
      if(loot!==-1&&!converted)v.gear[loot]=1;
      if(check){r.checked=true;r.visits++;}
      r.pending=0;v.dust=after;v.requests=r;
    });
    return ticket;
  }
  function config(day,part,choice,team){
    const id=day%6,story=episodes[id][part],route=story[3+choice];
    const [goal,need,how]=moves[route[1]];
    const c=chronicle.config(id,0,team,0,day);
    c.kind='request';c.powerLesson=route[1]==='charge';
    c.memory={id,count:0,need,route:route[1],choice,part,goal,how,scene:story[0],echo:route[2]};
    return c;
  }
  function advance(s,hit,n,charged){
    const m=s.memory;
    const success=hit?m.route==='hits'||m.route==='first'&&n===1||m.route==='link'&&n===3||m.route==='charge'&&charged:
      m.route==='guard'||m.route==='wave'||m.route==='stop'&&s.attack.stall===0||m.route==='mirror'&&s.attack.switched;
    return !!success&&++m.count>=m.need;
  }
  function settle(book,s,day){
    if(s.practice||s.school||s.rival||s.requestChecked||!['win','down','timeout'].includes(s.outcome))return;
    s.requestChecked=true;
    const request=s.kind==='request';
    // A dispatch begun just before midnight keeps its original mission.
    const stamp=request?s.day:day;
    const [key,need]=target(stamp);
    const progress=s.stats[key]||0;
    if(!progress&&!request)return;
    s.requestResult=record(book,stamp,r=>{
      r.fought=Math.min(need,r.fought+progress);
      if(!request||s.outcome!=='win')return;
      const m=s.memory;
      if(m.id!==stamp%6||m.part!==r.part||m.count<m.need)return;
      r.cleared=true;r.cards[m.id]|=1<<(m.part*2+m.choice);
      if(!Array.isArray(r.latest))r.latest=[];
      r.latest[m.id]=m.part*2+m.choice;
    });
  }
  return {episodes,moves,shield,target,state,valid,done,complete,total,worldsDone,item,bonus,rewards,supply,claim,solve,config,advance,settle};
})();
