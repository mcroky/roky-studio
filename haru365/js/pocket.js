// Device layout and shortcuts stay separate from exported practice data.
const Pocket=(()=>{
  'use strict';
  const {tr}=Year;
  const {icon,ib,btn}=Kit;
  const KEY='haru.mobile.2027';
  const options=[
    ['dense',tr('간결한 홈'),tr('작은 화면에서 실천 목록을 더 많이 보여줘요.'),'list'],
    ['left',tr('왼손으로 체크'),tr('휴대폰에서 완료 버튼을 왼쪽으로 옮겨요.'),'swap'],
    ['pending',tr('남은 실천부터 보기'),tr('날짜를 바꾸거나 앱을 열면 남은 일부터 보여줘요.'),'check'],
    ['time',tr('시간순으로 정렬'),tr('실천 시각이 있는 목표를 먼저 보여줘요.'),'time']
  ];
  function read(){
    let v={};
    try{v=JSON.parse(localStorage.getItem(KEY))||{};}catch{}
    return {dense:v.dense!==false,left:v.left===true,pending:v.pending===true,time:v.time===true,list:v.list===true};
  }
  function init(s){
    s.pocket=read();
    s.taskFilter=s.pocket.pending?'left':'all';
    s.byTime=s.pocket.time;
    s.calendarMode=s.pocket.list?'list':'grid';
  }
  function apply(s,main){
    main.classList.toggle('dense',s.pocket.dense);
    main.classList.toggle('left-hand',s.pocket.left);
  }
  function store(s,options){
    Object.assign(s.pocket,options);
    if(!s.demo){
      try{
        localStorage.setItem(KEY,JSON.stringify({...read(),...options}));
      }catch{return false;}
    }
    return true;
  }
  function clear(s){
    try{localStorage.removeItem(KEY);}catch{}
    init(s);
  }
  function tools(s,i){
    const live=i<=s.now;
    const timer=s.data.timer||(i===s.now&&Year.on(s.data.goals,i).some(g=>Year.isMinute(g.unit)));
    return `<div class="pocket-tools" role="group" aria-label="${tr('홈 바로가기')}">
      ${Quick.launch(s,i)}
      ${timer?btn('timer',icon('timer')+tr('집중'),'pocket-link','','aria-label="'+tr('집중 타이머')+'"'):''}
      ${live?btn('note',icon('note')+tr('회고'),'pocket-link',i,'aria-label="'+Year.days[i].name+' '+tr('하루 회고')+'"'):''}
      ${!live?btn('add-date',icon('plus')+tr('이날부터 시작'),'pocket-link',i):''}
      ${ib('pocket','filter',tr('홈 맞춤 설정'))}
    </div>`;
  }
  const entry=()=>btn('pocket',icon('filter')+tr('홈 맞춤 설정')+icon('next'),'secondary wide pocket-entry');
  function editor(s){
    return `<form id="pocket-form">
      <div class="pocket-preview" aria-hidden="true">
        <div></div>${[1,2,3].map(()=>'<div><b></b><span></span><i>'+icon('check')+'</i></div>').join('')}
      </div>
      ${options.map(([key,title,desc,symbol])=>`<label class="pocket-option">
        ${icon(symbol)}<span><b>${title}</b><small>${desc}</small></span>
        <input type="checkbox" role="switch" name="${key}" ${s.pocket[key]?'checked':''}>
      </label>`).join('')}
      <p class="hint">${s.demo?tr('체험을 끝내면 원래 설정으로 돌아와요.'):tr('이 기기에만 저장돼요. 시간순과 달력 보기도 기억해요.')}</p>
      <div class="form-end"><button class="primary wide">${icon('check')}${tr('홈에 적용')}</button></div>
    </form>`;
  }
  function submit(s,form){
    const values=Object.fromEntries(options.map(([key])=>[key,form.elements[key].checked]));
    s.byTime=values.time;
    s.taskFilter=values.pending?'left':'all';
    return store(s,values);
  }
  return {init,apply,clear,store,tools,entry,editor,submit};
})();
