import { initialGate, step } from './gesture.mjs';

const lessons = {
  ko: [
    '손짓으로 사진을 넘기는 법',
    '버튼으로 한 장을 넘기는 것부터 시작해요. 카메라를 켜지 않고도 아래에서 손짓을 시험할 수 있어요.',
    '손 들기','손 내리기','손목이 어깨 아래에 있어요','손목이 어깨 위에 있어요',
    '다음 손짓을 기다려요','한 장 넘기고 멈춰요','계속 들고 있어서 기다려요',
    '입력','처리','출력',
    '‘손 들기’를 두 번 누르고 사진 번호를 보세요. 그다음 ‘손 내리기’와 ‘손 들기’를 차례로 눌러 보세요.',
    '내 노트북에서 만들어 보기',
    '실습 파일 받기','압축을 풀고 Chrome이나 Edge로 01.html부터 열어 보세요. 메모장으로 같은 파일을 열면 코드를 볼 수 있어요. 웹캠은 2단계부터 씁니다.',
    ['버튼으로 한 장 넘기기','01.html에서 다음 버튼을 누르세요. 카드 번호가 1, 2, 3, 1 순서로 바뀌나요? 코드의 첫 번째 카드 이름을 내 문장으로 바꾸고 저장한 뒤 새로고침해 보세요.'],
    ['웹캠에서 위치 읽기','02.html에서 카메라를 켜고 권한을 허용하세요. 화면 맨 위의 높이 값은 0이고 맨 아래는 1이에요. 손을 들면 손목의 숫자가 어깨의 숫자보다 작아져요. 두 숫자가 어떻게 바뀌는지 확인하세요.'],
    ['한 번만 넘기기','03.html에서 손을 3초간 들어 보세요. 프로그램은 사진을 한 장 넘긴 뒤 손을 내렸는지 기억해요. 손목이 화면 밖으로 사라져도 기다립니다. 가슴 높이로 내렸다가 다시 들면 한 장 더 넘어가요.'],
    'AI에게 이렇게 요청해 보세요',
    '손짓으로 사진을 넘기는 웹페이지를 만들어 줘. PC에서는 기본 웹캠을, 휴대폰에서는 전면 카메라를 열어 줘. 먼저 버튼으로 카드 세 장을 한 장씩 넘기게 해 줘. 다음은 왼손이나 오른손의 손목이 같은 쪽 어깨보다 높아지면 한 장만 넘겨 줘. 손을 든 채로 있거나 손목이 안 보일 때는 기다리고, 내렸다 다시 들면 또 넘겨 줘. 카메라는 직접 켜고 끄게 하고 영상은 기기 안에서만 처리해 줘. 단계마다 실행 방법과 확인할 결과를 알려 줘.',
    '요청문 복사','복사했어요','이 문장을 선택해 복사하세요.','완성한 앨범 써 보기',
    '휴대폰에서는 ‘완성한 앨범 써 보기’를 누르고 ‘전면 카메라 켜기’를 선택하세요. 어깨와 손목이 다 보이게 폰을 세워 주세요. 카메라가 막히면 주소창의 사이트 설정에서 카메라를 허용하고 창을 새로고침하세요.',
    '웹캠이 매 순간 보내는 한 장의 사진을 프레임이라고 해요. 완성 앱은 두 프레임 연속으로 손목이 어깨 위에 있을 때 넘겨요. 높이 차가 화면의 3.5%보다 작으면 흔들림으로 보고 기다립니다.'
  ],
  en: [
    'Build a gesture-controlled album','Start with a button. Try the simulation below without turning on your camera.',
    'Raise hand','Lower hand','Wrist below shoulder','Wrist above shoulder','Ready for a lift','Advance once','Still raised. Wait.',
    'Input','Processing','Output','Try Raise twice. Check the number, then try Lower and Raise.',
    'Build on your laptop','Download practice files','Unzip and open 01.html in Chrome or Edge. Use a text editor to see the code. You need a webcam from step 2.',
    ['Turn a card','Click Next in 01.html. Check for the sequence 1, 2, 3, 1. Edit a card name, save, then refresh.'],
    ['Read positions','Allow the camera in 02.html. The top of the image is 0 and the bottom is 1. Lift your hand and watch its wrist value fall below the shoulder value.'],
    ['Advance just once','In 03.html, hold a hand up for three seconds. Even if tracking is lost, the album waits. Lower it to your chest and raise it again.'],
    'Try this prompt','Build a page that uses the default webcam on a computer and the front camera on a phone. Start with a button that cycles through three cards. Advance once when either wrist rises above its shoulder. Wait while raised or out of view. Let me lower and raise again. Add camera controls, process locally and show me how to test each step.',
    'Copy prompt','Copied','Select and copy the text.','Try the album','On your phone, tap “Try the album” and then “Start front camera”. Prop up the phone so your shoulders and wrists are visible. The practice files are in Korean. Allow the camera in site settings and refresh if blocked.',
    'A frame is one picture from the webcam. The app waits for two consecutive frames with a raised wrist. A gap of 3.5% of the image height filters out small movements.'
  ],
  ja: [
    '手ぶりで写真を送る仕組み','ボタンから始めます。カメラなしで下の動作を試せます。',
    '手を上げる','手を下ろす','手首が肩より下','手首が肩より上','次の動作を待つ','1枚だけ進む','上げたままなので待つ',
    '入力','処理','出力','上げるボタンを2回押します。番号を見てから、下ろす、上げるの順で押してみましょう。',
    'パソコンで作ってみよう','練習ファイルを入手','解凍してChromeかEdgeで01.htmlから開きます。コードはテキストエディターで読めます。カメラは第2段階から使います。',
    ['ボタンで1枚進める','01.htmlで次へを押し、1、2、3、1と進むか確認します。カードの名前を変えて保存し、再読み込みしましょう。'],
    ['カメラで位置を読む','02.htmlでカメラを許可します。画面上端が0、下端が1です。手を上げると手首の数値が肩より小さくなります。'],
    ['1回だけ進める','03.htmlで3秒間手を上げます。手が見えなくても待ちます。胸まで下ろしてからまた上げてみましょう。'],
    'AIへの依頼例','パソコンでは既定のカメラ、スマホでは前面カメラを使うページを作ってください。ボタンで3枚のカードを順番に表示し、どちらかの手首が肩を越えたら1枚進めます。上げたまま、または見失ったら待ちます。下ろして上げるとまた進みます。カメラのオンとオフ、端末内処理、各段階の確認方法を含めてください。',
    '依頼文をコピー','コピーしました','文章を選択してコピーしてください。','アルバムを試す','スマホでは「アルバムを試す」から「前面カメラをオン」を押し、肩と手首が映るように置きます。練習ファイルは韓国語です。カメラが使えない場合はサイト設定で許可して再読み込みします。',
    'フレームはカメラから届く1枚の画像です。2フレーム連続で手首が上なら進みます。高さの差が画面の3.5%以内なら待ちます。'
  ],
  zh: [
    '动手制作手势相册','先从一个按钮开始。下面的模拟练习无需开启摄像头。',
    '举手','放下手','手腕低于肩膀','手腕高于肩膀','等待举手','只翻一张','仍在举手，等待中',
    '输入','处理','输出','先连续点击两次举手并观察编号，然后点击放下手，再次举手。',
    '在电脑上制作','下载练习文件','解压后，用 Chrome 或 Edge 从 01.html 开始。用文本编辑器查看代码。第二步开始使用摄像头。',
    ['按钮翻页','在 01.html 中点击下一张，查看编号是否依次为 1、2、3、1。修改卡片名称并保存，然后刷新。'],
    ['读取位置','在 02.html 中允许访问摄像头。画面顶部为 0，底部为 1。举手时手腕数值会小于肩膀数值。'],
    ['只翻一张','在 03.html 中举手保持三秒。手腕消失时也会等待。将手放回胸前再举起。'],
    '试试这样向 AI 提问','制作一个在电脑上使用默认摄像头、在手机上使用前置摄像头的网页。先用按钮循环切换三张卡片。当任一手腕高于同侧肩膀时，只翻一张。保持举手或手腕不可见时等待。放下再举起时继续翻页。提供摄像头开关，在本机处理视频，并说明每一步如何检查。',
    '复制提示词','已复制','请选择并复制文字。','体验相册','在手机上点击“体验相册”，再点击“开启前置摄像头”。放稳手机，让肩膀和手腕都入镜。练习文件为韩语。如果摄像头被阻止，请在网站设置中允许访问并刷新。',
    '摄像头传来的一张图片叫作一帧。连续两帧举手才翻页。高度差在画面高度的 3.5% 以内时会等待，避免抖动。'
  ]
};

