'use strict';
// Only released lines are requested. Other dialogue remains fully captioned.
const voiceIndex=new Set([
  '0.reply0','0.reply1','0.find','0.vow','0.last','0.counter','0.phase','0.ask','0.back0','0.back1','0.warn','0.after','0.threat','0.air','h0.entrance','h0.rage',
  '1.reply0','1.reply1','1.find','1.vow','1.last','1.counter','1.phase','1.threat','1.air','h1.entrance','h1.rage',
  '2.reply0','2.reply1','2.find','2.vow','2.last','2.counter','2.phase','2.ask','2.back0','2.back1','2.warn','2.after','2.threat','2.air','h2.entrance','h2.rage',
  '3.reply0','3.reply1','3.find','3.vow','3.last','3.counter','3.phase','3.ask','3.back0','3.back1','3.warn','3.after','3.threat','3.air','h3.entrance','h3.rage',
  '4.reply0','4.reply1','4.find','4.vow','4.last','4.counter','4.phase','4.ask','4.back0','4.back1','4.warn','4.after','4.threat','4.air','h4.entrance','h4.rage',
  '5.reply0','5.reply1','5.find','5.vow','5.last','5.counter','5.phase','5.ask','5.back0','5.back1','5.warn','5.after','5.air',
  '6.reply0','6.reply1','6.counter','6.relay','6.ask','6.father','6.entrance','6.rage','6.back0','6.back1','6.home','6.air'
]);
const bossLines={
  "6.entrance": "승차권을 내시죠.",
  "6.rage": "전원 하차!",
  "h0.entrance": "내 검을 넘어 봐.",
  "h0.rage": "날을 세워라!",
  "h1.entrance": "정오를 알린다.",
  "h1.rage": "종은 두 번 울린다!",
  "h2.entrance": "닻은 내가 쥐었어.",
  "h2.rage": "해구가 열린다!",
  "h3.entrance": "네 꿈을 내게 줘.",
  "h3.rage": "어느 쪽이 진짜일까?",
  "h4.entrance": "새벽을 불태워라!",
  "h4.rage": "잿더미에서 다시!"
};
