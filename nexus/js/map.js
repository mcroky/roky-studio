const artURL=name=>window.nexusArt?.[name] || `assets/art/${name}.webp`;
// Coordinates are percentages of the chart. The narrow layout keeps all six
// worlds in reach above the planet details on a phone.
const starChart = (() => {
  const desktop = [[49,46,18.5],[22,71,12],[19,35,11.4],[65,19,13],[65,76,10.7],[85,50,12.8]];
  const narrow = [[50,46,23],[17,68,15],[17,25,14],[67,17,16],[65,76,13],[85,46,15.5]];
  const short = [[50,42,21],[16,67,15],[17,20,14],[71,12,16],[66,75,13],[85,46,15.5]];
  const square = [[49,44,20],[18,67,14],[18,30,13.5],[68,16,15],[62,71,12],[85,44,14.5]];
  const routes = [
    [0,1,0,7], [0,2,1,-7], [0,3,4,2], [0,4,5,0], [0,5,0,-6],
    [1,2,-9,0], [2,3,0,-12], [3,5,7,-2], [5,4,5,4], [4,1,0,6]
  ];
  let host, plane, coords, watch, controller;
  let zoom=1, x=0, y=0;
  const clamp=(n,min,max)=>Math.min(max,Math.max(n,min));
  const sight = `<span class="sight">
      <svg width="100%" height="100%" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="83" opacity=".8" stroke-width="1"/>
        <circle cx="100" cy="100" r="89" stroke-opacity=".54" stroke-width=".6" stroke-dasharray="1 4"/>
        <g class="scanner"><circle cx="100" cy="100" r="92" stroke-opacity=".21" stroke-width=".75"/>
          <circle cx="100" cy="100" r="92" stroke-dasharray="48 37 6 53.51" stroke-width="1.7"/>
        </g>
        <path d="M100 2v10m0 176v10M2 100h10m176 0h10" stroke-width="1.25"/>
        <path d="M96 8h8l-4 6ZM96 192h8l-4-6ZM8 96v8l6-4ZM192 96v8l-6-4Z" fill="currentColor" stroke="none"/>
      </svg>
    </span>`;
  const rings = `<svg aria-hidden="true" class="saturn" viewBox="0 0 200 200" fill="none">
      <ellipse cx="100" cy="100" rx="91" ry="19" stroke="currentColor" stroke-width=".7" opacity=".72"/>
      <ellipse cx="100" cy="100" rx="82" ry="16.8" stroke="currentColor" stroke-width="3.4" opacity=".3"/>
      <ellipse cx="100" cy="100" rx="74" ry="15" stroke="currentColor" stroke-width="1" opacity=".67"/>
    </svg>`;

  function chartMarkup() {
    return `<div class="viewport" role="group" aria-label="평행 지구 선택">
      <div class="plane">
        <svg class="paths" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true"></svg>
        ${lore.worlds.map(w=>`<button type="button" class="planet" data-action="select" data-id="${w.id}" style="--hue:${w.color}" aria-label="${w.name}, 지구 ${w.code}, ${lore.statuses[w.status]}">
          <span class="orb">
            ${w.id===3?rings:''}
            <img class="sphere" src="${artURL('globe-'+w.id)}" alt="" draggable="false">
            ${w.id===3?'<span class="front">'+rings+'</span>':''}
            ${sight}
            <span class="rq-pin" aria-hidden="true" ${w.id===puzzle.today()%6?'':'hidden'}>${icon('mail',14)}</span>
          </span>
          <span class="planet-label"><strong><i class="dot state-${w.status}"></i>${w.name}</strong><small>EARTH-${w.code}</small></span>
        </button>`).join('')}
      </div>
    </div>`;
  }

  function positionWorlds() {
    const compact=host.clientWidth<615 || host.clientHeight<400;
    let next=desktop;
    if(compact)next=host.clientHeight<400?short:narrow;
    if(host.clientHeight<660 && host.clientWidth<770 && window.innerWidth>880)next=square;
    if (coords===next) { applyZoom(); return; }
    coords=next;
    host.classList.toggle('narrow',compact);
    plane.querySelectorAll('.planet').forEach((p,i)=>{
      const [left,top,size]=coords[i];
      p.style.cssText += `;left:${left}%;top:${top}%;--diameter:${size};`;
    });
    const paths=routes.map(([a,b,bx,by],i)=>{
      const [x1,y1]=coords[a], [x2,y2]=coords[b];
      const d=`M ${x1*10} ${y1*8} Q ${((x1+x2)/2+bx)*10} ${((y1+y2)/2+by)*8} ${x2*10} ${y2*8}`;
      return `<path class="path-${i}" d="${d}" data-a="${a}" data-b="${b}" />
        <g class="signal" data-a="${a}" data-b="${b}"><circle r="2.2" fill="currentColor"/><circle r="6" stroke="currentColor" opacity=".35" stroke-width="1" fill="none"/><animateMotion path="${d}" dur="${17+i*2}s" begin="-${i*7.1+5}s" repeatCount="indefinite"/></g>`;
    }).join('');
    plane.querySelector('.paths').innerHTML=`<g class="orbit-paths">
      <ellipse cx="490" cy="368" rx="631" ry="291" transform="rotate(-21 490 368)"/>
      <ellipse cx="490" cy="368" rx="554" ry="392" transform="rotate(28 490 368)"/>
      <ellipse cx="490" cy="368" rx="486" ry="327" transform="rotate(-21 490 368)"/>
      <ellipse cx="490" cy="368" rx="327" ry="243" transform="rotate(19 490 368)"/>
    </g>${paths}`;
    updatePaths();
    setZoom(1);
  }
  function updatePaths() {
    const active=plane.querySelector('.planet.active')?.dataset.id;
    plane.querySelectorAll('[data-a]').forEach(el => {
      el.classList.toggle('lit',el.dataset.a===active || el.dataset.b===active);
    });
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) plane.querySelector('.paths').pauseAnimations?.();
  }
  function markVisited(ids) {
    plane.querySelectorAll('.planet').forEach((p,i)=>{
      p.classList.toggle('visited',ids.includes(i));
      const w=lore.worlds[i];
      p.setAttribute('aria-label',w.name+', 지구 '+w.code+', '+lore.statuses[w.status]+(ids.includes(i)?', 단서 수집 완료':''));
    });
  }
  function select(id,focus=false) {
    plane.querySelectorAll('.planet').forEach((p,i)=>{
      p.classList.toggle('active',i===id);
      p.setAttribute('aria-pressed',i===id);
    });
    updatePaths();
    if(focus && zoom>1) {
      x=(.5-coords[id][0]/100)*zoom*host.clientWidth;
      y=(.5-coords[id][1]/100)*zoom*host.clientHeight;
      applyZoom();
    }
  }
  function filter(status) {
    plane.querySelectorAll('.planet').forEach((p,i) => {
      p.classList.toggle('muted',status!==null && lore.worlds[i].status!==status);
    });
  }
  function applyZoom() {
    const factor=Math.max(0,(zoom-1)/2);
    x=clamp(x,-host.clientWidth*factor,host.clientWidth*factor);
    y=clamp(y,-host.clientHeight*factor,host.clientHeight*factor);
    plane.style.transform=`translate3d(${x}px,${y}px,0) scale(${zoom})`;
    host.classList.toggle('can-pan',zoom>1);
    document.querySelector('#zoom-value').textContent=Math.round(zoom*100)+'%';
    document.querySelector('[data-action="minus"]').disabled=zoom<=.75;
    document.querySelector('[data-action="plus"]').disabled=zoom>=2.5;
  }
  function setZoom(value,px=0,py=0) {
    const next=clamp(value,.75,2.5);
    x=px+(x-px)*next/zoom;
    y=py+(y-py)*next/zoom;
    zoom=next;
    applyZoom();
  }
  function adjust(delta) {
    const next=delta?Math.round((zoom+delta)*4)/4:1;
    const active=plane.querySelector('.planet.active');
    if(next>zoom && active) {
      const [u,v]=coords[Number(active.dataset.id)];
      setZoom(next);
      x=(.5-u/100)*zoom*host.clientWidth;
      y=(.5-v/100)*zoom*host.clientHeight;
      applyZoom();
    } else setZoom(next);
  }
  function unmount() {
    watch?.disconnect();
    controller?.abort();
    coords=null;
    plane=host=null;
    zoom=1; x=y=0;
  }
  function mount() {
    host=document.querySelector('.viewport');
    plane=host.querySelector('.plane');
    controller=new AbortController();
    const on=(type,cb)=>host.addEventListener(type,cb,{signal:controller.signal,passive:false});
    watch=new ResizeObserver(positionWorlds);
    watch.observe(host);
    positionWorlds();

    const pointers=new Map();
    let last=null,dragged=false,hold=null;
    const dist=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
    on('pointerdown',e=>{
      if(e.button!==0) return;
      const pos={x:e.clientX,y:e.clientY};
      pointers.set(e.pointerId,pos);
      if(pointers.size===1) {last=pos;dragged=false;}
      if(pointers.size===2) hold={dist:dist(),zoom};
    });
    on('pointermove',e=>{
      if(!pointers.has(e.pointerId))return;
      const pos={x:e.clientX,y:e.clientY};
      pointers.set(e.pointerId,pos);
      if(pointers.size===2 && hold){
        dragged=true;
        setZoom(hold.zoom*dist()/Math.max(1,hold.dist));
      }else if(last && zoom>1){
        if(!dragged && Math.hypot(pos.x-last.x,pos.y-last.y)<5)return;
        host.setPointerCapture(e.pointerId);
        dragged=true;
        host.classList.add('panning');
        x+=pos.x-last.x; y+=pos.y-last.y;
        last=pos;applyZoom();
      }
    });
    const end=e=>{
      pointers.delete(e.pointerId);
      last=hold=null;
      host.classList.remove('panning');
    };
    on('pointerup',end);on('pointercancel',end);on('pointerleave',end);
    host.addEventListener('click',e=>{
      if(dragged && e.detail>0) {e.stopPropagation();dragged=false;}
    },{capture:true,signal:controller.signal});
    on('wheel',e=>{
      if(e.ctrlKey || e.metaKey || window.innerWidth<=880 || !e.deltaY)return;
      e.preventDefault();
      const rect=host.getBoundingClientRect();
      setZoom(Math.round((zoom-Math.sign(e.deltaY)*.1)*100)/100,e.clientX-rect.x-rect.width/2,e.clientY-rect.y-rect.height/2);
    });
  }
  return {chartMarkup,mount,unmount,select,filter,adjust,markVisited};
})();
