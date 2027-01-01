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
    '오랜만에 혼자 보내는 주말이야. 나를 위해 해 볼 만한 작은 일 하나만 추천해 줄래?'],
  en:['My friend is nervous about their first day at work. What could I say to help?',
    'How can I start a conversation with a friend I haven’t seen in a while?',
    'I keep putting off a project I care about. What tiny step could I try today?',
    'I have a weekend to myself. What’s one small thing I could do for me?'],
  ja:['友だちが初出勤の前に緊張して眠れないんだって。どんな言葉をかけたらいいかな？',
    '久しぶりに友だちに連絡したいな。最初のひと言はどうしよう？',
    'やりたいことをつい後回しにしちゃう。今日できる小さな一歩は何かな？',
    '久しぶりに一人の週末だよ。自分のために何をしてみようかな？'],
  zh:['朋友明天第一天上班，紧张得睡不着。我该怎么安慰他？',
    '想问候一位很久没联系的朋友，第一句该怎么说？',
    '我总把想做的事往后拖。今天可以先迈出哪一小步？',
    '周末一个人过，有什么小事可以让自己开心一点？']
};
export async function makeQuestions(ai,lang,validate){
  const system=`Write four different short questions for a letter-writing exercise in ${names[lang]}. Use a warm casual tone and natural Korean 반말 for Korean. Each question has a concrete everyday situation and asks for a small piece of advice or encouragement. Topics: starting over, friendship, small wins, or a difficult day. Do not pretend to be a real person or ask for personal information. No sensitive topics. One question per line, each under 95 characters, ending in a question mark. No numbering, greetings, or decoration.`;
  const raw=ai?await completion(ai,system,'Write four fresh questions now.',420,5500):'';
  const questions=new Set();
  for(const line of raw.split('\n')){
    const body=cleanOutput(line.replace(/^\s*(?:\d+[.)]|[-•])\s*/u,''),validate);
    if(!body||body.length>110||!/[?？]$/u.test(body))continue;
    if(lang==='ko'&&!/[가-힣]/u.test(body))continue;
    if(lang==='ja'&&!/[ぁ-んァ-ン]/u.test(body))continue;
    if(lang==='zh'&&!/[\u4e00-\u9fff]/u.test(body))continue;
    if(lang==='en'&&!/[a-z]/i.test(body))continue;
    questions.add(body);
    if(questions.size===4)break;
  }
  const generated=[...questions].map(body=>({body,generated:true}));
  const fallback=backupQuestions[lang].filter(body=>!questions.has(body)).map(body=>({body,generated:false}));
  return [...generated,...fallback].slice(0,4);
}
