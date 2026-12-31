const Kit=(()=>{
  const {tr}=Year;
  const p={
    expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',shrink:'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5',
    gift:'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8Q10 1 6 3C3 5 6 8 12 8ZM12 8q2-7 6-5c3 2 0 5-6 5Z',
    swap:'M3 7h17m-4-4 4 4-4 4M21 17H4l4-4m-4 4 4 4',
    phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 18h4',
    upload:'M12 15V3m-4 4 4-4 4 4M8 10H4v11h16V10h-4',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q9 10 0 20-9-10 0-20',
    more:'M12 5v.1M12 12v.1M12 19v.1',
    bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',
    layers:'M3 7l9-4.5L21 7l-9 4.5L3 7Zm0 5 9 4.5 9-4.5M3 17l9 4.5 9-4.5',
    filter:'M3 6h5m4 0h9M3 17h10m4 0h4M8 3h4v6H8zM13 14h4v6h-4z',
    sparkle:'M11 4q1.5 7.5 8 9-6.5 1.5-8 9-1.5-7.5-8-9 6.5-1.5 8-9ZM19 2v6m-3-3h6',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    people:'M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 21a8 7 0 0 1 16 0M18 4q6 3 1 7m0 4q3 1 3 6',
    link:'M14 7l2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0M10 17l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M8 16l8-8',
    leaf:'M4 19Q0 5 20 3q3 18-14 16M3 22l12-12',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    moon:'M21 14.5A9.8 9.8 0 0 1 9.5 3 9.5 9.5 0 1 0 21 14.5Z',
    arrow:'M4 12h16m-6-6 6 6-6 6',
    list:'M5 6h14M5 12h14M5 18h14',
    upward:'m6 15 6-6 6 6',
    up:'M5 19 19 5M6 5h13v13',
    back:'m15 6-6 6 6 6', next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',
    close:'M6 6l12 12m-12 0L18 6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
    check:'m4 12 5 5L20 6',
    home:'m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
    goals:'M21.5 10.5a9.5 9.5 0 1 1-8-8m3.5 9.5a5 5 0 1 1-5-5m0 5 5-5V4l3-3v3h3l-3 3h-3',
    explore:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0Zm-5-5-3 7-7 3 3-7z',
    calendar:'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM3 10h18M8 3v4m8-4v4M7.5 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
    growth:'M3 20h18M5 16v-5m7 5V4m7 12V8',
    settings:'M10 2h4l.6 2.5 2.3 1.3 2.5-.6 2 3.6-1.8 1.9v2.6l1.8 1.9-2 3.6-2.5-.6-2.3 1.3L14 22h-4l-.6-2.5-2.3-1.3-2.5.6-2-3.6 1.8-1.9v-2.6L2.6 8.8l2-3.6 2.5.6 2.3-1.3zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z',
    play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 8l6 4-6 4Z',
    pause:'M8 5v14m8-14v14',
    timer:'M21 14a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 1v4M9 1h6m4 6 2-2m-9 9 3-4',
    edit:'M15 5 19 9M5 15 17 3a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L9 19l-5 1zM13 20h8',
    copy:'M9 9h12v12H9zM6 15H3V3h12v3',
    trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
    box:'M3 4h18v5H3ZM5 9v11h14V9m-9 4h4',
    reset:'M3 5v5h5M3.5 9.5A9 9 0 1 1 5 18',
    time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
    fire:'M13 2c-1 6 5 7 4 11 1.5-.4 2.3-2 2.5-3.3C25 23 5 27 4 15c0-4 2-6 4-8 0 2 .5 3.5 1.5 4C9 8 12 6 13 2Z',
    medal:'M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0ZM7.5 14 6 22l6-3 6 3-1.5-8M10 9l1.5 1.5L14 8',
    flag:'M5 21V3c6-4 8 4 15 0v10c-7 4-9-4-15 0',
    mountain:'M2 19 10 5l5 9 3-5 5 10zM7 10l2 2 2-2 3 2M16 4h.1',
    save:'M12 2v14m-5-5 5 5 5-5M4 16v4h16v-4',
    note:'M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4m4-9h5m-5 4h4',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.2',
    share:'M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 11l8-5m-8 7 8 5',
    printer:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zm11-3h.1',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
    eye:'M2 12q10-15 20 0-10 15-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    star:'m12 2 3.2 6.5 7.2 1-5.2 5.1 1.2 7.1L12 18.3l-6.4 3.4 1.2-7.1-5.2-5.1 7.2-1Z'
  };
  const icon=(n)=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${p[n]}"/></svg>`;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const btn=(act,html,cls='secondary',val='',extra='')=>`<button type="button" data-act="${act}" data-v="${esc(val)}" class="${cls}" ${extra}>${html}</button>`;
  const ib=(act,n,title,val='',extra='')=>btn(act,icon(n),'icon',val,'title="'+esc(title)+'" aria-label="'+esc(title)+'" '+extra);
  const link=(hash,text,cls='link')=>`<a class="${cls}" href="#${hash}">${text}${icon('next')}</a>`;
  const vars=cat=>`--color:${Year.cats[cat][2]};--wash:${Year.cats[cat][3]}`;
  const art=cat=>`<span class="art" aria-hidden="true" style="--x:${cat%4*100/3}%;--y:${cat<4?0:100}%"></span>`;
  const box=cat=>`<span class="artbox" style="${vars(cat)}">${art(cat)}</span>`;
  const title=(text,right='',cls='')=>`<div class="section-heading ${cls}"><h2>${text}</h2>${right}</div>`;
  const head=(text,sub='',extra='')=>`<div class="page-head"><div><h1>${text}</h1>${sub?'<p>'+sub+'</p>':''}</div>${extra}</div>`;
  const empty=(name,text,body,act='')=>`<div class="empty">${icon(name)}<h3>${text}</h3><p>${body}</p>${act}</div>`;
  const indicate=(n,max)=>`<div class="bar" role="progressbar" aria-label="${tr('실천율')}" aria-valuenow="${Math.round(n*100/(max||1))}"><span style="width:${Math.min(n/(max||1)*100,100)}%"></span></div>`;
  const ring=(n,max,label)=>`<div class="ring"><svg viewBox="0 0 112 112" aria-hidden="true"><circle fill="none" stroke-width="9" stroke="var(--track,#e2eee8)" cx="56" cy="56" r="49"/><circle fill="none" stroke-width="9" stroke="currentColor" cx="56" cy="56" r="49" stroke-dasharray="${max&&n?n/max*307.88:0} 309" stroke-linecap="${n?'round':'butt'}" transform="rotate(-90 56 56)"/></svg><div>${label}</div></div>`;
  const add=(label=tr('목표 추가'))=>btn('add',icon('plus')+label,'primary');
  const weekly=(g)=>Year.weekNames(g.week)+(g.unit?' · '+Year.value(g.amount)+esc(g.unit):'');
  return {icon,esc,btn,ib,link,art,vars,box,title,head,empty,indicate,ring,add,weekly};
})();
