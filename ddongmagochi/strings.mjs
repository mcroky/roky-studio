import original from './original.mjs'
import {habits} from './rules.mjs'

const langs=['ko','en','ja','zh']
const copy=`
title 똥마고치|Ddongmagochi|ププモッチ|便便养成记
sub 치핵박사 키우기|Raise Dr. Piles|おしり博士を育てよう|养成痔疮博士
install 휴대폰 설치|Install|スマホに追加|手机安装
options 설정|Settings|設定|设置
week 습관 일지|Journal|習慣日記|习惯日记
dress 꾸미기|Decorate|着せ替え|装扮
album 비밀 엔딩|Endings|秘密の結末|秘密结局
growth 성장 도감|Growth|成長図鑑|成长图鉴
help 놀아 주는 법|How to play|遊び方|玩法
talk 박사에게 말 걸기|Chat|話しかける|聊天
touch 캐릭터 쓰다듬기. 엔터나 스페이스, 숫자 1부터 6까지로 놀 수 있어요.|Pet. Use Enter, Space or 1 to 6 to play.|なでる。Enter、空白、数字1〜6でも遊べます。|摸摸他。也可按回车、空格或数字1至6。
privacy 저장과 개인정보|Privacy & saves|保存とプライバシー|保存与隐私
updates 업데이트|Updates|更新情報|更新记录
feedback 의견 보내기|Feedback|ご意見|意见反馈
book 전자책|E-book|電子書籍|电子书
goal 오늘의 한 가지|My focus|今日のひとつ|今日重点
kept 오늘 해냈어!|Done today!|できた！|今天做到了！
returnHome Roky Studio로 돌아가기|Back to Roky Studio|Roky Studioへ戻る|返回 Roky Studio
meet 첫 만남|Just met|はじめまして|初次见面
focusWin 오늘 해낸 한 가지, 일지에 남겼어요. 방석도 박수 짝짝!|It’s in your journal! Even the cushion applauds.|日記に記録したよ。座布団も拍手！|已经记进日记，坐垫也鼓掌啦！
goalAction 내가 오늘 실제로 지킨 약속만 눌러요.|Record only what you did today.|今日実践したことだけを記録。|只记录今天实际完成的事。
today 오늘의 건강 습관|Today’s health habits|今日の健康習慣|今日健康习惯
back 돌아가기|Back|戻る|返回
close 닫기|Close|閉じる|关闭
edit 수정|Edit|修正|修改
done 완료|Done|完了|完成
instruction 직접 해 본 것만 눌러 줘. 나도 같이 할게!|Tap only what you’ve done. I’ll do it too!|実際にやったことを押してね。僕もやるよ！|只点你做过的事，我会跟着做！
editing 잘못 누른 항목을 탭하면 기록에서 빠져요.|Tap a checked habit to remove it.|チェック済みの項目を押すと取り消せます。|点已记录的习惯即可撤销。
limit 하나만 해도 충분해요. 하트는 박사의 성장 기록이에요.|One is enough. Hearts track your character’s growth.|ひとつでも十分。ハートは博士の成長の記録です。|做一件就足够了。爱心只记录博士的成长。
full 오늘은 하트를 다 모았어요. 더 채울 필요 없어요.|That’s all the hearts for today. No extra tasks needed.|今日のハートは満タン。無理に続けなくて大丈夫。|今天的爱心已满，无须追加任务。
days 함께한 {0}일|{0} care days|お世話 {0}日|相伴 {0}天
dayN {0}일|{0} d|{0}日|{0}天
next {0}까지 하트 {1}개|{1} hearts to {0}|{0}まであと{1}個|离{0}还差{1}颗心
doctor 치핵박사 칭호 달성!|Title earned: Dr. Piles!|「痔核博士」の称号を獲得！|获得“痔博士”称号！
titleNotice 치핵박사는 게임 속 가상의 캐릭터이자 성장 칭호입니다. 제작자의 실제 학위나 의료인 자격을 의미하지 않습니다.|Dr. Piles is a fictional character and an in-game title. The title does not represent the creator’s academic or medical credentials.|「おしり博士」は架空のキャラクターで、「痔核博士」はゲーム内で成長すると得られる称号です。制作者の学位や医療資格を示すものではありません。|“痔疮博士”是游戏中的虚构角色，“痔博士”是角色成长后获得的称号。该称号不代表创作者的实际学位或医疗执业资格。
release111 치핵박사 칭호를 얻으면 ‘치핵박사 칭호 달성!’이 표시돼요. 첫 화면과 성장 도감, 항문 건강 안내에서 칭호의 의미를 확인할 수 있어요.|The final reward now reads “Title earned: Dr. Piles!” The home screen, Growth and Health guide explain the title.|最高の称号を獲得したときの表示を変更しました。ホーム、成長図鑑、おしりのケアに称号の説明を追加しました。|更新了获得最高称号时的提示，并在首页、成长图鉴和肛门健康指南中说明了称号的含义。
hearts 하트 {0}개|{0} hearts|ハート{0}個|{0}颗心
SIP 물 마셨어|Had water|水を飲んだ|喝了水
WALK 걸었어|Went walking|歩いた|走了走
RISE 일어나 쉬었어|Stood up|立って休んだ|起身休息
EAT 채소·과일 먹었어|Had fruit or veg|野菜か果物を食べた|吃了蔬果
EASE 볼일 때 힘 뺐어|Didn’t strain|いきまなかった|没有用力
EXIT 볼일 뒤 바로 일어났어|Left the toilet|用が済んで立った|如厕后就起身
s0 물 마시기|Drink water|水分補給|喝水
s1 걷기|Take a walk|散歩|散步
s2 일어나서 쉬기|Standing break|座り休憩|起身休息
s3 채소·과일|Fruit or veg|野菜・果物|蔬果
s4 무리하게 힘주지 않기|Avoid straining|いきまない|避免用力
s5 볼일 뒤 바로 일어나기|Leave when done|済んだら立つ|便后及时起身
tip0 식사할 때 물컵을 눈에 잘 띄는 곳에 두세요.|Keep a glass of water in sight at meals.|食事のときはコップを目につく所に置こう。|吃饭时把水杯放在显眼处。
tip1 식사 뒤 편한 길로 잠깐 걸어 봐요.|Try a short, comfortable walk after a meal.|食後に無理なく少し歩いてみよう。|饭后可以轻松走一走。
tip2 오래 앉았다면 일어나서 몸을 풀어 봐요.|Been sitting a while? Stand up and stretch.|長く座ったら立って体を伸ばそう。|坐久了就起身舒展一下。
tip3 다음 식사에 좋아하는 채소나 과일을 곁들여 봐요.|Add a favorite fruit or vegetable to a meal.|次の食事に好きな野菜や果物を添えてみよう。|下顿饭配点喜欢的蔬果。
tip4 변의가 있을 때만 편하게 앉고 억지로 힘주지 않아요.|Go when you feel the urge. Avoid straining.|便意があったら我慢せず、無理にいきまないでね。|有便意时及时如厕，避免用力。
tip5 볼일이 끝나면 바로 일어나요. 휴대폰은 밖에서 봐요.|Finish up and leave the toilet. Save your phone for later.|済んだら立ちましょう。スマホはトイレの外で。|便后及时起身，离开厕所再看手机。
goalNote 오늘 기억할 한 가지를 골라요. 바꿔도 기록은 그대로예요.|Pick one habit to remember. Changes keep all your records.|意識したい習慣を一つ選ぼう。変えても記録は残ります。|选一个要记住的习惯。更换不影响记录。
noTask 볼일이 있었을 때만 기록하세요. 기록하려고 일부러 화장실에 갈 필요는 없어요.|Only log toilet habits when they come up naturally. Never make a trip just for a check.|排便のあったときだけ記録します。記録のためにトイレに行く必要はありません。|排便习惯只在实际排便后记录，不需要为打卡特意去厕所。
check 기록했어|Logged|記録したよ|已记录
removed 기록을 고쳤어요.|Journal corrected.|記録を直しました。|记录已更正。
replay 다시 한 번 보여 줄게! 하트는 그대로야.|Encore! No extra heart.|もう一回！ハートはそのまま。|再来一次！不重复加心。
stale 다른 창에서 초기화했어요. 새 기록을 확인해 주세요.|Another window reset the game. Check your new journal.|ほかの画面でリセットされました。|其他窗口已重置游戏，请查看新记录。
temporary 임시 모드예요. 이 창을 닫거나 새로 고치면 기록이 사라져요.|Temporary play. Reloading or closing loses this session.|一時モード。再読み込みや終了で記録が消えます。|临时模式。刷新或关闭将丢失记录。
issue 저장을 확인할 수 없어요. 기록을 덮어쓰지 않았어요. 이 브라우저의 저장 설정을 확인하고 다시 열어 주세요.|Could not access your save. It was not overwritten. Check browser storage and reopen.|保存を確認できません。上書きしていません。ブラウザの設定を確認してください。|无法访问存档，未覆盖。请检查浏览器存储设置后重新打开。
startError 게임을 열 수 없어요. 인터넷에 연결한 뒤 새로 고침해 주세요.|Can’t open the game. Reconnect and reload.|接続して再読み込みしてください。|请联网后刷新重试。
doctorCare 항문관리 박사|The Care Lab|おしりケア博士|肛肠护理博士
doctorCareDesc 예방 정보 · 타이머 · 나만의 일지|Prevention, timers and a private journal|予防情報・タイマー・自分用の記録|预防知识、计时器与个人日记
guard 항문 가드 열기|Open Anal Guard|肛門ガードを開く|打开肛门卫士
guardDesc 새 창에서 앉은 시간과 휴식 챙기기|Sitting and break timer in a new tab|別のタブで座った時間と休憩を管理|在新窗口中管理久坐和休息
backGuard 돌아왔어 · 휴식 확인|Back from a break?|戻ったよ・休憩確認|已返回，确认休息
returned 일어나서 쉬고 왔어?|Did you take a standing break?|立って休めた？|起身休息了吗？
guardNote 항문 가드와 기록을 주고받지 않아요. 직접 일어나 쉬었다면 여기서 기록해 주세요.|No records are shared. Log it here only if you actually stood up for a break.|記録は共有しません。実際に立って休んだらここで記録してください。|两个应用不共享记录。实际起身休息后在这里记录。
skip 이번엔 그냥 돌아갈게|Skip for now|今は戻る|这次先跳过
already 오늘 휴식은 기록했어. 의자도 휴가 중이야.|Break already logged. My chair’s on holiday.|今日は記録済み。椅子も休暇中だよ。|今天已记录。椅子也放假了。
newtab 새 창|new tab|別のタブ|新窗口
sulk 방석이랑 삐쳤대요. 오늘 한 가지부터 천천히 다시 시작해요.|He and the cushion are sulking. Ease back in with one habit.|座布団とすねています。今日はひとつから、ゆっくり再開しよう。|他在和坐垫闹别扭。今天从一件小事重新开始吧。
ghost 게임 속에서 잠시 유령이 됐어요. 모은 하트는 그대로예요. 오늘 한 일을 알려 주면 돌아와요.|He’s a ghost in the story. Your hearts are safe. Log a real habit to bring him back.|物語の中でおばけに。ハートはそのまま。今日やったことを記録すると戻ってきます。|故事里的博士变成了幽灵。爱心都还在，记下今天做过的事就能让他回来。
fiction 결말은 게임 속 농담이에요. 실제 질환과 무관해요.|Fictional game event, unrelated to real illness.|実際の病気とは関係ないゲーム内の冗談です。|情节纯属虚构，与真实疾病无关。
newEnd 새 엔딩 발견!|New ending!|新エンド！|发现新结局！
revived 부활했어! 저승에 양말 한 짝 두고 왔네.|Revived! I left a sock behind.|復活！あの世に靴下を忘れたよ。|复活！丢了只袜子。
rank2 새싹 조교|Junior TA|新米助手|萌新助教
rank4 황금변 수사관|Golden Sleuth|黄金便捜査官|金便探长
rank6 방석 연구소장|Cushion Chief|座布団所長|坐垫所长
rank8 치핵 박사과정|PhD Candidate|博士課程|博士生
rankUp {0} 승급!|Now {0}!|{0}に昇格！|升级为{0}！
quip4 후우… 힘을 뺐더니 눈썹도 퇴근했어.|I relaxed so well my eyebrows took a day off.|ふう、眉毛まで休んじゃった。|呼……连眉毛都放假了。
quip5 변기에서 칼퇴! 뒤풀이는 거실에서.|Clocked out of the bathroom. Party in the living room!|トイレから定時退勤！二次会は居間で。|马桶准点下班！客厅见。
petIdle 볼을 톡! 머리는 쓱쓱!|Tap my cheek or rub my head!|ほっぺをつついて、頭をなでて！|戳戳脸或摸摸头！
toHome 홈 화면에 설치|Add to Home Screen|ホーム画面に追加|添加到主屏幕
scan 휴대폰 카메라로 QR을 찍으면 홈 화면 설치 안내가 열려요.|Scan with your phone to add the game to your home screen.|スマホで読み取るとホーム画面への追加方法が開きます。|用手机扫码，查看添加到主屏幕的步骤。
qr 똥마고치 홈 화면 설치 안내 QR 코드|QR for home screen installation|ホーム画面追加用のQRコード|添加到主屏幕的二维码
installHint 휴대폰 홈 화면에서 아이콘을 눌러 바로 만나요.|Launch from the icon on your home screen.|ホーム画面のアイコンから遊べるよ。|点击主屏幕图标即可启动。
installDevice 습관 일지와 성장 기록은 이 기기의 브라우저에 저장돼요. 설치한 앱은 저장 공간이 다를 수 있어요. 처음이라면 설치한 뒤 기록해 주세요.|Your journal and progress stay in this browser on this device. The installed app may use separate storage. If you’re new, install it before logging.|記録と成長はこの端末のブラウザに保存されます。ホーム画面版は保存先が異なる場合があるため、初回は追加してから記録しましょう。|日记和成长记录保存在本设备的浏览器里。安装后的应用可能使用不同的存储空间。首次使用建议先安装再记录。
android 안드로이드 · Chrome|Android · Chrome|Android · Chrome|安卓 · Chrome
apple 아이폰 · Safari|iPhone · Safari|iPhone · Safari|iPhone · Safari
android1 Chrome에서 이 페이지 열기|Open this page in Chrome|Chromeでこのページを開く|用 Chrome 打开此页
android2 ⋮ → ‘설치 및 바로가기 만들기’ 또는 ‘홈 화면에 추가’|⋮ → Install and create shortcut or Add to Home screen|⋮ → 「インストールしてショートカットを作成」または「ホーム画面に追加」|⋮ → “安装并创建快捷方式”或“添加到主屏幕”
android3 설치 또는 추가를 눌러 확인|Choose Install or Add to confirm|「インストール」か「追加」で確定|选择安装或添加并确认
apple1 Safari에서 이 페이지 열기|Open this page in Safari|Safariでこのページを開く|用 Safari 打开此页
apple2 공유 → 홈 화면에 추가|Share → Add to Home Screen|共有 → ホーム画面に追加|分享 → 添加到主屏幕
apple3 ‘웹 앱으로 열기’가 보이면 켜고 추가|Turn on Open as Web App if shown, then Add|「Webアプリとして開く」があればオンにして追加|如有“作为网页 App 打开”，请打开后点添加
inApp 앱 안에서 열렸다면 메뉴에서 기본 브라우저로 열어 주세요.|In another app? Use its menu to open in your browser.|アプリ内ならメニューからブラウザで開いてね。|如在其他应用中打开，请使用菜单转到系统浏览器。
play 그냥 웹에서 시작|Play in browser|ブラウザで遊ぶ|在网页中开始
start 게임으로 돌아가기|Back to game|ゲームへ|回到游戏
ready 홈 화면에 설치|Install app|インストール|安装应用
accepted 설치를 요청했어요. 홈 화면에 아이콘이 생기면 눌러 주세요.|Installation requested. Look for the new icon.|インストールを依頼しました。アイコンをご確認ください。|已申请安装，请查看主屏幕图标。
busy 설치 창에서 확인해 주세요.|Confirm in the install window.|インストール画面で確認してね。|请在安装窗口确认。
installed 설치한 똥마고치로 바로 만날 수 있어요.|Your app is installed and ready.|追加済みです。アイコンから会えるよ。|已安装，可以点图标启动。
offlineReady 오프라인 준비 완료|Ready offline|オフライン対応済み|已支持离线
offlineWait 처음엔 인터넷에 연결해 주세요.|Connect the first time you play.|初回はネットに接続してください。|首次使用请联网。
phoneQR 홈 화면 설치 QR|Install QR|インストールQR|安装二维码
other 다른 기기에서 설치|Other devices|別の端末に追加|其他设备
copyLink 설치 링크 복사|Copy install link|リンクをコピー|复制安装链接
copied 링크를 복사했어요.|Link copied.|コピーしました。|链接已复制。
journal7 최근 7일|Last 7 days|直近7日|近7天
journalSum {0}일 실천 · 기록 {1}건|{1} checks in {0} days|{0}日で{1}件|{0}天共记录{1}项
restDay 기록 없는 날|No entries|記録なし|未记录
eachDay 날짜를 누르면 그날 한 일을 볼 수 있어요.|Pick a day to see what you did.|日付を選ぶと記録が見られます。|选择日期查看当天记录。
weekMix 최근 7일의 습관|Habits in the last 7 days|今週の習慣|本周习惯
habitCount {0}종|{0} kinds|{0}種類|{0}种
often 가장 자주 기록한 일상 습관은 ‘{0}’이에요.|Your most logged daily habit is {0}.|一番多く記録した生活習慣は「{0}」です。|记录最多的日常习惯是“{0}”。
first 오늘 한 일을 기록하면 일지에 하트가 찍혀요.|Your first real habit earns your first stamp.|一つ実践して最初のスタンプを押そう。|完成一件真实习惯即可获得首枚印章。
breaks 하루 쉬어도 모은 하트와 선물은 그대로예요.|Missing a day never takes away hearts or gifts.|休んでもハートとプレゼントは減りません。|休息一天也不会失去心和礼物。
allTime 지금까지 {0}일 실천|{0} care days in all|合計{0}日実践|累计实践{0}天
goalPick 약속 바꾸기|Pick a habit|約束を変える|更换约定
wear 얼굴과 소품|Face & outfits|顔と小物|脸与饰品
faceA A · 동글 안경|A · Round specs|A・丸眼鏡|A · 圆眼镜
faceB B · 말랑 입체|B · Soft 3D|B・ふんわり|B · 柔和立体
bow 나비넥타이|Bow tie|蝶ネクタイ|蝴蝶结
pillow 꽃방석|Cushion|花座布団|花坐垫
shades 선글라스|Shades|サングラス|墨镜
winter 산타 모자|Santa hat|サンタ帽|圣诞帽
room 방 꾸미기|My room|部屋の飾り|装饰房间
inUse 사용 중|In use|使用中|使用中
place 놓기|Place|置く|放置
nextGift 다음 선물까지 {0}일|{0} care days to next gift|次の贈り物まで{0}日|再实践{0}天获得礼物
unlocked {0} 받았어!|Got {0}!|「{0}」を入手！|获得{0}！
giftAll 선물 12개를 모두 모았어요.|You collected all 12 gifts.|12個全部集めたよ。|已收集全部12份礼物。
giftDesc 실천을 기록한 날이 쌓이면 선물이 열려요. 방에 놓고 톡 눌러 보세요.|Gifts unlock on distinct care days. Place one and tap it in your room.|実践した日数で解放。部屋に置いてタップしよう。|按有记录的天数解锁。摆好后点点看。
g0 버섯 조명|Mushroom lamp|きのこライト|蘑菇灯
g1 미니 화분|Potted pal|ミニ鉢|小盆栽
g2 노을 창문|Sunset|夕焼け|夕阳窗
g3 논문 더미|Thesis stack|論文の山|论文堆
g4 별 모빌|Star mobile|星のモビール|星星挂饰
g5 달빛 창문|Moonlight|月明かり|月光窗
g6 붕어 조교|Fish assistant|金魚助手|金鱼助教
g7 칼퇴 시계|Punch clock|定時時計|下班钟
g8 부엉 교수|Prof. Owl|フクロウ教授|猫头鹰教授
g9 축하 깃발|Party flags|お祝い旗|彩旗
g10 방귀 행성|Toot planet|おなら惑星|屁屁星球
g11 황금 변기|Golden throne|黄金トイレ|黄金马桶
current 지금|Now|現在|当前
unlockGuide 하트를 모으면 칭호가 바뀌어요. 옷 여섯 벌에 새싹, 돋보기, 연구 노트, 깃펜이 더해져요.|Hearts earned over time unlock 10 titles and 6 outfits.|ハートで10の称号と6つの姿に成長します。|累计心可解锁10个称号与6种造型。
albumInfo 박사와 함께 지내다 만난 이야기예요. 보고 싶은 장면을 골라 봐요.|These stories are yours to revisit. Pick one to watch.|博士と出会った物語です。もう一度見たい場面を選ぼう。|这里收藏了你和博士经历过的故事。选一个重温吧。
revisit 다시 보기|Replay|もう一度見る|重播
following 다음 이야기|Next story|次のお話|下一个故事
movie 엔딩 극장|Theater|エンド劇場|结局剧场
e0rule 하루에 물, 걷기, 일어나 쉬기, 채소·과일을 함께 기록해요.|Log water, walking, a standing break and fruit or veg on the same day.|水分、散歩、立って休む、野菜か果物を同じ日に記録。|同一天记录喝水、走路、起身休息和蔬果。
e8title 무중력 연구실|Zero-G lab|無重力研究室|失重研究室
e8joke 힘을 뺐다. 중력도 같이 빠졌다.|I relaxed. Gravity did too.|力を抜くと重力も抜けた。|一放松，重力也没了。
e8punch 착륙 허가 요청합니다. 일단 바지부터 보내 주세요.|Permission to land? Send my pants first.|着陸許可を。先にズボンください。|请求着陆。先把裤子寄来。
e8rule 무리하게 힘주지 않은 날 3일|Avoid straining on 3 different days.|いきまなかった日が3日。|有3天没有勉强用力。
e9title 변기 칼퇴왕|Clock-out king|定時退勤王|准点下班王
e9joke 볼일 끝! 변기가 내 퇴근을 찍어 줬어.|Done! The toilet punched my card.|トイレが退勤を打刻してくれた。|马桶帮我打了下班卡。
e9punch 근무 시간이 너무 짧아서 사원증 사진도 흔들렸다.|Even my badge photo has motion blur.|社員証の写真までぶれた。|连工牌照都拍糊了。
e9rule 볼일 뒤 바로 일어난 날 3일|Leave when done on 3 different days.|用が済んで立った日が3日。|有3天如厕后及时起身。
e10title 주식회사 방석|Cushion Inc.|座布団株式会社|坐垫有限公司
e10joke 같이 일주일을 보냈더니 방석이 창업했어.|One week together. My cushion started a company.|一週間で座布団が起業した。|才过一周，坐垫就创业了。
e10punch 대표는 방석, 나는 그 위에 앉는 인턴이야.|The cushion’s CEO. I’m its seat warmer.|社長は座布団。僕はその上の実習生。|坐垫是老板，我是暖座实习生。
e10rule 서로 다른 7일에 실천 기록|Log a habit on 7 distinct days.|実践日が合計7日。|累计记录7天。
e11title 안경 명예교수|Professor Specs|名誉メガネ教授|眼镜名誉教授
e11joke 28일을 지켜본 안경이 먼저 교수가 됐다.|My glasses put in 28 days and made professor.|28日見守った眼鏡が先に教授になった。|旁观28天，眼镜先当上教授。
e11punch 첫 강의는 ‘코 위의 부동산’. 수강생은 콧구멍 둘.|First lecture on nose real estate. Two nostrils enrolled.|初講義は「鼻の上の不動産」。受講生は鼻の穴ふたつ。|首课是《鼻梁地产》，两个鼻孔报名。
e11rule 서로 다른 28일에 실천 기록|Log a habit on 28 distinct days.|実践日が合計28日。|累计记录28天。
reduce 움직임 줄이기|Reduce motion|動きを減らす|减少动态效果
help1 머리를 살짝 누르거나 좌우로 쓰다듬어 봐요. 볼을 연달아 세 번 누르면 간지럼을 타요.|Pat or rub his hair. Three quick cheek taps tickle him.|頭をなでたり、ほっぺを続けて3回押してみよう。|摸摸头，或连续点脸颊三次挠痒痒。
help2 안경, 손, 배, 발도 만져 보세요. 가만히 두면 꾸벅꾸벅 졸다가 인사해요.|Try his glasses, hand, belly and feet. Wait for a nap or wave.|眼鏡、手、おなか、足も。待つとうとうとするよ。|试试眼镜、手、肚子和脚。静静等他打盹。
help3 키보드로는 캐릭터에 초점을 두고 스페이스로 쓰다듬어요. 1 안경 · 2 볼 · 3 점프 · 4 하이파이브 · 5 발 · 6 간지럼|Focus on him. Space pets him. 1 glasses · 2 cheek · 3 jump · 4 high five · 5 foot · 6 tickle|選択して空白でなでる。1 眼鏡・2 ほっぺ・3 ジャンプ・4 手・5 足・6 くすぐり|选中他后按空格抚摸。1 眼镜 · 2 脸 · 3 跳 · 4 击掌 · 5 脚 · 6 挠痒
help4 오늘 한 일을 한 번 누르면 기록해요. 다시 누르면 동작만 반복해요. 잘못 눌렀다면 ‘수정’에서 취소해요.|Tap once to log, again to replay. Use Edit to undo a mistake.|一度押して記録。もう一度で再生。「修正」で取り消せます。|点一次记录，再点只重播。使用修改可以撤销。
wellness 실천 기록과 하트는 건강 점수가 아니에요. 이 앱은 진단이나 치료를 대신하지 않아요.|Check-ins and hearts don’t measure your health. This app can’t diagnose or treat a condition.|記録やハートは健康の評価ではありません。診断や治療の代わりにはなりません。|打卡和爱心不能衡量健康状况。本应用不能代替诊断或治疗。
sources 습관 안내 참고 자료|Habit references|参考資料|习惯参考资料
local 이 브라우저에 날짜별 실천 항목, 약속, 성장, 꾸미기, 언어와 화면 설정을 저장해요. 다른 기기와 동기화하지 않아요.|Habits, dates, progress, decor and preferences stay in this browser. No device sync.|日付や習慣、成長、設定はこのブラウザだけに保存します。端末間同期はありません。|习惯、日期、进度、装饰和设置仅保存到此浏览器，设备间不同步。
private 습관 일지를 서버나 항문 가드로 보내지 않아요. 외부 링크는 별도 사이트에서 열려요. 이 브라우저의 사이트 데이터를 지우면 기록도 사라져요.|Your journal stays on this device and isn’t sent to a server or Anal Guard. External links open other sites. Clearing site data deletes your journal.|習慣の記録はサーバーや肛門ガードには送りません。外部リンクは別サイトを開きます。サイトデータを消すと記録も消えます。|习惯记录不会发送到服务器或肛门卫士。外部链接会打开其他网站。清除网站数据会删除记录。
reset 기록 초기화|Reset game|記録のリセット|重置记录
erase 모두 지우고 다시 시작|Erase & restart|消して最初から|清除并重开
sure 이 브라우저의 똥마고치 일지, 하트, 약속, 꾸미기와 엔딩이 모두 사라져요. 되돌릴 수 없어요.|This permanently clears this game’s journal, hearts, goal, decor and endings in this browser.|このゲームの記録、成長、約束、飾り、エンドがすべて消えます。元に戻せません。|本浏览器的游戏日记、心、约定、装饰和结局将永久删除。
cancel 취소|Cancel|キャンセル|取消
release 웹 첫 공개 · 습관 6가지, 7일 일지, 칭호 10개, 방 선물 12개, 항문 가드 연결, 홈 화면 설치와 오프라인 실행.|First web release · 6 habits, weekly journal, 10 ranks, 12 gifts, Anal Guard, home screen installation and offline play.|初公開・習慣6種、週間日記、称号10種、飾り12種、肛門ガード、ホーム画面追加とオフライン。|网页首发 · 6种习惯、周记、10个称号、12份礼物、肛门卫士、主屏幕安装与离线使用。
sealed 쉿! 아직은 비밀이야.|Shh… it’s a surprise!|しーっ、まだ秘密だよ！|嘘，暂时保密！
secret “결말은 금고에 넣어 뒀어. 비밀번호는 방석만 알아.”|“I locked the endings away. Only my cushion knows the code.”|「結末は金庫の中。暗証番号は座布団だけが知ってるよ。」|“结局锁在保险箱里，只有坐垫知道密码。”
hiddenInfo 오늘 한 일을 기록하고 박사와 놀다 보면 뜻밖의 이야기가 열려요.|Log your real habits and play with him. Stories will appear along the way.|実践したことを記録したり、一緒に遊んだりすると物語に出会えるよ。|记录真实做过的事，和博士一起玩，故事会悄悄出现。
earned 발견한 이야기 {0}편|Stories discovered · {0}|出会った物語 {0}話|已发现 {0} 个故事
habitSummary 최근 7일 중 {0}일 실천|Active on {0} of 7 days|直近7日で{0}日実践|近7天有{0}天打卡
todayMark 오늘|Today|今日|今天
optional 볼일이 있었을 때만|Only after a bowel movement|排便があったときだけ|仅在排便后记录
optionalShort 선택|Optional|任意|选填
release11 오늘의 한 가지와 일주일 실천을 먼저 보여 드려요. 화장실 기록은 선택이에요. 관리와 진료 안내를 추가하고, 엔딩은 직접 발견한 편만 볼 수 있게 바꿨어요.|Your daily focus and week come first. Toilet habits are optional. Find care and medical guidance, and replay only stories you’ve discovered.|今日の目標と7日間の記録を前面に。排便の記録は任意です。セルフケアと受診の目安を加え、出会った結末だけを再生できます。|优先显示今日重点和近7天记录，排便习惯选填。新增护理与就医提示，仅可重播已发现的结局。
careGuide 항문 건강 안내|Health guide|おしりのケア|肛门健康指南
seekCare 진료가 필요할 때|When to get help|受診の目安|何时就医
urgentTitle 즉시 응급 도움을 받으세요|Get emergency help now|すぐに救急受診を|立即寻求急救
urgentBody 피가 멎지 않거나 양이 많을 때, 큰 핏덩이가 보이거나 통증이 심할 때는 바로 응급실로 가거나 현지 응급번호에 연락하세요.|Go to an emergency department or call local emergency services for bleeding that won’t stop, heavy bleeding, large clots or severe pain.|出血が止まらない、出血量が多い、大きな血の塊が出る、痛みが激しい場合は、救急外来か地域の緊急番号に連絡してください。|如果出血不止、出血量大、有大血块或剧烈疼痛，请立即前往急诊或拨打当地急救电话。
callTitle 빠른 진료가 필요해요|Seek prompt medical care|早めに医療機関へ|尽快就医
callBody 항문 출혈은 치핵 외의 원인도 있어요. 출혈이 있으면 진료를 받으세요. 통증 없는 출혈이나 고열, 오한, 고름이 있으면 오늘 바로 진료를 받으세요.|Rectal bleeding can have other causes. Have any bleeding checked. Seek urgent care today for painless bleeding, high fever, chills or pus.|出血は痔以外の原因もあります。出血があれば受診を。痛みのない出血、高熱、悪寒、膿があれば当日中に至急受診してください。|肛门出血也可能有其他原因。出血请就医检查。无痛出血、高热、寒战或流脓时请在当天紧急就医。
persistBody 증상이 심해지거나 일주일 동안 관리해도 나아지지 않으면 의료진과 상담하세요.|Get medical advice if symptoms worsen or don’t improve after a week of self-care.|悪化したり、1週間セルフケアをしても改善しない場合は受診を。|症状加重或自我护理一周仍未好转时，请就医。
dailyTitle 생활 속에서 챙길 일|Daily care|暮らしの中で|日常护理
guideFood 채소, 과일, 통곡물로 식이섬유를 챙기고 물도 함께 드세요. 수분 제한을 안내받았다면 그 기준을 먼저 따르세요.|Try vegetables, fruit and whole grains for fibre. Drink water too, following any fluid restrictions from your clinician.|野菜や果物、全粒穀物で食物繊維をとり、水分も補いましょう。水分制限がある場合は医療者の指示を優先してください。|蔬菜、水果和全谷物能补充膳食纤维。注意饮水，如需限制饮水，请遵医嘱。
guideMove 몸이 허락하는 만큼 가볍게 움직여 보세요. 규칙적인 신체 활동은 변비 완화에 도움이 될 수 있어요.|Move at a comfortable pace. Regular activity can help ease constipation.|無理のないペースで体を動かしましょう。定期的な運動は便秘の改善に役立つことがあります。|量力而行，适当活动。规律运动可能有助于缓解便秘。
guideToilet 변의를 참지 말고, 억지로 힘주거나 변기에 오래 앉아 있지 마세요. 볼일이 끝나면 일어나세요.|Go when you feel the urge. Avoid straining and leave the toilet when you’re done.|便意を我慢せず、強くいきんだり便座に長く座ったりせず、済んだら立ちましょう。|有便意时及时如厕，不要过度用力或久坐，便后及时起身。
guideSkin 씻은 뒤엔 문지르지 말고 가볍게 두드려 말려 주세요.|After washing, gently pat dry instead of rubbing.|洗った後はこすらず、やさしく押さえて水分をとりましょう。|清洗后轻轻拍干，避免用力擦拭。
guideSource 증상과 진료 기준|Symptoms and when to seek care|症状と受診の目安|症状与就医时机
guideMoveSource 움직임과 변비|Movement and constipation|運動と便秘|活动与便秘
noScore 하트는 박사의 성장 기록이에요. 건강 상태를 평가하지 않아요.|Hearts show your character’s growth. They don’t measure your health.|ハートは博士の成長記録です。健康状態の評価ではありません。|爱心记录博士的成长，不代表你的健康状况。
habitPick 다음에 해 볼 한 가지|One idea for next time|次に試すこと|下次可以试试
nextPlan 이걸 약속으로 정하기|Choose this habit|これを目標にする|设为今日重点
focusHistory 최근 7일 중 ‘{0}’을 기록한 날은 {1}일이에요.|You logged “{0}” on {1} of the last 7 days.|直近7日で「{0}」の記録は{1}日。|近7天中有{1}天记录了“{0}”。
weekSubtitle 최근 7일|Last 7 days|直近7日|近7天
addFocus 약속만 바뀌어요. 실천한 뒤 직접 기록하세요.|Changing your focus won’t log it. Check it off once you’ve done it.|目標を変えても記録はつきません。実践後に記録してください。|设置重点不会自动打卡，完成后请自行记录。
timeToStart 최근 7일 · 첫 기록 전|Last 7 days · No entries|直近7日・記録なし|近7天 · 暂无记录
switchGoal 약속 바꾸기|Change focus|目標を変える|更改重点
healthDetail 아프거나 피가 날 때|Pain or bleeding|痛み・出血の目安|疼痛或出血
guideCareSource 치핵 생활 관리|Self-care for hemorrhoids|痔のセルフケア|痔疮日常护理
everydayCount 기록한 일상 습관이 {0}가지예요. 내 속도로 이어 가요.|You logged {0} everyday habits. Keep going at your pace.|記録した生活習慣は{0}種類。自分のペースで続けましょう。|记录了{0}种日常习惯。按自己的节奏继续吧。
`.trim().split('\n')
const lexicon=Object.create(null)
for(const line of copy){
  const pos=line.indexOf(' '), key=line.slice(0,pos), translations=line.slice(pos+1).split('|')
  if(key in lexicon||translations.length!==4||translations.includes(''))throw Error('Check text '+key)
  lexicon[key]=translations
}
export function getPref(k){
  try{return localStorage.getItem('ddongmagochi.'+k)}catch{return null}
}
export function setPref(k,value){
  try{localStorage.setItem('ddongmagochi.'+k,value)}catch{}
}
const initial=getPref('lang')||navigator.language.split('-')[0]
export let lang=langs.includes(initial)?initial:'ko'
export function setLanguage(code){
  if(langs.includes(code)){lang=code;setPref('lang',code)}
  document.documentElement.lang=lang==='zh'?'zh-Hans':lang
}
export function t(key,...args){
  const str=lexicon[key]?.[langs.indexOf(lang)]??original[lang][key]
  if(str==null)throw Error('Missing translation '+key+' '+lang)
  const value=str.replace(/{(\d+)}/g,(_,i)=>String(args[i]))
  return lang==='en'?value.replace(/\b1 (care day|day|heart|check)s\b/g,'1 $1'):value
}
export const short=key=>t('s'+habits.indexOf(key))
export const tip=key=>t('tip'+habits.indexOf(key))
export const title=rank=>t(['level_0','level_1','rank2','level_2','rank4','level_3','rank6','level_4','rank8','level_5'][rank])
export function ending(i,field){
  return i>=8||i===0&&field==='rule'?t('e'+i+field):t('film_'+i+'_'+field)
}
export const languageCodes=langs