const snippets = [
  'number = number + 1;',
  'const above = wrist < shoulder;',
  'if (!wasRaised && raised) nextCard();',
];
const explanations = {
  ko: [
    '버튼을 누를 때마다 번호에 1을 더하는 줄이에요. 파일에서 Ctrl+F로 이 줄을 찾고, 바로 아래에서 마지막 카드 다음에 번호가 왜 0이 되는지 살펴보세요.',
    'wrist는 손목, shoulder는 어깨의 높이 값이에요. 예를 들어 손목이 0.3이고 어깨가 0.5라면 0.3 < 0.5가 참이므로 손을 들었다고 판단해요.',
    '“직전에는 손이 내려가 있었고 지금은 올라와 있다면”이라는 뜻이에요. 지금만 확인하면 손을 든 동안 계속 넘어가요. 03.html의 0.035 두 곳을 0.10으로 바꾸고 저장한 뒤 새로고침해 보세요. 얼마나 더 높이 들어야 하나요?'
  ],
  en: [
    'Use Ctrl+F to find this line. The button adds one. The next line returns to zero after the last card.',
    'A wrist at 0.3 is higher than a shoulder at 0.5, so the comparison is true.',
    'Advance only when a hand was down and is now up. Change both 0.035 values to 0.10 in 03.html, save and reload. How high do you need to reach?'
  ],
  ja: [
    'Ctrl+Fでこの行を探します。ボタンで1を足し、次の行で最後なら0に戻ります。',
    '手首が0.3、肩が0.5なら、手首が上なので条件を満たします。',
    '直前は下、今は上なら進みます。03.htmlの0.035を2か所とも0.10に変え、保存して再読み込みしましょう。どこまで上げたら進みますか？'
  ],
  zh: [
    '用 Ctrl+F 找到这一行。点击时编号加一，下一行判断到达末尾后是否归零。',
    '手腕为 0.3、肩膀为 0.5 时，手腕更高，条件成立。',
    '只有之前放下、现在举起才翻页。将 03.html 中两处 0.035 改成 0.10，保存并刷新。现在需要举多高？'
  ]
};

