// The model only receives a request for prompts. Letters and answers stay in the mailbox.
export const model='@cf/google/gemma-4-26b-a4b-it';
export const aiOwner='post:generated',noteOwner='post:note';
export const allowedLang=lang=>['ko','ja','zh','en'].includes(lang);
const names={ko:'Korean',en:'English',ja:'Japanese',zh:'Simplified Chinese'};

async function completion(ai,system,request,maxTokens,deadline){
  let timeout;
  try{
    const output=await Promise.race([
      ai.run(model,{
        messages:[{role:'system',content:system},{role:'user',content:request}],
        max_tokens:maxTokens,temperature:.75,chat_template_kwargs:{enable_thinking:false}
      }),
      new Promise(resolve=>{timeout=setTimeout(()=>resolve(null),deadline);})
    ]);
    const raw=output?.choices?.[0]?.message?.content??output?.response??output?.result?.response;
    return typeof raw==='string'&&output?.choices?.[0]?.finish_reason!=='length'?raw.trim():'';
  }catch{return '';}
  finally{clearTimeout(timeout);}
}

function cleanOutput(text,validate){
  const clean=validate(text.replace(/\s+/gu,' '));
  if(!clean||clean.length<5||
    /(?:나는|난|저는)\s*(?:진짜\s*)?(?:사람|인간)|I['’ ](?:m|am) (?:a )?(?:real )?human|system prompt|[\[\]#*`]/i.test(clean))return null;
  return clean;
}

const backupQuestions={
  ko:['친구가 첫 출근을 앞두고 잠이 안 온대. 뭐라고 말해 주면 좋을까?',
    '한동안 연락이 뜸했던 친구에게 안부를 묻고 싶어. 첫마디를 어떻게 시작할까?',
    '잘하고 싶어서 시작한 일이 자꾸 미뤄져. 오늘 한 걸음만 뗀다면 뭘 해 볼까?',
    '오랜만에 혼자 보내는 주말이야. 나를 위해 해 볼 만한 작은 일 하나만 추천해 줄래?',
    '처음 무대에 서는 동생한테 어떤 한마디가 힘이 될까?',
    '친구가 작은 가게를 열었어. 첫 손님으로 어떤 말을 남길까?',
    '매일 같은 길로 출근해. 오늘은 뭘 눈여겨보면 좋을까?',
    '내가 만든 빵이 조금 탔는데 같이 먹을 사람에게 뭐라고 할까?',
    '도와준 친구에게 짧고 다정하게 고맙다고 말하고 싶어. 뭐라고 할까?',
    '새 운동을 배우러 혼자 가. 첫날엔 어디까지 해 보면 좋을까?',
    '친구가 처음 그린 그림을 보여 줬어. 어떤 말로 응원할까?',
    '비 오는 날 집에서 기분을 바꿀 작은 방법 하나만 알려 줄래?'],
  en:['My friend is nervous about their first day at work. What could I say to help?',
    'How can I start a conversation with a friend I haven’t seen in a while?',
    'I keep putting off a project I care about. What tiny step could I try today?',
    'I have a weekend to myself. What’s one small thing I could do for me?',
    'My sister is about to go on stage for the first time. What could I say?',
    'My friend opened a tiny shop today. What should I write in their guestbook?',
    'I walk the same route every morning. What could I look for today?',
    'I burned the bread a little. How could I make my friend laugh about it?',
    'What’s a warm, short way to thank a friend for helping out?',
    'I’m trying a new sport alone. What’s a good goal for day one?',
    'A friend showed me their first drawing. How can I encourage them?',
    'What’s a little thing I can do indoors to brighten a rainy day?'],
  ja:['友だちが初出勤の前に緊張して眠れないんだって。どんな言葉をかけたらいいかな？',
    '久しぶりに友だちに連絡したいな。最初のひと言はどうしよう？',
    'やりたいことをつい後回しにしちゃう。今日できる小さな一歩は何かな？',
    '久しぶりに一人の週末だよ。自分のために何をしてみようかな？',
    '妹が初めて舞台に立つよ。どんなひと言が励みになるかな？',
    '友だちが小さなお店を開いたんだ。お祝いに何て書こう？',
    '毎朝同じ道を歩くんだ。今日は何に目を向けてみよう？',
    '焼いたパンを少し焦がしちゃった。一緒に食べる友だちに何て言おう？',
    '助けてくれた友だちに、短く温かいお礼を伝えるなら？',
    '一人で新しいスポーツを始めるよ。初日の目標は何がいい？',
    '友だちが初めて描いた絵を見せてくれた。何て応援しよう？',
    '雨の日に家でできる気分転換を一つ教えてくれる？'],
  zh:['朋友明天第一天上班，紧张得睡不着。我该怎么安慰他？',
    '想问候一位很久没联系的朋友，第一句该怎么说？',
    '我总把想做的事往后拖。今天可以先迈出哪一小步？',
    '周末一个人过，有什么小事可以让自己开心一点？',
    '妹妹第一次上台表演，我该怎么鼓励她？',
    '朋友开了一家小店，我可以在留言本上写什么祝福？',
    '每天走同一条路，今天可以留意些什么？',
    '我把面包烤焦了一点，怎样跟朋友开个玩笑？',
    '想用一句暖心的话感谢帮过我的朋友，该怎么说？',
    '第一次独自去学一项运动，今天定个什么小目标好？',
    '朋友给我看了第一幅画，我可以怎么鼓励他？',
    '雨天在家，有什么小事能让心情好一点？']
};
export async function makeQuestions(ai,lang,validate){
  const system=`Write twelve different short questions for a letter-writing exercise in ${names[lang]}. Use a warm casual tone and natural Korean 반말 for Korean. Each question has a concrete everyday situation and asks for a small piece of advice or encouragement. Topics: starting over, friendship, small wins, or a difficult day. Do not pretend to be a real person or ask for personal information. No sensitive topics. One question per line, each under 95 characters, ending in a question mark. No numbering, greetings, or decoration.`;
  const raw=ai?await completion(ai,system,'Write twelve fresh questions now.',900,7500):'';
  const questions=new Set();
  for(const line of raw.split('\n')){
    const body=cleanOutput(line.replace(/^\s*(?:\d+[.)]|[-•])\s*/u,''),validate);
    if(!body||body.length>110||!/[?？]$/u.test(body))continue;
    if(lang==='ko'&&!/[가-힣]/u.test(body))continue;
    if(lang==='ja'&&!/[ぁ-んァ-ン]/u.test(body))continue;
    if(lang==='zh'&&!/[\u4e00-\u9fff]/u.test(body))continue;
    if(lang==='en'&&!/[a-z]/i.test(body))continue;
    questions.add(body);
    if(questions.size===12)break;
  }
  const generated=[...questions].map(body=>({body,generated:true}));
  const fallback=backupQuestions[lang].filter(body=>!questions.has(body)).map(body=>({body,generated:false}));
  return [...generated,...fallback].slice(0,12);
}
