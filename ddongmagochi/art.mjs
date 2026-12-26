// Small hand-drawn signs. No third-party icon font or runtime assets.
import {items} from './rules.mjs'
import {t} from './strings.mjs'
const glyphs={
  guide:'<path d="M16 8C12 5 8 5 3 6v20c5-1 9-1 13 2 4-3 8-3 13-2V6c-5-1-9-1-13 2Zm0 0v20M7 14h5m-2.5-2.5v5M20 13h5m-5 5h5"/>',
  qr:'<path d="M4 4h9v9H4zM19 4h9v9h-9zM4 19h9v9H4zM19 19h4v5h5m-9 4h1m8-9h.1M8 8h1m14 0h1M8 23h1" stroke-width="2.6"/>',
  globe:'<circle cx="16" cy="16" r="12"/><ellipse cx="16" cy="16" rx="5.5" ry="12"/><path d="M4 16h24M6 10h20M6 22h20"/>',
  options:'<path d="M5 9h5m6 0h11M5 23h12m6 0h4"/><circle cx="13" cy="9" r="4"/><circle cx="20" cy="23" r="4"/>',
  chat:'<path d="M5 20V9q0-4 5-4h12q5 0 5 5v17l-6-3H10q-5 0-5-4Z"/><path d="M11 14h.1m5 0h.1m5 0h.1" stroke-width="3.4"/>',
  help:'<circle cx="16" cy="16" r="12"/><path d="M12 12a4 4 0 1 1 6 3.5q-2 1-2 3M16 23h.1" stroke-width="2.8"/>',
  calendar:'<rect x="4" y="6" width="24" height="22" rx="5"/><path d="M4 13h24M10 4v5m12-5v5M11 20l4 4 6-7"/>',
  next:'<path d="m12 7 9 9-9 9" stroke-width="3"/>',
  back:'<path d="m14 6-10 10 10 10M4 16h24" stroke-width="2.5"/>',
  external:'<path d="M17 5h10v10m0-10L14 18M11 8H8q-3 0-3 3v12q0 4 4 4h13q3 0 3-4v-2"/>',
  check:'<path d="m5 17 7 7L27 8" stroke-width="4"/>',
  close:'<path d="m7 7 18 18M7 25 25 7" stroke-width="3"/>',
  pen:'<path d="m5 27 2-8L21 5q2-2 5 1t1 5L13 25Zm2-8 6 6M18 8l6 6"/>',
  heart:'<path d="M16 28C-6 14 6-2 16 8 26-2 38 14 16 28Z" fill="currentColor" stroke="currentColor"/>',
  SIP:'<path d="M6 9h20l-3 19H9z" fill="#f9fffe"/><path d="M8 16q4-2 8 0t8 0l-1.7 11H10z" fill="#6ac5e7" stroke="none"/><path d="m16 21 4-17 8-1M7 15q4-2 9 0t9 0"/>',
  WALK:'<path d="M4 20V10l6-3 6 7 10 4q3 1 3 6H5Z" fill="#ffb066"/><path d="M3 22q12 2 26 0v5H4z" fill="#fffbea"/><path d="m15 12-4 3m8 0-4 3M3 4l3 1M1 10h1"/>',
  RISE:'<circle cx="16" cy="6" r="4" fill="#fff5c9"/><path d="M11 22V16L3 8q0-4 4-2 9 12 18 0 4-2 4 2l-8 8v6z" fill="#9fc982"/><path d="M13 22 8 29m11-7 5 7" stroke-width="3"/>',
  EAT:'<path d="M19 12q-6-8-2-10l4 6q0-6 7-5l-4 6q7-2 6 2l-8 4" fill="#88bd72"/><path d="M3 28c-3-4 9-26 18-17s-14 20-18 17Z" fill="#ff9860"/><path d="m11 13 4 3M6 21l3 2m7-1 2 1"/>',
  EASE:'<path d="M5 11h12c7 0 7-8 2-8q-3 0-3 3M3 16h22q6 0 4-5-2-3-4 0M7 21h11c9 0 6 10 0 7q-2-1-1-3" stroke-width="2.5"/><path d="M3 25q0 5 8 4 0-6-8-8Z" fill="#c7eed5"/>',
  EXIT:'<path d="M6 27V6l13-3v24Z" fill="#fffaf2"/><path d="M3 27h19M14 15v2m7-1h9m-5-5 5 5-5 5" stroke-width="2.6"/>',
  guard:'<path d="m16 2 13 5c1 12-3 17-13 23C6 24 2 19 3 7Z" fill="#507fdc" stroke="#335ca9"/><path d="M16 22C4 14 11 6 16 12 21 6 28 14 16 22" stroke="none" fill="#fff"/>',
  gift:'<path fill="#ffa99a" d="M5 14h22v14H5zM3 9h26v7H3z"/><path fill="#ffda7c" d="M13 9h6v19h-6zM16 9C5 10 5 2 9 2q4 0 7 7 4-7 7-7c5 0 5 8-7 7Z"/>',
  film:'<path d="M4 12h24v15H4z" fill="#c6b8ec"/><path d="M3 8 26 3l1 5-23 5Z" fill="#fffbe9"/><path d="m7 7 4 4m3-5 4 3m2-4 4 3M14 17l6 3-6 3z" fill="#fff"/>',
  diary:'<rect x="5" y="4" width="21" height="24" rx="3" fill="#bce4c2"/><path d="M11 4v24M3 10h4m-4 6h4m-4 6h4"/><path d="M18 20c-7-5-3-10 0-6 3-4 8 1 0 6Z" fill="#fff6e4"/>',
  lock:'<rect x="7" y="14" width="18" height="14" rx="4"/><path d="M11 14V9a5 5 0 0 1 10 0v5M16 20v3"/>',
  arrow:'<path d="M16 3v18m-8-8 8 8 8-8M5 20v5q0 3 3 3h16q3 0 3-3v-5" stroke-width="2.5"/>',
  share:'<path d="M16 20V3m-6 6 6-6 6 6M10 14H6v14h20V14h-4"/>'
}
export function icon(key){
  return '<svg aria-hidden="true" viewBox="0 0 32 32">'+glyphs[key]+'</svg>'
}
const ornaments=[
  '<path fill="#ffe6a5" d="M44 44q-4 16-13 34-5 16 19 16t19-16Q58 60 56 44Z"/><path fill="#ffab37" d="M7 51Q21 4 50 6t43 45q-43 12-86 0Z"/><g fill="#fff1bf" stroke="none"><circle cx="44" cy="22" r="8"/><circle cx="70" cy="34" r="6"/><circle cx="24" cy="41" r="5"/></g><path d="M46 75q4 5 8 0M41 70h.5m17 0h.5"/>',
  '<path fill="#78bd85" d="M48 59Q6 62 3 26q39-1 45 33ZM50 51Q23 19 52 3Q84 23 50 51ZM52 55Q63 20 96 24 94 61 52 55Z"/><path fill="#ee9766" d="M24 56h52l-7 37H31z"/><rect x="18" y="51" width="64" height="13" rx="5" fill="#ffc87c"/><path d="M46 81q4 4 8 0m-15-5h.2m21 0h.2"/>',
  '<circle fill="#ffa27c" cx="50" cy="50" r="39"/><path fill="#fff09d" d="M20 58a30 30 0 0 1 60 0Z"/><path d="M9 58h82M34 68h32M43 76h14" stroke="#88552e"/>',
  '<g><path fill="#e47b55" d="M12 63h74v29H12q-12-14 0-29Z"/><path fill="#fff0ca" d="M20 69h68v16H20q-9-8 0-16Z"/><path fill="#83b788" d="M93 39H24v24h69q7-12 0-24Z"/><path fill="#fff0ca" d="M19 44h61v13H19Z"/><path fill="#eab547" d="M11 19h72v20H11Q2 28 11 19Z"/><path d="m22 26 49 1M16 77h41"/></g>',
  '<path d="M5 9Q52 46 95 9M18 19v21m32-11v31m32-41v21"/><g fill="#ffda64">'+[[-32,-15],[0,5],[32,-15]].map(([x,y])=>'<path transform="translate('+x+' '+y+')" d="m50 50 6 10 12 2-9 9 3 12-12-5-12 5 3-12-9-9 12-2Z"/>').join('')+'</g>',
  '<circle fill="#475583" cx="50" cy="50" r="43"/><path fill="#ffe380" d="M53 18a33 33 0 1 0 28 42Q39 62 53 18Z"/><path d="M71 23v17m-8-8h17" stroke="#fff"/>',
  '<path fill="#c8edf4" d="M19 20h62C119 79 83 94 50 94S-19 79 19 20Z"/><path fill="#6ec7df" d="M9 43q21-7 41 0t41 0C117 114-17 107 9 43Z"/><path fill="#fff" d="M16 11h68v10H16Z"/><path fill="#ff9458" d="M23 62q14-24 41-5l14-10v30l-14-9Q37 83 23 62Z"/><circle cx="36" cy="60" r="2"/><circle cx="60" cy="35" r="4" fill="white"/>',
  '<circle fill="#b07348" cx="50" cy="50" r="46"/><circle fill="#fff4d9" cx="50" cy="50" r="38"/><path d="M50 22v29l20 12M20 50h2m56 0h2M50 79v2" stroke-width="6"/>',
  '<path fill="#b97c4c" d="M16 88Q0 57 9 31L8 9l22 11q20-8 40 0L92 9l-1 22q9 26-7 57Z"/><path fill="#ffdc97" d="M24 90q10-56 26-29 16-27 26 29Z"/><circle cx="31" cy="42" r="18" fill="#fff8e9"/><circle cx="69" cy="42" r="18" fill="#fff8e9"/><path fill="#ffa53c" d="m42 56 8 12 8-12Z"/><path d="M31 42h.1m38 0h.1" stroke-width="10"/>',
  '<path d="M1 34Q55 65 99 34" stroke-width="2.3"/><path fill="#fa8a77" d="M4 36l6 24 13-16z"/><path fill="#8bc9bd" d="m28 46 8 24 10-21z"/><path fill="#ffcf59" d="m53 49 10 21 8-24z"/><path fill="#92b4e8" d="m77 44 12 16 7-24z"/>',
  '<circle fill="#c0a1e8" cx="51" cy="50" r="30"/><path fill="#ffdf8a" d="M23 40C-29 104 121 55 75 28Q129 37 65 64T23 40Z"/><path d="M47 44q6 6 10-1m-18-4h.5M60 35h.5"/>',
  '<path fill="#fec04a" d="M10 7h29v34h46q0 22-26 32l11 19H25l8-22q-17-6-17-29h-6Z"/><path fill="#ffea8a" d="M10 6h29v8H10ZM25 38h65v10H25Z"/><path d="M37 55q4 8 14 9M20 24h6" stroke="#fff6ca" stroke-width="5"/>'
]
export function badge(i){
  return '<svg class="gift-art" aria-hidden="true" viewBox="0 0 100 100">'+ornaments[i]+'</svg>'
}
// Positions in the 1536 x 1024 background, measured as percentages.
const spots=[
 [74.9,40.8,10],[9.6,65,11.6],[14.6,33.8,20],[92,77,10.8],[75.5,14,15],[14.6,33.8,20],
 [14,82,10.5],[32.5,19,8.25],[83.4,40.7,8.6],[28.7,3.7,18],[61.7,21.5,8.5],[80.7,78,11.5]
]
export function scenery(flags){
  let elements='',controls=''
  for(const [i,k] of items.entries())if(flags&(1<<i)){
    const [x,y,w]=spots[i]
    const attr='style="left:'+x+'%;top:'+y+'%;width:'+w+'%"'
    const window=i===2||i===5
    elements+='<div class="object item-'+k+'" '+attr+'>'+(window?'<b></b>':badge(i))+'</div>'
    controls+='<button data-toy="'+i+'" aria-label="'+t('g'+i)+'" '+attr+'></button>'
  }
  return {elements,controls}
}
export const toyJokes=[
 '버섯이 전구 자격증을 땄어. 먹지는 마.',
 '얘도 나처럼 쑥쑥 커. 쑥은 아니고.',
 '해가 먼저 퇴근했어. 부럽다.',
 '내 논문이야. 베개로 쓰면 수면 효과가 아주 좋아.',
 '별 다섯 개 달라고 했는데 배송 중에 두 개 빠졌어.',
 '달님이 내 안경에 보증금을 내고 살아.',
 '붕어 조교가 방금 출석을 까먹었어. 세 번째야.',
 '시계가 칼퇴하래. 오늘도 아주 정확해.',
 '부엉 교수님, 눈 감아 보세요. 저도 좀 쉬게.',
 '깃발이 박수 치는 중이야. 바람 좀 불어 줘.',
 '방귀가 중력권을 벗어났어. 창문 닫아!',
 '황금 변기야. 앉지 마. 시상식 중이거든.'
]