export function showGuide(root, lang, t) {
  const [title,intro,up,down,low,high,ready,advance,wait,input,process,output,tryIt,
    build,download,unzip,first,second,third,ask,template,copy,done,manual,back,note,detail] = lessons[lang];
  root.innerHTML = `
    <h1>${title}</h1><p>${intro}</p>
    <section class="lab">
      <div class="simulation">
        <div><b>01 · ${input}</b><strong id="position">${low}</strong>
          <div class="actions"><button id="raise" class="btn primary">${up}</button><button id="lower" class="btn white">${down}</button></div>
        </div>
        <svg aria-hidden="true"><use href="icons.svg#arrow"/></svg>
        <div><b>02 · ${process}</b><strong id="decision" role="status">${ready}</strong></div>
        <svg aria-hidden="true"><use href="icons.svg#arrow"/></svg>
        <div><b>03 · ${output}</b><div class="sample"><img id="example" src="photos/1.jpg" alt=""><span id="count">1 / 3</span></div></div>
      </div><p>${tryIt}</p>
    </section>
    <section><h2>${build}</h2><p>${unzip}</p>
      <a class="btn primary" download href="./hand-album-lab.zip"><svg aria-hidden="true"><use href="icons.svg#download"/></svg>${download}</a>
      <p class="note">${note}</p>
      ${[first,second,third].map(([heading,body],i)=>`<article><b>0${i+1}</b><div><h3>${heading}</h3><p>${body}</p><code></code><p class="note"></p></div></article>`).join('')}
      <p class="note">${detail}</p>
    </section>
    <section><h2>${ask}</h2><p id="prompt">${template}</p><button id="copyPrompt" class="btn soft">${copy}</button></section>
    <a class="btn primary" href="#album">${back}<svg aria-hidden="true"><use href="icons.svg#arrow"/></svg></a>
  `;
  const get = id => root.querySelector('#'+id);
  root.querySelectorAll('article code').forEach((code,i) => {
    code.textContent = snippets[i];
    code.nextElementSibling.textContent = explanations[lang][i];
  });
  let gate = initialGate, i = 0;
  function demo(wrist) {
    let flipped = false;
    // Each press represents holding one position across two frames.
    for (let frame=0; frame<2; frame++) {
      const result = step(gate, wrist, 'D');
      gate = result.state;
      if (result.flip) { i = (i+1)%3; flipped = true; }
    }
    get('position').textContent = wrist === 'U' ? high : low;
    get('decision').textContent = flipped ? advance : gate.locked ? wait : ready;
    get('count').textContent = (i+1) + ' / 3';
    get('example').src = 'photos/' + (i+1) + '.jpg';
    get('example').alt = t.photos[i];
  }
  get('raise').onclick = () => demo('U');
  get('lower').onclick = () => demo('D');
  get('copyPrompt').onclick = async e => {
    const button = e.currentTarget;
    try { await navigator.clipboard.writeText(template); button.textContent = done; }
    catch { button.textContent = manual; window.getSelection()?.selectAllChildren(get('prompt')); }
  };
}
