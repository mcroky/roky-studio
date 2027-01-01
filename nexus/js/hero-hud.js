'use strict';
// Contextual bindings live on the two existing palms. Left always returns to
// guard before the next boss windup. Words and shapes accompany the colors.
const heroHud=(()=>{
  const P=parryCore,H=heroCore;
  function create({s,find,live,call,guard,hit,tell,put,playback,footer}){
    const left=guard.querySelector('b'),right=hit.querySelector('b');
    const help=find('.fist-help span');
    const blade=document.createElement('img');
    blade.alt='';blade.draggable=false;
    guard.prepend(blade);
    const gauge=document.createElement('aside');
    gauge.className='relic-track';gauge.hidden=true;
    gauge.innerHTML='<i></i><b></b>';
    call.querySelector('div').before(gauge);
    const dial=gauge.querySelector('b');
    let prior='',padUsed=false,weapon=-1;
    function inputs(pad){
      const touch=matchMedia('(pointer:coarse)').matches||innerWidth<740;
      return {touch:touch&&!pad,attack:pad?'A':touch?'공격':'J',special:pad?'LB':touch?'왼쪽 버튼':'Space'};
    }
    function labels(pad,mode,id,label){
      const changed=prior!==mode+id+label||padUsed!==pad;
      if(changed){
        padUsed=pad;prior=mode+id+label;
        live.dataset.relic=mode;
        if(id>=0&&weapon!==id){
          weapon=id;
          blade.src=artURL('relic-'+id);
          live.style.setProperty('--relic',P.heroes[id].color);
        }
        const hint=mode==='cast'?'한 번 더 눌러 전환':mode==='choose'?H.weapons[id].how:mode==='trial'?'영웅 기술':pad?'LB 버튼으로 막기':'우클릭으로 막기';
        put(help,hint);
        guard.title=label?P.heroes[id].name+' · '+(mode==='cast'?H.variants[id].desc:H.weapons[id].how):'';
        if(label){
          put(left,label);
          guard.dataset.verb=label;
          guard.setAttribute('aria-label',guard.title+' · '+label+' · '+(pad?'LB':'Space'));
        }else if(!s.eclipse){
          put(left,'막기');guard.dataset.verb='막기';
          guard.setAttribute('aria-label','막기 · 스페이스 또는 오른쪽 클릭');
        }
        if(mode!=='trial'&&!s.eclipse&&hit.dataset.verb){
          delete hit.dataset.verb;
          hit.setAttribute('aria-label','공격 · J 또는 왼쪽 클릭');
        }
      }
    }
    function aim(t,w,now){
      const width=t.id===2?w.time:w.hold||w.max+.22;
      gauge.style.setProperty('--a',((w.min||0)/width*100)+'%');
      gauge.style.setProperty('--b',((w.max||width)/width*100)+'%');
      dial.style.left=Math.min(100,now.age/width*100)+'%';
      gauge.classList.toggle('on',now.ready||t.id===1);
    }
    function update(pad,summary){
      const h=s.arsenal,free=H.available(s),f=s.outcome?'':s.flow;
      const t=h.trial,cast=f==='cast',trial=f==='technique';
      const id=trial?t.id:cast?s.eclipse.cast:free?s.team[H.next(s)]:-1;
      const mode=trial?'trial':cast&&!h.branch?'cast':free?'choose':f==='union'?'union':'';
      const label=mode==='cast'?'전환':free?H.weapons[id].short:trial&&id===3?'왼쪽':'';
      labels(pad,mode,id,label);
      live.classList.toggle('union-lit',h.primed&&f==='open');
      live.classList.toggle('relic-left',trial&&id===3&&t.side<0);
      live.classList.toggle('relic-right',trial&&(id!==3||t.side>0));
      live.classList.toggle('enhanced-art',cast&&h.branch);
      const aiming=trial&&(id===1||id===2||id===4||id===5&&t.step>0);
      if(gauge.hidden===aiming)gauge.hidden=!aiming;
      if(!f){
        if(!s.drill)put(footer,summary);
        return false;
      }
      if(h.lab&&free&&!s.slots.length&&s.eclipse.energy===100){
        const w=H.weapons[id],input=inputs(pad);
        tell('relic',P.heroes[id].name+' · '+w.move+' 연습',input.touch?'왼쪽 '+w.short+' 누르기':w.short+' 버튼 또는 '+input.special,
          w.how+'  /  초상화는 필살기');
        put(footer,'필살기 전환 · 같은 초상화 두 번');
        return true;
      }
      if(f==='open'&&h.primed)summary='진 · '+s.combo.name+' 준비';
      if((f==='swing'||f==='rebound'||f==='recover')&&!s.drill){
        const buffs=[];
        if(h.lightning)buffs.push('낙뢰 ×'+h.lightning.left);
        if(h.ember)buffs.push('불씨 +300');
        if(h.riposte||h.reflect)buffs.push('반사 ×'+((h.riposte?1:0)+(h.reflect?.left||0)));
        if(h.first)buffs.push('첫 타 +'+h.first);
        if(h.imbue)buffs.push((h.imbue.hp?'흡혈':'추가타')+' ×'+h.imbue.left);
        if(h.extension)buffs.push('반격 +'+h.extension+'초');
        if(buffs.length)summary=buffs.slice(0,2).join(' · ');
      }
      if(trial){
        const w=H.weapons[id],input=inputs(pad),now=H.clock(s);
        const key=input.attack;
        const low=id===3&&t.side<0;
        let title='',hint=w.how,verb='공격';
        switch(id){
          case 0:
            title='연타!  '+t.step+' / 3';hint=key+' 빠르게 세 번';verb='연타';break;
          case 1:
            title=t.down===null?'공격 꾹!':'계속 누르세요';
            hint='꽃이 피면 체력 +9';verb='꾹';
            aim(t,w,now);break;
          case 2:
            title=now.ready?'지금 공격!':now.late?'지나갔어요':'금빛을 기다려요';
            hint=key+' 한 번으로 시간 정지';aim(t,w,now);break;
          case 3:
            title=(low?'← 왼쪽':'오른쪽 →')+'  '+(t.step+1)+'/2';
            hint=t.until>s.time?'반대쪽 버튼을 누르세요':input.touch?'빛나는 버튼 두 번 교차':t.step?(low?input.special:key)+' 마지막 한 번':(low?input.special:key)+'  →  '+(low?key:input.special);
            verb='오른쪽';break;
          case 4:
            title=t.down===null?'공격 꾹!':now.ready?'지금 떼세요!':now.late?'너무 늦었어요':'당기는 중';
            hint='금빛에 손 떼기 · 보호막 +9';verb=now.ready?'떼기':'꾹';aim(t,w,now);break;
          case 5:
            title=!t.step?'공격으로 띄우기':now.ready?'한 번 더!':now.late?'너무 늦었어요':'기다려요';
            hint=input.touch?'금빛에 두 번째 공격':key+' · 금빛에 두 번째 공격';verb=t.step?'베기':'띄우기';
            if(t.step)aim(t,w,now);break;
        }
        put(right,verb);
        if(hit.dataset.verb!==verb||hit.getAttribute('aria-label')!==w.how+' · '+verb){
          hit.setAttribute('aria-label',w.how+' · '+verb);
          hit.dataset.verb=verb;
        }
        put(footer,w.reward);
        tell(now.ready?'gold':'relic',P.heroes[id].name+' · '+w.move,title,hint,s.left/s.span);
        return true;
      }
      if(f==='union'){
        const u=h.union,plan=H.unions[u.key];
        put(footer,'추가 피해  +'+u.value);
        tell('gold','진 연합기  ·  '+u.step+' / '+plan.beats.length,plan.name,plan.desc,s.left/s.span);
        return true;
      }
      if(cast){
        const a=H.art(s),alt=H.variants[id];
        const hint=h.branch||playback?a.cue||a.desc:inputs(pad).special+' → '+alt.name;
        tell('eclipse',P.heroes[id].name+(h.branch?' · 전환 필살기':' · 필살기'),a.name,hint,1-s.left/s.span);
        put(footer,h.branch?alt.cue:'전환 시 '+alt.cue);
        return true;
      }
      if(!s.drill)put(footer,summary);
      return false;
    }
    function hint(pad,original,remaining){
      const h=s.arsenal;
      if(h.last?.until>s.time)return h.last.success?H.weapons[h.last.id].move+' 성공 · 진 연합기 준비':H.advice(h.last)+' · 계속 공격!';
      if(h.primed)return remaining===1?'마지막 공격으로 진 연합기!':'진 · '+s.combo.name+' 준비';
      if(!H.available(s)||s.slots.length||!remaining)return original;
      const {special,attack,touch}=inputs(pad),id=s.team[H.next(s)];
      return touch?'공격 또는 왼쪽 '+H.weapons[id].short+' 버튼':attack+' 공격  /  '+special+' '+H.weapons[id].move;
    }
    return {update,hint};
  }
  return {create};
})();
