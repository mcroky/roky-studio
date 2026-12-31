const Records=(()=>{
  'use strict';
  const {tr}=Year;
  const {icon,btn,ib,esc,title}=Kit;
  const {days,range,cats,scheduled,amount,done,stats,value}=Year;
  const themes={sunrise:[tr('첫 일출'),'#ffebcd'],spring:[tr('봄길'),'#ffdfce'],summer:[tr('여름 바다'),'#def5eb'],autumn:[tr('단풍길'),'#ffedca'],winter:[tr('눈길'),'#e2effb']};
  const modes={light:tr('밝게'),dark:tr('어둡게'),system:tr('기기 설정')};
  function themeOf(s){
    if(s.data.theme!=='auto')return s.data.theme||'sunrise';
    const m=days[Year.clamp(s.now)].m;
    return ['sunrise','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][m];
  }
  function applyTheme(s){
    const doc=document.documentElement,key=themeOf(s),mode=s.data.appearance||'light';
    doc.dataset.theme=key;
    const night=mode==='dark'||(mode==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
    doc.dataset.mode=night?'dark':'light';
    doc.style.setProperty('--scene','var(--'+key+')');
    doc.style.setProperty('--sky',themes[key][1]);
    document.querySelector('meta[name="theme-color"]').content=night?'#14251f':'#fbfaf5';
  }
  function valid(v,msg=tr('일부 항목이 올바르지 않아요. 원본 백업 파일을 확인해 주세요.')){
    if(!v)throw Error(msg);
  }
  const obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
  const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
  const str=(v,n)=>typeof v==='string'&&v.length<=n;
  function checkDay(id){valid(String(+id)===id&&int(+id,0,364));}
  function parse(raw){
    let from;
    try{from=JSON.parse(raw.replace(/^\uFEFF/,''));}catch{throw Error(tr('JSON 백업 파일을 읽을 수 없어요.'));}
    valid(obj(from)&&from.format==='haru-2027'&&[1,2].includes(from.version)&&Array.isArray(from.goals)&&obj(from.notes)&&obj(from.reviews),tr('하루한칸 2027 백업 파일인지 확인해 주세요.'));
    const data=Year.fresh(),ids=new Set();
    if(from.favorites!==undefined){
      valid(Array.isArray(from.favorites)&&from.favorites.every(n=>int(n,0,Year.templates.length-1)));
      data.favorites=[...new Set(from.favorites)];
    }
    if(from.theme!==undefined){valid(from.theme==='auto'||Object.hasOwn(themes,from.theme));data.theme=from.theme;}
    if(from.appearance!==undefined){valid(Object.hasOwn(modes,from.appearance));data.appearance=from.appearance;}
    if(str(from.updated,40))data.updated=from.updated;
    for(const g of from.goals){
      valid(obj(g)&&str(g.id,60)&&/^[a-z0-9_-]+$/i.test(g.id)&&!ids.has(g.id));
      ids.add(g.id);
      valid(str(g.title,42)&&g.title.trim()&&int(g.cat,0,7)&&str(g.week,7)&&/^[0-6]+$/.test(g.week));
      valid(int(g.start,0,364)&&int(g.end,g.start,364)&&(g.archived===null||int(g.archived,-1,364)));
      valid(int(g.amount,1,999999999)&&str(g.unit,6)&&str(g.cue,70)&&str(g.why,250)&&str(g.first,80)&&obj(g.marks));
      if(g.time!==undefined)valid(str(g.time,5));
      const copy={id:g.id,title:g.title,cat:g.cat,week:[...new Set(g.week)].sort().join(''),start:g.start,end:g.end,
        archived:g.archived,amount:g.amount,unit:g.unit,cue:g.cue,why:g.why,first:g.first,time:g.time||'',ready:g.ready===true,breaks:[],rest:[],marks:{},moves:[],rewards:[]};
      if(g.increment!==undefined){valid(int(g.increment,1,999999999)&&!!g.unit);copy.increment=g.increment;}
      if(g.rewards!==undefined){
        valid(Array.isArray(g.rewards)&&g.rewards.length<=365);
        const targets=new Set();
        for(const r of g.rewards){
          valid(obj(r)&&int(r.at,1,365)&&!targets.has(r.at)&&str(r.text,80)&&r.text.trim()&&typeof r.claimed==='boolean');
          copy.rewards.push({at:r.at,text:r.text,claimed:r.claimed});
          targets.add(r.at);
        }
        copy.rewards.sort((a,b)=>a.at-b.at);
      }
      if(g.moves!==undefined){
        valid(Array.isArray(g.moves)&&g.moves.length<=182);
        for(const pair of g.moves){
          valid(Array.isArray(pair)&&pair.length===2&&pair.every(i=>int(i,g.start,g.end)));
          copy.moves.push(pair);
        }
      }
      if(g.rest!==undefined){
        valid(Array.isArray(g.rest)&&g.rest.length<=365&&g.rest.every(i=>int(i,g.start,g.end)));
        copy.rest=[...new Set(g.rest)].sort((a,b)=>a-b);
      }
      if(g.breaks!=null){
        valid(Array.isArray(g.breaks)&&g.breaks.length<=365);
        for(const gap of g.breaks){
          valid(Array.isArray(gap)&&gap.length===2&&int(gap[0],0,364)&&int(gap[1],gap[0],364));
          copy.breaks.push(gap);
        }
      }
      for(const [key,val] of Object.entries(g.marks)){
        checkDay(key);
        valid(scheduled(copy,+key)&&int(val,1,999999999));
        copy.marks[key]=val;
      }
      Year.validateGoal({...copy,archived:null});
      data.goals.push(copy);
    }
    for(const [k,n] of Object.entries(from.notes)){
      checkDay(k);
      valid(obj(n)&&int(n.mood,0,5)&&str(n.text,800)&&(n.mood||n.text.trim()));
      data.notes[k]={mood:n.mood,text:n.text};
    }
    for(const [k,r] of Object.entries(from.reviews)){
      checkDay(k);
      valid(Year.weekOf(+k)[0]===+k&&obj(r)&&str(r.good,500)&&str(r.change,500)&&str(r.next,500));
      data.reviews[k]={good:r.good,change:r.change,next:r.next};
    }
    if(from.months!==undefined){
      valid(obj(from.months));
      for(const [k,r] of Object.entries(from.months)){
        valid(String(+k)===k&&int(+k,0,11)&&obj(r)&&str(r.good,600)&&str(r.next,600)&&(r.good.trim()||r.next.trim()));
        data.months[k]={good:r.good,next:r.next};
      }
    }
    const t=from.timer;
    if(t!=null){
      valid(obj(t)&&ids.has(t.id)&&int(t.i,0,364)&&int(t.minutes,1,180)&&int(t.left,0,t.minutes*60000)&&(t.start===null||int(t.start,0,8640000000000000)));
      const g=data.goals.find(g=>g.id===t.id);
      valid(scheduled(g,t.i)&&Year.isMinute(g.unit));
      data.timer={id:t.id,i:t.i,minutes:t.minutes,left:t.left,start:t.start};
    }
    return data;
  }
  function download(blob,name) {
    const a=document.createElement('a'),url=URL.createObjectURL(blob);
    a.download=name;a.href=url;document.body.append(a);
    a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  const todayShort=()=>{
    const d=new Date();
    return d.getFullYear()+Year.pad(d.getMonth()+1)+Year.pad(d.getDate());
  };
  function dump(data){
    const copy={...data};
    if(data.timer)copy.timer={...data.timer,left:Practice.remaining(data.timer),start:null};
    return JSON.stringify(copy,null,2);
  }
  function backup(data,tag=tr('백업')){
    download(new Blob([dump(data)],{type:'application/json'}),tr('하루한칸-')+tag+'-'+todayShort()+'.json');
  }
  function csv(data){
    const rows=[[tr('날짜'),tr('요일'),tr('목표'),tr('분야'),tr('목표량'),tr('실천량'),tr('단위'),tr('상태'),tr('실천 시각')]];
    for(const day of days){
      for(const g of data.goals){
        if(!Year.plannedDay(g,day.i))continue;
        const n=amount(g,day.i);
        rows.push([day.iso,Year.weekdays[day.w],g.title,cats[g.cat][0],g.amount,n,g.unit||tr('회'),!scheduled(g,day.i)?tr('휴식'):done(g,day.i)?tr('완료'):n?tr('진행 중'):tr('미기록'),g.time||'']);
      }
    }
    const quote=val=>{
      let s=String(val);
      if(/^[\s\u0000-\u001f]*[=+@\-]/u.test(s))s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    return '\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
  }
  function fold(line){
    const enc=new TextEncoder();
    let s='',bytes=0;
    for(const ch of line){
      const n=enc.encode(ch).length;
      if(bytes+n>75){s+='\r\n ';bytes=1;}
      bytes+=n;s+=ch;
    }
    return s;
  }
  const safeText=s=>s.replaceAll('\\','\\\\').replace(/[,;]/g,c=>'\\'+c).replace(/\r\n?|\n/g,'\\n');
  function ics(g,first,time,alarm){
    const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
    const lines=['BEGIN:VCALENDAR','PRODID:-//Haru//Challenge 2027//KO','VERSION:2.0','CALSCALE:GREGORIAN'];
    let n=0;
    for(const d of days){
      if(d.i<first||!scheduled(g,d.i))continue;
      const date=d.iso.replaceAll('-','');
      n++;
      lines.push('BEGIN:VEVENT','UID:haru-'+g.id+'-'+date+'@haru.local','DTSTAMP:'+stamp,
        'DTSTART:'+date+'T'+time.replace(':','')+'00',
        'DURATION:PT'+(Year.isMinute(g.unit)?Math.min(g.amount,1440):10)+'M',
        'SUMMARY:'+safeText(g.title),'TRANSP:TRANSPARENT');
      if(alarm)lines.push('BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:'+safeText(g.title),'END:VALARM');
      lines.push('END:VEVENT');
    }
    if(!n)throw Error(tr('선택한 기간에 예정된 실천이 없어요.'));
    lines.push('END:VCALENDAR','');
    return lines.map(fold).join('\r\n');
  }
  function calendarForm(g,s){
    const upcoming=days.filter(d=>d.i>=s.now&&scheduled(g,d.i)).length;
    return `<form id="calendar-export" data-goal="${g.id}">
      <div class="goal-heading">${Kit.box(g.cat)}<div><small>${Kit.weekly(g)}</small><h3>${esc(g.title)}</h3></div></div>
      <div class="field"><label for="event-time">${tr('실천 시각')}</label><input type="time" id="event-time" name="time" required value="${esc(g.time||'08:00')}"></div>
      <div class="field"><label for="event-scope">${tr('기간')}</label><select id="event-scope" name="scope">
        ${upcoming?`<option value="future">${tr('오늘부터 종료일까지 ·')} `+upcoming+`${tr('회')}</option>`:''}
        <option value="all">${tr('목표의 전체 기간 ·')} ${stats([g],364).planned}${tr('회')}</option>
      </select></div>
      <label class="agree"><input type="checkbox" name="alarm">${tr('실천 시각에 달력 앱 알림 요청')}</label>
      <p class="hint">${tr('제목과 일정만 담깁니다. 내려받은 ICS 파일을 달력 앱에서 한 번만 열어 주세요. 실제 알림은 사용 중인 앱과 기기 설정을 따릅니다.')}</p>
      <p class="error" role="alert"></p><button class="primary wide">${icon('save')} ${tr('일정 파일 받기')}</button></form>`;
  }
  function exportCalendar(form,s){
    const fields=new FormData(form),g=s.data.goals.find(g=>g.id===form.dataset.goal);
    const text=ics(g,fields.get('scope')==='future'?s.now:0,fields.get('time'),fields.has('alarm'));
    download(new Blob([text],{type:'text/calendar;charset=utf-8'}),tr('하루한칸-일정-')+g.id+'.ics');
  }
  function countInfo(data){
    return `${tr('목표')} `+data.goals.length+`${tr('개 · 실천 기록')} `+value(data.goals.reduce((n,g)=>n+Object.keys(g.marks).length,0))+`${tr('건 · 회고')} `+
      (Object.keys(data.notes).length+Object.keys(data.reviews).length+Object.keys(data.months).length)+tr('개');
  }
  function themesUI(s){
    const chosen=s.data.theme||'sunrise';
    return `<div class="scenery" role="group" aria-label="${tr('홈 배경')}">
      ${Object.entries(themes).map(([key,[name]])=>btn('theme','<i style="background-image:var(--'+key+')"></i>'+name,'scene-option',key,'aria-pressed="'+(chosen===key)+'"')).join('')}</div>
      <label class="agree"><input type="checkbox" id="automatic" ${chosen==='auto'?'checked':''}>${tr('계절에 맞춰 배경 바꾸기')}</label>`;
  }
  function settings(s,blocked,canUndo=false){
    const data=s.data;
    return `<div class="settings">
      ${btn('install',icon('phone')+tr('앱 설치와 오프라인 사용'),'secondary wide')}
      ${Pocket.entry()}
      <h3>${tr('화면 모드')}</h3>
      <div class="segments" role="group" aria-label="${tr('화면 모드')}">${Object.entries(modes).map(([k,name])=>btn('appearance',name,'',k,'aria-pressed="'+(k===(data.appearance||'light'))+'"')).join('')}</div>
      <h3>${tr('홈 배경')}</h3>${themesUI(s)}
      <h3>${tr('나의 기록')}</h3>
      <p>${countInfo(data)}</p>
      ${!s.demo&&canUndo?`<div class="undo-merge"><span>${tr('다음 변경이나 새로고침 전까지 합치기를 취소할 수 있어요.')}</span>${btn('merge-undo',tr('합치기 취소'),'small')}</div>`:''}
      ${s.demo?`<p>${tr('체험에서는 실제 기록과 백업 파일에 영향을 주지 않아요. 실제 데이터를 관리하려면 체험을 끝내세요.')}</p>`:
        `<div class="row-buttons">${btn('backup',icon('save')+tr('백업 받기'),'primary')}${btn('restore-file',icon('reset')+tr('백업 복원'),'secondary')}</div>
        ${btn('merge-file',icon('layers')+tr('백업 파일과 합치기'),'secondary wide','',blocked?'disabled':'')}
        <input type="file" id="json-file" accept=".json,application/json" hidden><p class="error" role="alert"></p>
        <p class="hint">${blocked?tr('자동 저장이 중지됐어요. 중요한 기록을 파일로 백업하세요.'):tr('현재 브라우저에만 저장되며 자동 동기화되지 않아요.')+' '+tr('파일의 기록과 합치거나 전체 복원으로 교체할 수 있어요. 휴대폰을 바꾸기 전에는 백업 파일을 받아 두세요.')}</p>
        ${btn('csv',icon('save')+tr('실천 내역 CSV 내보내기'),'secondary wide','',data.goals.length?'':'disabled')}
        ${btn('print',icon('printer')+tr('인쇄용 플래너 · PDF'),'secondary wide')}`}
      ${document.documentElement.dataset.offline?'<p class="hint" role="status" id="offline-note">'+esc(document.documentElement.dataset.offline)+'</p>':''}
      <h3>${tr('도움말')}</h3>
      ${btn('help',icon('info')+tr('하루한칸 이용 안내'),'secondary wide')}
      ${btn(s.demo?'exit':'demo',icon('play')+(s.demo?tr('체험 끝내기'):tr('미리 체험하기')),'secondary wide')}
      ${s.demo?'':btn('reset-all',icon('trash')+tr('이 브라우저의 모든 기록 삭제'),'plain danger wide')}
    </div>`;
  }
  function restoreUI(current,next){
    return `<div class="restore"><h3>${tr('불러올 기록을 확인하세요')}</h3>
      <dl><div><dt>${tr('현재 기록')}</dt><dd>${countInfo(current)}</dd></div><div><dt>${tr('백업 파일')}</dt><dd>${countInfo(next)}</dd></div></dl>
      <p class="hint">${tr('복원하면 현재 브라우저에 저장된 모든 목표와 회고, 화면 설정이 파일 내용으로 바뀝니다. 다른 기기와 자동으로 동기화되지 않습니다.')} ${tr('기존 임시글과 홈 맞춤 설정은 이 기기에 남습니다.')}</p>
      ${btn('backup',icon('save')+tr('현재 기록 먼저 백업'),'secondary wide')}
      ${btn('merge-preview',icon('layers')+tr('이 기기 기록을 유지한 채 합치기'),'secondary wide')}
      <div class="row-buttons">${btn('settings',tr('취소'))}${btn('apply-file',tr('복원하기'),'primary')}</div><p class="error" role="alert"></p></div>`;
  }
  return {themes,themeOf,applyTheme,parse,download,backup,csv,dump,ics,calendarForm,exportCalendar,settings,restoreUI};
})();
if(typeof module!=='undefined' && module.exports)module.exports=Records;
