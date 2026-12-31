// Keep native vertical scrolling, pinching, and system edge navigation available.
const Dates=(()=>{
  'use strict';
  const {tr,days,months,clamp}=Year;
  const {btn,icon}=Kit;
  const zones={day:'.compact .intro,.day-tasks .task-title',week:'.tracker .week',month:'.cal-days,.agenda-list'};
  function jump(s,goals){
    const last=Math.max(0,Math.min(s.day,s.now,365));
    const missed=days.slice(0,last).reverse().find(d=>Year.on(goals,d.i).some(g=>!Year.done(g,d.i)));
    const stamp=i=>Year.dateText(days[i].m,days[i].d);
    return `<form id="jump-date">
      <label for="goto-date">${tr('원하는 날짜로 이동')}</label>
      <div><input id="goto-date" name="date" type="date" value="${days[s.day].iso}" min="2027-01-01" max="2027-12-31" required>
        <button class="primary">${tr('이동')}${icon('arrow')}</button></div>
      <div class="date-links">
        ${s.now>0&&s.now<=364?btn('goto',tr('어제'),'small',s.now-1):''}
        ${s.now>=0&&s.now<=364?btn('goto',tr('오늘'),'small',s.now):''}
        ${s.now>=0&&s.now<364?btn('goto',tr('내일'),'small',s.now+1):''}
      </div>
      ${missed?btn('goto',icon('reset')+'<span>'+tr('놓친 날로 이동')+'</span><b>'+stamp(missed.i)+'</b>'+icon('next'),'last-missed',missed.i):''}
      <p class="error" role="alert"></p>
    </form>`;
  }
  function bind({main,s,dlg,setDay,close,draw}){
    let travel=null,suppress=null;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const announce=document.createElement('div');
    announce.setAttribute('role','status');
    announce.className='date-announcement';
    main.after(announce);
    function change(i,selector,unit){
      if(!days[i])return;
      const dir=Math.sign(i-s.day);
      const zone=zones[unit];
      const before=zone&&main.querySelector(zone)?.getBoundingClientRect().top;
      close();setDay(i);draw(selector);
      const node=zone&&main.querySelector(zone);
      if(node&&before!=null){
        const offset=node.getBoundingClientRect().top-before;
        if(Math.abs(offset)>1)window.scrollBy({top:offset,behavior:'instant'});
        if(dir&&!motion.matches&&node.animate)node.animate([{transform:'translateX('+(dir*13)+'px)',opacity:.6},{transform:'translateX(0)',opacity:1}],{duration:180,easing:'ease-out'});
      }
      announce.textContent=days[i].name;
    }
    function month(m,selector,unit){
      if(!months[m])return;
      // Preserve the 29th–31st while passing through a shorter month.
      const d=s.monthAnchor||days[s.day].d;
      change(months[m][Math.min(d,months[m].length)-1].i,selector,unit);
      s.monthAnchor=d;
    }
    function move(unit,dir,keys=false){
      if(unit==='month'){
        const m=s.month+dir;
        if(!months[m])return;
        month(m,keys?'[data-act="calday"][aria-pressed=true]':null,'month');
      }else{
        if(unit==='week'&&(dir<0?Year.monday(s.day)<=0:Year.monday(s.day)+7>=365))return;
        const i=clamp(s.day+dir*(unit==='week'?7:1));
        if(i!==s.day)change(i,keys?'[data-act="day"][aria-pressed=true]':null,unit);
      }
    }
    function reset(){
      travel=null;
    }
    document.addEventListener('pointerdown',e=>{
      suppress=null;
      if(!e.isPrimary||e.pointerType!=='touch'&&e.pointerType!=='pen'||dlg.open||!main.contains(e.target))return reset();
      if(e.clientX<24||e.clientX>innerWidth-24||e.target.closest('input,select,textarea,a,.pocket-tools'))return reset();
      const unit=Object.keys(zones).find(k=>e.target.closest(zones[k]));
      if(!unit)return reset();
      travel={id:e.pointerId,start:e.timeStamp,target:e.target.closest(zones[unit]),x:e.clientX,y:e.clientY,unit,axis:''};
    },{passive:true});
    main.addEventListener('pointermove',e=>{
      if(!travel||travel.id!==e.pointerId)return;
      const dx=Math.abs(e.clientX-travel.x),dy=Math.abs(e.clientY-travel.y);
      if(!travel.axis&&Math.max(dx,dy)>10){
        if(dx<dy*1.5)return reset();
        travel.axis='x';
      }
    },{passive:true});
    document.addEventListener('pointercancel',reset,{passive:true});
    document.addEventListener('pointerup',e=>{
      const path=travel;reset();
      if(!path||e.pointerId!==path.id||!path.target.isConnected||dlg.open)return;
      const dx=e.clientX-path.x,dy=e.clientY-path.y;
      if(Math.abs(dx)<12||Math.abs(dx)<1.6*Math.abs(dy))return;
      suppress={at:e.timeStamp,zone:path.target};
      if(e.timeStamp-path.start>1500||Math.abs(dx)<Math.min(72,Math.max(40,path.target.clientWidth*.15)))return;
      move(path.unit,dx<0?1:-1);
    },{passive:true});
    main.addEventListener('click',e=>{
      if(suppress&&e.detail&&e.timeStamp-suppress.at<480&&suppress.zone.contains(e.target)){
        e.preventDefault();e.stopImmediatePropagation();suppress=null;
      }
    },true);
    main.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!['PageUp','PageDown'].includes(e.key))return;
      const date=e.target.closest('[data-act=day],[data-act=calday]');
      if(!date)return;
      e.preventDefault();
      move(date.dataset.act==='day'?'week':'month',e.key==='PageDown'?1:-1,true);
    });
    function go(i){
      if(!days[i])throw Error(tr('2027년 안에서 날짜를 골라 주세요.'));
      change(i,'[data-act="months"]');
    }
    return {month,go};
  }
  return {jump,bind};
})();
