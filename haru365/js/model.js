// All internal dates are day indexes in 2027. A local civil date becomes an index via UTC,
// so DST changes and midnight UTC never shift a check to the previous day.
const Year = (() => {
  'use strict';
  const lang=typeof I18n==='undefined'?'ko':I18n.lang;
  const tr=typeof I18n==='undefined'?key=>key:I18n.text;
  const isMinute=unit=>/^(?:분|分|分钟|min|mins|minute)$/i.test(unit);
  const longDays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const enMonths=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const monthToken=m=>lang==='en'?enMonths[m]:m+1;
  const dateText=(m,d)=>lang==='en'?enMonths[m]+' '+d:(m+1)+tr('월')+(lang==='ko'?' ':'')+d+(lang==='zh'?'日':tr('일'));
  const year=2027, size=365, ms=86400000, epoch=Date.UTC(year,0,1);
  const pad=n=>String(n).padStart(2,'0');
  const range=(n,first=0)=>Array.from({length:n},(_,i)=>first+i);
  const clamp=i=>Math.max(0,Math.min(i,size-1));
  const today=(date=new Date())=>Math.max(-1, Math.min(size, (Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-epoch)/ms));
  const weekdays=tr('일월화수목금토').split(lang==='ko'?'':',');
  const days=range(size).map(i=>{
    const dt=new Date(epoch+ms*i);
    const m=dt.getUTCMonth(), d=dt.getUTCDate(), w=dt.getUTCDay();
    return {i,m,d,w,iso:dt.toISOString().slice(0,10),name:dateText(m,d)+' '+(lang==='en'?longDays[w]:lang==='zh'?'星期'+weekdays[w]:weekdays[w]+tr('요일'))};
  });
  const months=range(12).map(m=>days.filter(d=>d.m===m));
  const index=s=>days.findIndex(d=>d.iso===s);
  const monday=i=>i-(days[i].w+6)%7;
  const weekOf=i=>range(7,monday(i)).filter(v=>v>=0&&v<size);
  const weekNames=s=>s==='0123456'?tr('매일'):s==='12345'?tr('평일'):s==='06'?tr('주말'):[1,2,3,4,5,6,0].filter(k=>s.includes(k)).map(k=>weekdays[k]).join('·');
  const cats=[
    [tr('운동'),tr('오렌지'),'#d25d26','#fff0df'], [tr('독서'),tr('청록'),'#19775e','#e2f3eb'],
    [tr('저축'),tr('산호'),'#c45055','#ffebe8'], [tr('기록'),tr('노랑'),'#91600a','#fff3cd'],
    [tr('공부'),tr('파랑'),'#4a63ad','#e9edf9'], [tr('마음'),tr('잎새'),'#557637','#edf4dd'],
    [tr('정리'),tr('하늘'),'#246996','#e5f1f8'], [tr('취미'),tr('보라'),'#895897','#f4eafa']
  ];
  // Title, daily amount, unit, cue, weekdays (Sunday=0), small first step.
  const suggestions=[
    [
      [tr('매일 30분 걷기'),30,tr('분'),tr('점심을 먹고 나서 동네 한 바퀴'),'0123456',tr('자주 신는 운동화를 현관에 미리 꺼내 두기')],
      [tr('아침 스트레칭'),5,tr('분'),tr('아침에 일어나자마자'),'12345',tr('침대 옆에 매트 펴 놓기')],
      [tr('주말 하이킹'),1,'',tr('토요일 아침'),'6',tr('집에서 가까운 코스 하나 찾아두기')],
      [tr('한 정거장 먼저 내리기'),1,'',tr('퇴근길 버스에서'),'135',tr('내릴 곳을 휴대폰 지도에 표시하기')]
    ],
    [
      [tr('하루 10쪽 읽기'),10,tr('쪽'),tr('잠들기 전 침대에서'),'0123456',tr('읽고 싶은 책 한 권을 베개 옆에 놓기')],
      [tr('출근길 오디오북'),15,tr('분'),tr('대중교통에 타면'),'12345',tr('듣고 싶은 오디오북을 미리 받아 두기')],
      [tr('인상 깊은 문장 필사'),1,tr('문장'),tr('저녁 식탁을 정리한 뒤'),'135',tr('노트 첫 장에 책 제목 적기')],
      [tr('주말 독서 모임'),1,'',tr('일요일 오후'),'0',tr('함께 읽고 싶은 사람에게 연락하기')]
    ],
    [
      [tr('매일 천 원 모으기'),1000,tr('원'),tr('아침에 달력을 볼 때'),'0123456',tr('모은 돈으로 하고 싶은 일 한 줄 적기')],
      [tr('오늘 쓴 돈 적기'),1,'',tr('밤에 휴대폰 충전할 때'),'0123456',tr('메모장에 지출 칸 만들기')],
      [tr('도시락 싸기'),1,'',tr('화요일과 목요일 출근 전'),'24',tr('다음 도시락에 넣을 메뉴 두 가지 정하기')],
      [tr('주간 가계부 돌아보기'),1,'',tr('일요일 저녁'),'0',tr('이번 주 지출 중 기억에 남는 항목 고르기')]
    ],
    [
      [tr('감사 일기 쓰기'),3,tr('줄'),tr('잠자리에 들기 전에'),'0123456',tr('오늘 웃었던 순간 하나 떠올리기')],
      [tr('오늘의 사진 남기기'),1,tr('장'),tr('해가 지기 전에'),'0123456',tr('올해의 사진 앨범 만들기')],
      [tr('아침 자유 글쓰기'),10,tr('분'),tr('아침 첫 잔을 마실 때'),'12345',tr('빈 문서에 오늘 날짜 쓰기')],
      [tr('한 주의 성취 적기'),3,tr('개')||tr('항목'),tr('금요일 일과가 끝날 때'),'5',tr('완료한 일 중 하나에 별표 그리기')]
    ],
    [
      [tr('외국어 단어 외우기'),5,tr('개')||tr('단어'),tr('아침에 커피가 내려지는 동안'),'12345',tr('자주 쓰고 싶은 단어 고르기')],
      [tr('코딩 문제 풀기'),1,tr('문제'),tr('수업이나 업무가 끝나면'),'135',tr('쉬운 문제 하나를 골라 열어두기')],
      [tr('온라인 강의 듣기'),20,tr('분'),tr('저녁 8시 책상 앞에서'),'246',tr('강의 목록에서 배울 주제 하나 선택하기')],
      [tr('공부한 것 복습하기'),15,tr('분'),tr('저녁 식사 후'),'12345',tr('어제 읽은 부분 제목만 다시 보기')]
    ],
    [
      [tr('조용히 차 마시기'),10,tr('분'),tr('오후에 잠깐 쉴 때'),'0123456',tr('좋아하는 컵 꺼내두기')],
      [tr('먼저 안부 묻기'),1,'',tr('토요일 점심 전'),'6',tr('생각나는 친구 한 명 고르기')],
      [tr('휴대폰 없이 쉬기'),20,tr('분'),tr('집에 돌아온 직후'),'12345',tr('휴대폰을 둘 바구니 마련하기')],
      [tr('구름 바라보기'),3,tr('분'),tr('하루 중 편한 시간에'),'0123456',tr('창가의 작은 의자에 앉기')]
    ],
    [
      [tr('책상 정리하기'),5,tr('분'),tr('일을 마치기 직전'),'12345',tr('펜 한 자루 제자리에 꽂기')],
      [tr('안 쓰는 물건 비우기'),1,tr('개')||tr('항목'),tr('토요일 청소 후'),'6',tr('비울 물건을 담을 상자 준비하기')],
      [tr('사진 정리하기'),10,tr('장'),tr('돌아오는 지하철 안에서'),'12345',tr('남겨둘 사진에 하트 누르기')],
      [tr('내일 입을 옷 꺼내기'),1,'',tr('밤에 씻고 나서'),'01234',tr('내일 날씨를 확인하기')]
    ],
    [
      [tr('한 장씩 그림 그리기'),1,tr('장'),tr('저녁에 음악을 틀고'),'0123456',tr('눈앞의 물건을 한 줄로 그리기')],
      [tr('악기 연습하기'),15,tr('분'),tr('저녁 식사 후'),'1356',tr('좋아하는 한 소절 고르기')],
      [tr('새로운 요리 도전'),1,'',tr('일요일 점심에'),'0',tr('냉장고에 있는 재료 세 가지 적기')],
      [tr('창작에 몰입하기'),25,tr('분'),tr('쉬는 날 첫 일정으로'),'06',tr('작업에 필요한 도구 한 가지 꺼내기')]
    ]
  ];
  const templates=suggestions.flatMap((list,cat)=>list.map(([title,amount,unit,cue,week,first],idx)=>({
    cat,title,amount,unit,cue,week,first,tid:cat*4+idx
  })));
  const fresh=()=>({format:'haru-2027',version:2,goals:[],notes:{},reviews:{},months:{},favorites:[],timer:null,theme:'sunrise',appearance:'light',updated:''});
  const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
  function create(t={},now=today()){
    const {cat=0,title='',amount=1,unit='',cue='',week='0123456',first='',time=''}=t;
    return {id:uid(),cat,title,amount,unit,cue,week,first,time,why:'',ready:false,start:clamp(now),end:364,marks:{},archived:null,breaks:[],rest:[],moves:[],rewards:[]};
  }
  const inPeriod=(g,i)=>Boolean(days[i]&&i>=g.start&&i<=g.end&&(g.archived==null||i<=g.archived)&&!g.breaks?.some(([a,b])=>i>=a&&i<=b));
  function plannedDay(g,i){
    if(!inPeriod(g,i))return false;
    // One-off changes never rewrite the recurring weekday pattern.
    if(g.moves?.length){
      for(const [from,to] of g.moves){
        if(i===from)return false;
        if(i===to)return true;
      }
    }
    return g.week.includes(days[i].w);
  }
  const scheduled=(g,i)=>plannedDay(g,i)&&!g.rest?.includes(i);
  function duplicate(g,now){
    const copy=create(g,Math.max(now,g.start));
    copy.why=g.why;
    if(g.increment)copy.increment=g.increment;
    if(g.end<364)copy.end=clamp(copy.start+g.end-g.start);
    return copy;
  }
  function canResume(g,now){
    if(g.archived==null)return false;
    const active={...g,archived:null};
    return days.some(d=>d.i>=now&&scheduled(active,d.i));
  }
  function resume(g,now){
    const last=g.archived;
    if(!canResume(g,now))return false;
    const end=Math.min(now-1,364,g.end),start=Math.max(last+1,g.start);
    if(start<=end){
      g.breaks??=[];g.breaks.push([start,end]);
    }
    g.archived=null;
    return true;
  }
  const on=(goals,i)=>goals.filter(g=>scheduled(g,i));
  const amount=(g,i)=>g.marks[i]||0;
  const done=(g,i)=>amount(g,i)>=g.amount;
  const value=n=>n.toLocaleString('ko-KR');
  function tally(goals,i){
    const list=on(goals,i);
    const count=list.filter(g=>done(g,i)).length;
    const progress=list.filter(g=>amount(g,i)>0).length;
    return {i,list,total:list.length,count,progress,all:!!list.length&&list.length===count};
  }
  function stats(goals,now,first=0,last=364){
    const daily=days.slice(first,last+1).map(day=>tally(goals,day.i));
    let total=0,count=0,active=0,perfect=0,streak=0,longest=0,planned=0;
    for(const d of daily){
      if(!d.total) continue;
      planned+=d.total;
      if(d.i>now)continue;
      total+=d.total; count+=d.count;
      if(d.count)active++;
      if(d.all){perfect++;streak++;longest=Math.max(longest,streak);}
      else if(d.i<now)streak=0;
    }
    return {daily,total,count,active,perfect,planned,streak,longest,rate:total?Math.round(100*count/total):0};
  }
  function validateGoal(g) {
    if(!g.title.trim())throw Error(tr('목표 이름을 적어 주세요.'));
    if(!g.week)throw Error(tr('실천할 요일을 하나 이상 선택해 주세요.'));
    if(g.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(g.time))throw Error(tr('실천 시각을 확인해 주세요.'));
    if(g.start<0||g.end<0||g.start>g.end)throw Error(tr('2027년 안에서 시작일과 종료일을 확인해 주세요.'));
    if(g.moves?.length){
      const used=new Set();
      for(const [a,b] of g.moves){
        if(a===b||used.has(a)||used.has(b)||a<g.start||b<g.start||a>g.end||b>g.end||!g.week.includes(days[a].w)||g.rest?.includes(a))
          throw Error(tr('옮긴 일정의 원래 요일과 두 날짜를 유지해 주세요. 먼저 달력에서 원래 일정으로 돌릴 수 있어요.'));
        used.add(a);used.add(b);
      }
    }
    if(!days.some(d=>plannedDay(g,d.i)))throw Error(tr('이 기간에 선택한 요일이 없어요. 기간이나 요일을 바꿔 보세요.'));
    if(!Number.isSafeInteger(g.amount)||g.amount<1||g.amount>999999999)throw Error(tr('하루 목표량은 1부터 999,999,999까지 정수로 적어 주세요.'));
    if(g.increment!==undefined&&(!g.unit||!Number.isSafeInteger(g.increment)||g.increment<1||g.increment>999999999))throw Error(tr('한 번에 더할 양은 1부터 999,999,999까지의 정수로 적어 주세요.'));
    if(g.amount>1&&!g.unit)throw Error(tr('몇 분, 몇 쪽처럼 단위를 입력해 주세요.'));
    if(Object.keys(g.marks).some(i=>!scheduled(g,+i)))throw Error(tr('기록한 날짜가 제외됩니다. 이전에 실천한 날을 포함하거나 새 목표로 만들어 주세요.'));
  }
  function mark(g,i,n,now){
    if(!scheduled(g,i)||i>now)throw Error(tr('실천일이 아닌 날짜에는 기록할 수 없어요.'));
    if(!Number.isSafeInteger(n)||n<0||n>999999999)throw Error(tr('0부터 999,999,999까지 정수로 입력해 주세요.'));
    if(!n)delete g.marks[i];else g.marks[i]=n;
  }
  function sample(){
    const data=fresh();
    const now=74; // March 16
    for(const tid of [0,4,12,16]){
      const g=create(templates[tid],0);
      g.id='sample'+tid;
      g.time=({0:'12:30',4:'21:00',12:'22:00',16:'08:00'})[tid];
      for(let i=0;i<now;i++){
        if(scheduled(g,i) && (i>68||((i+tid)*17+i*i+tid)%31>4))g.marks[i]=g.amount;
      }
      if(tid===4)g.marks[now]=g.amount;
      data.goals.push(g);
    }
    data.goals[0].rewards=[{at:30,text:tr('좋아하는 카페에서 책 읽기'),claimed:true}];
    data.notes[71]={mood:4,text:tr('산책 초반에는 바람이 셌는데, 돌아오는 길에 매화를 발견했다.')};
    data.notes[72]={mood:5,text:tr('책을 다 읽었다. 다음에는 마음에 든 문장을 세 개 옮겨 적어야지.')};
    data.notes[73]={mood:3,text:tr('약속이 있던 날도 아침에 먼저 해 두니 여유가 생겼다.')};
    data.reviews[66]={good:tr('산책에 친구와 함께 나갔다.'),change:tr('아침에는 너무 바빴다.'),next:tr('책을 가방에 넣고 다니자.')};
    data.months[1]={good:tr('아침보다 저녁에 읽을 때 더 오래 집중할 수 있었다.'),next:tr('산책할 때 보이는 봄 풍경을 기억해 두자.')};
    return data;
  }
  return {tr,lang,isMinute,dateText,monthToken,year,size,days,months,weekdays,weekNames,monday,weekOf,pad,today,index,range,clamp,cats,templates,
    fresh,create,duplicate,inPeriod,plannedDay,scheduled,canResume,resume,on,amount,done,tally,stats,validateGoal,mark,value,sample};
})();
if(typeof module!=='undefined' && module.exports)module.exports=Year;
