var l={ko:"한국어",en:"English",ja:"日本語",zh:"简体中文"},o="ko";try{let t=localStorage.getItem("roky-studio-lang");Object.hasOwn(l,t)&&(o=t)}catch{}var i={};function h(t){if(Object.hasOwn(l,t)){o=t,document.documentElement.lang=t==="zh"?"zh-CN":t,document.title=n("title")+" · Roky";try{localStorage.setItem("roky-studio-lang",t)}catch{}}}var u=()=>o,n=t=>i[t]?.[o]??t;function e(t){for(let r of t.trim().split(`
`)){let[a,d,p,c,s]=r.split("|");if(!a||!s||i[a])throw Error("Invalid language row "+a);i[a]={ko:d,en:p,ja:c,zh:s}}}e(`title|로키 게임 제작 스튜디오|Roky Game Studio|ロキ ゲーム制作スタジオ|洛基游戏制作工作室
example|초승달 베기|Crescent cut|三日月斬り|新月斩
untitled|새 프로젝트|Untitled project|新規プロジェクト|新建项目
back|Roky Studio로 돌아가기|Back to Roky Studio|Roky Studio に戻る|返回 Roky Studio
newTab|새 탭|New tab|新規タブ|新标签页
menu|프로젝트 메뉴|Project menu|プロジェクトメニュー|项目菜单
save|파일로 저장|Save to file|ファイルに保存|保存为文件
saved|자동 저장됨|Saved locally|自動保存済み|已自动保存
saving|저장 중|Saving|保存中|正在保存
failed|저장 실패 · 다시 시도|Save failed · Retry|保存失敗・再試行|保存失败 · 重试
conflict|다른 탭에서 수정됨|Changed in another tab|他のタブで変更あり|其他标签页已修改
offline|파일 저장만 가능|File saves only|ファイル保存のみ|仅可保存为文件
auto|브라우저 자동 저장|Browser autosave|ブラウザーに自動保存|浏览器自动保存
rename|이름 변경|Rename|名前を変更|重命名
project|프로젝트|Project|プロジェクト|项目
open|프로젝트 열기|Open project|プロジェクトを開く|打开项目
create|새로 만들기|New project|新規作成|新建项目
resetDemo|예제 열기|Open demo|サンプルを開く|打开示例
demoWave|여우의 인사|A fox waves hello|キツネのあいさつ|狐狸的问候
demoMagic|별빛 소환|Star summoning|星の召喚|星光召唤
demoActor|3D 캐릭터 · 검기 궤적|3D character · Sword trail|3Dキャラ・剣の軌跡|3D 角色 · 剑光
demoDrawing|그림 리깅 · 손에 붙는 별|2D puppet · Hand sparkles|絵のリグ・手元の星|2D 绑定 · 手部星光
demoEffects|마법진 · 변형 키 애니메이션|Magic circle · Transform keys|魔法陣・変形キー|魔法阵 · 变换关键帧
dropHere|파일을 놓아 열기|Drop a file to open it|ファイルをドロップして開く|拖入文件打开
dropTypes|프로젝트, GLB, BVH, 그림, 영상 중 하나를 놓으세요.|Drop one project, GLB, BVH, image or video.|プロジェクト、GLB、BVH、画像、動画を1つドロップしてください。|请拖入一个项目、GLB、BVH、图片或视频。
recover|이전 자동 저장본|Previous autosave|前の自動保存|上个自动存档
recoverInfo|직전 저장본으로 돌아갑니다. 실행 취소로 복구할 수 있어요.|Restore the previous save. You can undo this change.|直前のデータに戻します。取り消しできます。|恢复上个版本。此操作可以撤销。
resetInfo|현재 장면을 교체합니다. 이전 작업은 실행 취소로 되돌릴 수 있어요.|Replace this scene. Use Undo to return to it.|シーンを変更します。元に戻すこともできます。|替换当前场景，可撤销此更改。
restoreError|저장본을 열 수 없어 원본을 보존했습니다. 파일로 저장하세요.|Local copy unreadable. It was preserved. Save to a file.|保存データを開けません。原本は保持しました。ファイルに保存してください。|无法打开存档，已保留原件。请保存为文件。
recovered|직전 백업을 불러왔습니다. 손상된 원본은 그대로 두었습니다.|Recovered a backup. Original kept unchanged.|バックアップを復元しました。元データは残しています。|已恢复备份，保留了原存档。
privacy|카메라 영상은 전송하거나 저장하지 않습니다. 관절 값과 불러온 모델·그림은 이 브라우저에 저장됩니다. 브라우저 데이터를 지우기 전에 파일로 백업하세요.|Camera video is never saved or uploaded. Motion, models and art stay in this browser. Save a file before clearing browser data.|カメラ映像は保存・送信しません。動作、モデル、絵はブラウザーに保存されます。データを消す前にファイルに保存してください。|不上传或保存相机画面。动作、模型和绘图保存在此浏览器中。清除数据前请备份文件。
backupHelp|다른 탭의 저장본을 보호하기 위해 자동 저장이 멈췄습니다. 파일로 저장 후 새로고침하세요.|Autosave paused to protect another tab’s work. Save a file and reload.|他のタブの変更を保護するため自動保存を停止しました。ファイルに保存してから再読み込みしてください。|为保护其他标签页的修改，已暂停自动保存。请保存为文件并刷新。
fileOnly|로컬 저장소를 쓸 수 없습니다. 작업을 파일로 보관하세요.|Browser storage unavailable. Please save a file.|ブラウザーに保存できません。ファイルに保存してください。|浏览器存储不可用，请保存为文件。
noBackup|이전 저장본이 없습니다.|No previous save.|前の保存データがありません。|暂无上个版本。
badProject|프로젝트 형식이나 데이터 범위를 확인하세요.|Check the project format and values.|形式とデータの範囲を確認してください。|请检查项目格式和数据范围。
done|완료|Done|完了|完成
apply|적용|Apply|適用|应用
cancel|취소|Cancel|キャンセル|取消
close|닫기|Close|閉じる|关闭
delete|삭제|Delete|削除|删除
add|추가|Add|追加|添加
duplicate|복제|Duplicate|複製|复制
up|위로 이동|Move up|上へ|上移
down|아래로 이동|Move down|下へ|下移
undo|실행 취소|Undo|元に戻す|撤销
redo|다시 실행|Redo|やり直す|重做
more|더보기|More|その他|更多
help|도움말|Help|ヘルプ|帮助
settings|설정|Settings|設定|设置
language|언어|Language|言語|语言
capture|모션 캡처|Motion capture|モーション収録|动作捕捉
export|내보내기|Export|書き出し|导出
openFile|파일 열기|Open file|ファイルを開く|打开文件
preview|미리보기|Preview|プレビュー|预览
search|검색|Search|検索|搜索
empty|검색 결과가 없습니다.|No results.|該当なし|无结果
actors|캐릭터|Actors|キャラ|角色
moves|모션|Motion|モーション|动作
draw|드로잉|Draw|お絵描き|绘画
effects|이펙트|Effects|エフェクト|特效
takes|보관함|My clips|クリップ|片段
inspector|속성|Inspector|プロパティ|属性
timeline|타임라인|Timeline|タイムライン|时间轴
library|모션 라이브러리|Motion library|モーション一覧|动作库
models|캐릭터 선택|Characters|キャラ選択|选择角色
fxLibrary|이펙트 라이브러리|Effects library|エフェクト一覧|特效库
myClips|내 모션|My clips|保存した動き|我的动作
all|전체|All|すべて|全部
action|액션|Action|アクション|战斗
basic|기본|Basic|基本|基础
favorites|즐겨찾기|Favorites|お気に入り|收藏
haku|하쿠|Haku|ハク|白狐
yoru|요루|Yoru|ヨル|夜影
bolt|볼트|Bolt|ボルト|闪电
mint|민트|Mint|ミント|薄荷
slash|초승달 베기|Crescent slash|三日月斬り|新月斩
idle|대기|Idle|待機|待机
walk|걷기|Walk|歩く|行走
run|달리기|Run|走る|奔跑
jump|점프|Jump|ジャンプ|跳跃
wave|손 흔들기|Wave|手を振る|挥手
cast|마법 시전|Cast spell|魔法詠唱|施法
punch|연속 펀치|Punch combo|連続パンチ|连击
kick|돌려차기|High kick|ハイキック|高踢
dance|댄스|Dance|ダンス|舞蹈
spin|회전|Spin|回転|旋转
rest|기본 자세|Rest pose|基本姿勢|初始姿势
recording|캡처 모션|Captured motion|収録モーション|捕捉动作
imported|사용자 모션|Custom motion|カスタム動作|自定义动作
motionSettings|모션 설정|Motion settings|モーション設定|动作设置
properties|속성 패널|Inspector panel|プロパティパネル|属性面板
clip|모션 클립|Motion clip|モーションクリップ|动作片段
duration|재생 시간|Duration|長さ|时长
speed|재생 속도|Playback speed|再生速度|播放速度
strength|강도|Intensity|強さ|强度
loop|반복 재생|Loop|ループ|循环播放
interpolation|보간 방식|Interpolation|補間方法|插值方式
smooth|부드럽게|Smooth|滑らか|平滑
linear|선형|Linear|線形|线性
hold|단계별|Stepped|ステップ|阶梯
reverse|역순|Reverse|逆順|反向
flip|좌우 반전|Mirror|左右反転|镜像
seam|루프 연결|Close loop|ループ接続|首尾衔接
clean|떨림 보정|Smooth keys|手ブレ補正|平滑关键帧
key|키프레임|Keyframe|キーフレーム|关键帧
addKey|키프레임 추가|Add keyframe|キー追加|添加关键帧
removeKey|키프레임 삭제|Delete keyframe|キー削除|删除关键帧
copyKey|자세 복사|Copy pose|姿勢コピー|复制姿势
pasteKey|자세 붙이기|Paste pose|姿勢を貼り付け|粘贴姿势
play|재생|Play|再生|播放
pause|일시정지|Pause|一時停止|暂停
game|플레이 가능한 게임|Playable game|プレイできるゲーム|可玩游戏
playTest|플레이 테스트|Playtest|テストプレイ|试玩
gameTitle|별빛 수호자|Star keeper|星の守り人|星光守护者
gameGoal|{t}초 안에 별 {n}개를 모으세요. 붉은 가시는 스킬로 깨뜨리세요.|Collect {n} stars in {t}s. Use your skill to break red spikes.|{t}秒で星を{n}個集めよう。赤いトゲはスキルで壊せます。|在 {t} 秒内收集 {n} 颗星。使用技能击破红色尖刺。
gameGoalCount|목표 별 개수|Target stars|目標の星の数|目标星数
gameDuration|제한 시간|Time limit|制限時間|时间限制
gameTheme|배경|Setting|背景|背景
gameNight|달빛 고개|Moonlit pass|月明かりの峠|月光山口
gameDawn|노을 숲|Sunset forest|夕暮れの森|日落森林
gameImpact|스킬 발동 프레임|Skill impact frame|スキル発動フレーム|技能触发帧
gameHint|선택 구간을 스킬로 사용합니다. 슬라이더로 발동 순간을 고르세요. 만든 HTML은 브라우저에서 바로 열립니다.|Your selected motion becomes a skill. Scrub to set the impact. Open the saved HTML in a browser.|選択区間がスキルになります。スライダーで発動の瞬間を選びます。保存した HTML はブラウザーで開けます。|选中动作将作为技能。拖动滑块选择触发时刻。保存的 HTML 可直接在浏览器中打开。
gameBuild|게임 만들기|Build game|ゲームを作成|生成游戏
startGame|게임 시작|Start game|ゲーム開始|开始游戏
retryGame|한 번 더|Play again|もう一度|再玩一次
resumeGame|계속하기|Resume|再開|继续
restartGame|처음부터|Restart|やり直す|重新开始
gameMove|이동|Move|移動|移动
gameAction|스킬|Skill|スキル|技能
gameLeft|왼쪽 이동|Move left|左移動|向左移动
gameRight|오른쪽 이동|Move right|右移動|向右移动
gameWin|별을 다 모았어요!|All stars collected!|星を集めました！|集齐星星！
gameLose|도전 종료|Round over|チャレンジ終了|挑战结束
gameControls|← →  이동　Space  스킬　P  일시정지|← →  Move　Space  Skill　P  Pause|← →  移動　Space  スキル　P  一時停止|← →  移动　空格  技能　P  暂停
gameTouch|좌우로 드래그해서 이동|Drag left or right to move|左右にドラッグして移動|左右拖动移动
gameTime|남은 시간|Time left|残り時間|剩余时间
gameLife|남은 생명|Lives|残りライフ|剩余生命
gameReady|준비|Ready|準備|准备
gamePaused|잠시 멈춤|Paused|一時停止|暂停中
reduceGame|화면 흔들림 줄이기|Reduce screen shake|画面の揺れを減らす|减少画面抖动
soundGame|효과음|Sound effects|効果音|音效
noGameSound|소리 사용 불가|Sound unavailable|音声なし|声音不可用
prev|이전 프레임|Previous frame|前のフレーム|上一帧
next|다음 프레임|Next frame|次のフレーム|下一帧
home|처음으로|First frame|先頭へ|首帧
end|끝으로|Last frame|末尾へ|末帧
fps|프레임 속도|Frame rate|フレームレート|帧率
frames|프레임 수|Frames|フレーム数|帧数
frame|프레임|Frame|フレーム|帧
in|시작|In|開始|起点
out|끝|Out|終了|终点
range|재생 구간|Playback range|再生範囲|播放范围
cut|선택 구간 자르기|Trim to range|範囲を切り出す|裁剪到所选范围
reset|초기화|Reset|リセット|重置
show|표시|Show|表示|显示
hide|숨기기|Hide|非表示|隐藏
solo|효과만 보기|Effects only|効果のみ|仅看特效
orbitView|화면 회전|Orbit|視点を回転|旋转视图
pan|화면 이동|Pan|平行移動|平移
grid|바닥 격자|Floor grid|グリッド|地面网格
bones|뼈대 표시|Show rig|骨格を表示|显示骨骼
zoomIn|확대|Zoom in|拡大|放大
zoomOut|축소|Zoom out|縮小|缩小
fit|시점 초기화|Reset view|視点リセット|重置视图
expand|작업 화면 확대|Expand viewport|表示を拡大|放大视口
collapse|작업 화면 복원|Restore viewport|表示を戻す|还原视口
view|카메라 뷰|Camera view|カメラ視点|相机视图
free|자유 시점|Free view|自由視点|自由视角
front|정면|Front|正面|正面
side|측면|Side|横|侧面
backView|후면|Back|背面|背面
quarter|쿼터뷰|Quarter view|斜め上|四分之三
viewHelp|드래그로 회전 · 휠로 확대|Drag to orbit · Scroll to zoom|ドラッグで回転・ホイールで拡大|拖动旋转 · 滚轮缩放
poseHelp|관절을 선택한 뒤 드래그로 회전|Drag a joint to rotate|関節をドラッグして回転|拖动关节旋转
`);e(`pose|자세 편집|Pose editor|ポーズ編集|编辑姿势
character|캐릭터|Character|キャラクター|角色
joint|관절|Joint|関節|关节
joints|관절 조정|Joint controls|関節を調整|关节调整
hips|골반|Hips|腰|髋部
chest|가슴|Chest|胸|胸部
head|머리|Head|頭|头部
rArm|오른쪽 팔|Right upper arm|右上腕|右上臂
rFore|오른쪽 팔꿈치|Right elbow|右肘|右肘
rHand|오른손|Right hand|右手|右手
lArm|왼쪽 팔|Left upper arm|左上腕|左上臂
lFore|왼쪽 팔꿈치|Left elbow|左肘|左肘
lHand|왼손|Left hand|左手|左手
lThigh|왼쪽 허벅지|Left thigh|左もも|左大腿
lShin|왼쪽 무릎|Left knee|左膝|左膝
lFoot|왼발|Left foot|左足|左脚
rThigh|오른쪽 허벅지|Right thigh|右もも|右大腿
rShin|오른쪽 무릎|Right knee|右膝|右膝
rFoot|오른발|Right foot|右足|右脚
pos|몸 전체 위치|Body position|全身の位置|整体位置
face|표정|Expression|表情|表情
lGrip|왼손가락|Left fingers|左手の指|左手指
rGrip|오른손가락|Right fingers|右手の指|右手指
thumb|엄지|Thumb|親指|拇指
index|검지|Index|人差し指|食指
middle|중지|Middle|中指|中指
ring|약지|Ring|薬指|无名指
pinky|소지|Pinky|小指|小指
eyeL|왼쪽 눈 감기|Close left eye|左目を閉じる|闭左眼
eyeR|오른쪽 눈 감기|Close right eye|右目を閉じる|闭右眼
mouth|입 벌리기|Open mouth|口を開く|张嘴
smile|미소|Smile|笑顔|微笑
autoKey|조절하면 현재 프레임에 키가 생깁니다.|Edits create a key at the playhead.|変更すると現在の位置にキーを作成します。|调整时自动创建关键帧。
held|검을 든 왼손은 주먹으로 고정됩니다.|The sword locks the left hand in a fist.|剣を持つ左手は握ったままです。|握剑时左手保持握拳。
weapon|검 장착|Equip sword|剣を持つ|装备剑
importModel|GLB 불러오기|Import GLB|GLB 読み込み|导入 GLB
modelHint|텍스처를 포함한 GLB · 최대 24 MB|Self-contained GLB · up to 24 MB|埋め込み式 GLB · 最大 24 MB|内嵌资源的 GLB · 最大 24 MB
mapping|관절 연결|Map joints|関節を割り当て|关节映射
matched|연결된 관절|Mapped joints|接続済み|已连接关节
static|연결된 뼈가 없어 모델 전체만 움직입니다.|No joints mapped. Only the root moves.|関節が未設定のため全体のみ動きます。|没有映射关节，仅整体移动。
unmapped|미연결|Unmapped|未設定|未映射
mappingHint|모델에서 같은 역할을 하는 뼈를 고르세요. 한 뼈는 한 번만 연결할 수 있습니다.|Choose the matching bone for each joint. Use each bone once.|各関節に対応するボーンを一度ずつ指定してください。|为各关节选择对应骨骼。每根骨骼仅可映射一次。
mappedFingers|현재 연결된 손가락 {n} / 10개 · 손목을 적용하면 다시 확인합니다.|Fingers linked now · {n} / 10. Applying a wrist change checks again.|接続中の指 {n} / 10 本。手首の変更を適用すると再判定します。|已连接手指 {n} / 10。应用手腕设置后重新检测。
duplicateBone|같은 뼈가 두 번 선택됐습니다.|Each bone may only be used once.|同じボーンが選択されています。|骨骼重复。
badModel|GLB 파일을 확인하세요. 외부 리소스와 Draco 압축은 지원하지 않습니다.|Check the GLB. External files and Draco are unsupported.|GLB を確認してください。外部ファイルと Draco 圧縮は非対応です。|请检查 GLB。不支持外部文件和 Draco 压缩。
externalModel|외부 주소를 참조하는 모델입니다. 리소스를 포함한 GLB로 저장해 주세요.|Please embed all assets in the GLB.|外部参照があります。全データを GLB に埋め込んでください。|请将所有资源嵌入 GLB。
webgl|외부 모델은 WebGL 2가 필요합니다.|Custom models need WebGL 2.|外部モデルには WebGL 2 が必要です。|导入模型需要 WebGL 2。
arc|검기 궤적|Blade trail|剣の軌跡|剑气轨迹
spark|불꽃 입자|Sparks|火花|火花粒子
rune|마법진|Magic circle|魔法陣|魔法阵
fire|화염|Flame|炎|火焰
shock|충격파|Shockwave|衝撃波|冲击波
boltFX|번개|Lightning|稲妻|闪电
snow|눈보라|Snowfall|雪|飘雪
petal|꽃잎|Petals|花びら|花瓣
orbit|빛의 고리|Halo|光輪|光环
nova|폭발|Burst|爆発|爆炸
smoke|연기|Smoke|煙|烟雾
stars|별빛|Starlight|星明かり|星光
center|화면 중앙|Center|中央|中央
floor|발밑|Ground|足元|地面
blade|손잡이|Hilt|柄|剑柄
tip|검 끝|Sword tip|剣先|剑尖
attach|연결 위치|Attach to|追従先|连接点
count|입자 수|Particles|粒子数|粒子数量
angle|각도|Angle|角度|角度
color|색상|Color|色|颜色
glow|발광|Glow|発光|辉光
opacity|불투명도|Opacity|不透明度|不透明度
scale|크기|Size|大きさ|大小
gravity|중력|Gravity|重力|重力
behind|캐릭터 뒤에 배치|Behind character|背面に配置|置于角色后方
randomize|입자 재배치|Shuffle particles|粒子を再配置|重新排列粒子
addFx|이펙트 추가|Add effect|効果を追加|添加特效
editFx|이펙트 편집|Edit effect|効果を編集|编辑特效
fxHelp|선택하면 타임라인에 레이어가 추가됩니다.|Select to add a layer to the timeline.|選択するとレイヤーが追加されます。|选择特效添加至时间轴。
maxLayer|이펙트는 12개까지 쌓을 수 있습니다.|Up to 12 effect layers.|レイヤーは12個までです。|最多支持 12 个特效图层。
clipHelp|현재 모션을 보관한 뒤 다른 캐릭터나 그림에 다시 적용해 보세요.|Save your motion, then reuse it on another character or drawing.|保存した動作を他のキャラや絵に適用できます。|保存动作后可将其应用于其他角色或绘图。
stash|현재 모션 보관|Save current clip|動きを保存|保存当前动作
stored|보관함에 추가했습니다.|Clip saved.|クリップを保存しました。|已存入片段。
maxTakes|보관함에는 12개까지 저장할 수 있어요.|This project holds 12 saved clips.|保存できるクリップは12個までです。|此项目最多保存 12 个片段。
artTitle|그림 리깅|Drawing rig|絵のリギング|绘图绑定
drawing|내 그림|My drawing|自分の絵|我的绘图
editArt|그림·관절 편집|Edit art & joints|絵と関節を編集|编辑绘图和关节
importArt|이미지 불러오기|Import image|画像を読み込む|导入图片
newArt|직접 그리기|Draw from scratch|新しく描く|新建绘图
fox|여우 예제|Fox example|キツネの例|狐狸示例
artHint|팔다리가 떨어져 있는 정면 그림이 잘 움직여요. 캔버스에서 관절을 맞춘 뒤 모션을 고르세요.|Use a front view with space between limbs. Position the joints, then pick a motion.|手足を離した正面の絵がおすすめです。関節を合わせて動きを選びます。|请使用四肢分开的正面图。调整关节后选择动作。
pen|펜|Brush|ブラシ|画笔
eraser|지우개|Eraser|消しゴム|橡皮擦
fill|채우기|Fill|塗りつぶし|填充
line|직선|Line|直線|直线
pins|관절 배치|Place joints|関節を配置|放置关节
removeBg|흰 배경 지우기|Remove white edges|白い背景を消す|去除白色背景
guide|관절 가이드|Joint guide|関節ガイド|关节参考
dragPins|점 15개를 그림의 머리와 각 관절로 끌어다 놓으세요.|Drag the 15 pins onto the head and joints.|15個の点を頭と各関節へ移動します。|将 15 个点拖至头部和各关节。
blankImage|그림을 그리거나 이미지를 불러오세요.|Draw or import an image first.|絵を描くか画像を読み込んでください。|请先绘制或导入图片。
badImage|20 MB 이하의 PNG, JPEG, WebP 이미지를 선택하세요.|Use a PNG, JPEG or WebP up to 20 MB.|20 MB 以下の PNG、JPEG、WebP を選んでください。|选择不超过 20 MB 的 PNG、JPEG 或 WebP。
`);e(`startCamera|카메라 켜기|Start camera|カメラを開始|打开相机
video|영상에서 추출|Use a video|動画から抽出|从视频提取
stop|중지|Stop|停止|停止
record|녹화 시작|Record motion|収録開始|开始录制
finish|녹화 완료|Finish recording|収録完了|结束录制
takeName|녹화|Take|テイク|录制
loadTracker|인식 모델을 시작할 수 없습니다. 브라우저를 업데이트하고 다시 시도하세요.|Tracker unavailable. Update the browser and retry.|認識を開始できません。ブラウザーを更新してください。|无法启动识别。请更新浏览器后重试。
opening|카메라 권한 대기 중|Waiting for access|許可待ち|等待权限
loading|모델 준비 중|Loading tracker|モデル準備中|加载模型
live|인식 중|Tracking|認識中|追踪中
waiting|어깨와 전신을 화면 안에 맞춰 주세요.|Keep your shoulders and body in view.|肩と全身を映してください。|请让双肩和全身入镜。
noFrames|인식된 동작이 너무 짧습니다.|Not enough tracked frames.|認識した動きが短すぎます。|有效动作帧不足。
cameraSecure|카메라는 localhost 또는 HTTPS에서 사용할 수 있습니다.|Camera needs localhost or HTTPS.|カメラには localhost か HTTPS が必要です。|相机需要 localhost 或 HTTPS。
cameraDenied|카메라 권한이 꺼져 있습니다. 권한을 허용하거나 영상을 선택하세요.|Camera access denied. Allow it or choose a video.|カメラを許可するか動画を選んでください。|相机未获授权，请允许访问或选择视频。
cameraEnded|카메라나 영상 재생을 확인하세요.|Check the camera or video playback.|カメラや動画を確認してください。|请检查相机或视频播放。
partialCapture|입력이 끊겨 지금까지 인식된 동작을 타임라인에 남겼습니다.|Input interrupted. The tracked part is on the timeline.|入力が途切れました。認識済みの動きをタイムラインに残しました。|输入中断。已识别的动作保留在时间线上。
loadTimeout|인식 준비 시간이 초과됐습니다. 다시 시도하세요.|Tracker timed out. Please retry.|準備がタイムアウトしました。|加载超时，请重试。
badVideo|800 MB 이하의 영상 파일을 선택하세요.|Choose a video up to 800 MB.|800 MB 以下の動画を選んでください。|请选择不超过 800 MB 的视频。
detail|손가락·표정 인식|Fingers & face|指と表情|手指与表情
captureRange|촬영 범위|Framing|撮影範囲|取景范围
cameraAuto|자동|Auto|自動|自动
cameraUpper|상반신|Upper body|上半身|上半身
cameraClose|근접|Close-up|顔・手|近景
framingHelp|가까이서 찍을 땐 손가락·표정 인식을 켜세요. 상반신은 다리를 고정합니다. 옆으로 누운 자세는 전신을 선택하세요.|Turn on Fingers & face for close-ups. Upper body keeps the legs still. Choose Body for sideways poses.|近くで撮るときは「指と表情」をオンにします。上半身では脚が固定されます。横向きに寝るときは全身を選びます。|特写时请开启手指与表情。上半身模式固定腿部。侧卧时请选择全身。
smoothing|떨림 완화|Smoothing|揺れ補正|抖动平滑
captureHelp|카메라는 녹화 시작을 누른 뒤부터, 영상은 재생과 동시에 동작을 기록합니다. 최대 1,800프레임입니다.|Press Record for camera input. Videos record on playback. Limit 1,800 frames.|カメラは収録開始後、動画は再生時に記録します。上限は1,800フレームです。|相机需点击录制，视频播放时自动记录。最多 1,800 帧。
local|영상은 기기에만 머물며 관절 값만 보관합니다.|Video stays here. Only joint data is saved.|映像は送信せず、関節データだけを保存します。|视频仅在本机处理，只保存关节数据。
body|전신|Body|全身|全身
hands|손|Hands|手|手部
tracking|캡처 설정|Tracking|収録設定|捕捉设置
file|파일 형식|File format|形式|文件格式
size|프레임 크기|Frame size|画像サイズ|帧尺寸
step|프레임 간격|Frame step|フレーム間隔|帧间隔
columns|한 줄당 칸|Columns|列数|列数
background|배경|Background|背景|背景
transparent|투명|Transparent|透明|透明
stage|작업 화면|Studio|編集画面|工作视图
white|흰색|White|白|白色
black|검은색|Black|黒|黑色
padding|출력 배율|Output scale|出力倍率|输出缩放
fitOutput|대표 프레임에 배율 맞추기|Fit scale to sampled frames|代表フレームに合わせる|根据抽样帧调整比例
fitOutside|화면 범위를 벗어났습니다. 편집 화면에서 시점을 초기화한 뒤 다시 시도하세요.|Outside the capture area. Reset the editor view and try again.|範囲外です。視点をリセットしてもう一度お試しください。|超出画面范围。请重置视角后再试。
atlas|시트 + 좌표 JSON|Sheet + JSON|シートと JSON|图集 + JSON
sheet|스프라이트 시트|Sprite sheet|スプライトシート|精灵表
png|현재 프레임|Current frame|現在のフレーム|当前帧
gif|움직이는 GIF|Animated GIF|アニメ GIF|动态 GIF
sequence|낱장 PNG 묶음|PNG sequence|連番 PNG|PNG 序列
glb|애니메이션 모델|Animated model|動くモデル|动画模型
bvh|관절 모션|Skeleton motion|骨格モーション|骨骼动作
exportHint|아래 구간을 현재 시점에서 정사각형으로 출력합니다. 격자와 편집 표시는 제외합니다.|Square render from this view. Guides and grid are excluded.|現在の視点で正方形に出力します。ガイドとグリッドは含みません。|按当前视角输出正方形画面，不含网格和编辑标记。
bakeHint|GLB에는 모델과 동작을, BVH에는 표준 뼈대의 동작을 담습니다. 화면 이펙트는 PNG나 GIF로 출력하세요.|GLB includes the model and motion. BVH contains standard rig motion. Use PNG or GIF for effects.|GLB はモデルと動き、BVH は標準骨格の動きです。効果は PNG か GIF で出力します。|GLB 包含模型与动作，BVH 包含标准骨骼动作。特效请用 PNG 或 GIF。
download|다운로드|Download|ダウンロード|下载
bigSheet|이미지가 너무 큽니다. 크기나 열 수를 줄이거나 간격을 늘리세요.|Too large. Reduce size, adjust columns or increase the step.|画像が大きすぎます。サイズ・列数・間隔を調整してください。|图像过大，请缩小尺寸、调整列数或增加间隔。
renderError|출력에 실패했습니다. 크기를 줄여 다시 시도하세요.|Export failed. Try a smaller size.|書き出せません。サイズを小さくしてください。|导出失败，请缩小尺寸重试。
working|작업 중|Working|処理中|处理中
ready|파일을 만들었습니다.|File created.|ファイルを作成しました。|已生成文件。
updates|업데이트 내역|Release notes|更新履歴|更新记录
news|3D 모션, 그림 리깅, 이펙트를 한 타임라인에서 편집합니다.|Edit 3D motion, drawings and effects on one timeline.|3D動作、絵、効果を一つの時間軸で編集します。|在同一时间轴上编辑三维动作、绘图与特效。
feedback|의견 보내기|Feedback|ご意見|意见反馈
ebook|전자책|E-books|電子書籍|电子书
support|더 좋은 앱을 위한 후원|Support this app|アプリを支援|支持本应用
supportText|더 좋은 앱을 만들 수 있도록 후원해 주세요. 앱은 후원 없이도 모두 사용할 수 있습니다.|Optional support helps improve this app. All tools are free to use.|開発を応援できます。全機能は無料です。|赞助有助于改进应用，所有功能均可免费使用。
copyAccount|카카오뱅크 계좌번호 복사|Copy KakaoBank number|口座番号をコピー|复制 KakaoBank 账号
copied|복사했습니다.|Copied.|コピーしました。|已复制。
manual|번호를 직접 선택해 복사하세요.|Select and copy the number.|番号を選んでコピーしてください。|请选择并复制号码。
shortcuts|단축키|Shortcuts|ショートカット|快捷键
quick|빠른 시작|Quick start|はじめに|快速开始
tip4|프로젝트 메뉴에서 ‘게임 만들기’를 선택하세요. 내 동작을 스킬로 쓰는 게임을 시험하고 HTML로 저장할 수 있어요.|Choose Build game in the project menu. Test your move as a skill and save the game as an HTML file.|プロジェクトメニューの「ゲームを作成」で、作った動きをスキルとして試し、HTMLファイルに保存できます。|在项目菜单中选择“生成游戏”，试玩以你的动作为技能的游戏，并保存为 HTML 文件。
tip1|캐릭터와 모션을 고르고 재생하세요. 직접 만든 동작은 보관함에 넣어 두세요.|Pick a character and motion, then play. Save edited motions in My clips.|キャラと動きを選んで再生します。編集後はクリップに保存しましょう。|选好角色和动作后播放。编辑后的动作可存入片段。
tip2|재생선을 옮기고 관절을 조절하면 키프레임이 생깁니다. 다이아몬드를 끌어 시점을 바꾸세요.|Scrub and adjust a joint to create a key. Drag a diamond to retime it.|再生位置を変えて関節を調整するとキーができます。菱形をドラッグして移動します。|移动播放头并调整关节来创建关键帧。拖动菱形调整时间。
tip3|이펙트를 추가한 뒤 트랙 양끝을 끌어 길이를 바꾸세요. 미리보기를 확인하고 내보내세요.|Add effects and drag clip edges to change timing. Preview and export.|効果を追加し、端をドラッグして長さを変えます。確認後に書き出します。|添加特效后拖动轨道两端调整长度，预览后导出。
`);e(`layers|레이어|Layers|レイヤー|图层
projectSize|프로젝트는 96 MiB까지 저장하고 열 수 있습니다. 큰 모델이나 녹화본을 줄여 주세요.|Projects can be up to 96 MiB. Reduce large models or recordings.|プロジェクトの上限は 96 MiB です。モデルや録画を減らしてください。|项目上限为 96 MiB。请减小模型或录制文件。`);e(`directions|출력 방향|Views|出力方向|输出方向
oneView|현재 시점|Current view|現在の視点|当前视角
fourViews|4방향 · 90° 간격|4 views · 90°|4方向 · 90°ずつ|4 方向 · 每 90°
eightViews|8방향 · 45° 간격|8 views · 45°|8方向 · 45°ずつ|8 方向 · 每 45°
multiHint|현재 카메라 높이를 유지하고 정면부터 회전합니다. 방향별 PNG·JSON과 방향 목록을 함께 저장합니다.|Orbit from the front at the current tilt. Includes a PNG and JSON per view and a manifest.|現在の仰角を保って正面から回転します。方向ごとの PNG と JSON、および一覧を保存します。|以当前俯仰角从正面旋转，保存分方向的 PNG、JSON 和方向列表。
prevView|이전 방향|Previous view|前の方向|上一个方向
nextView|다음 방향|Next view|次の方向|下一个方向`);e(`fxKey|변형 키|Transform key|変形キー|变换关键帧
fxKeyHelp|화면의 조준점을 끌어 위치를 바꾸세요. 키를 추가하면 위치·크기·각도·투명도·발광이 프레임 사이에서 변합니다.|Drag the target on the canvas. Add keys to animate position, size, angle, opacity and glow.|画面の照準を動かします。キーで位置、サイズ、角度、透明度と発光を変化させます。|拖动画布上的目标。用关键帧调整位置、大小、角度、透明度和发光。
upFx|레이어 위로|Move layer up|上に移動|图层上移
downFx|레이어 아래로|Move layer down|下に移動|图层下移
moveFx|이펙트 위치|Effect position|効果の位置|特效位置
jumpFx|효과 구간으로 이동|Go to this effect|効果区間へ移動|跳转到特效区间`);e(`append|이어 붙이기|Append clip|後ろに追加|追加片段
joined|연결한 모션|Joined motion|連結モーション|拼接动作
appendHelp|보관한 모션의 재생 구간을 현재 모션 전체 뒤에 붙입니다. 현재 FPS에 맞춰 변환하고 기존 이펙트의 시간은 유지합니다.|Append the saved range to the full current motion. It uses the current FPS and keeps existing effect times.|保存した区間を現在の動作全体の後に追加します。今の FPS に合わせ、効果の位置は維持します。|将已保存的播放区间追加到当前动作的末尾。转换到当前帧率并保留已有特效的时间。
transition|전환 프레임|Transition|つなぎの長さ|过渡帧
clipLimit|모션은 최대 1,800프레임입니다. 먼저 구간을 잘라 주세요.|The limit is 1,800 frames. Trim the motion first.|上限は1,800フレームです。先に短くしてください。|上限为 1,800 帧。请先裁剪动作。`);e(`importBvh|BVH 가져오기|Import BVH|BVH を読み込む|导入 BVH
bvhHelp|Y축이 위인 사람형 BVH를 읽습니다. 모션을 누르면 적용되고, +를 누르면 현재 모션 뒤에 붙습니다.|Import a Y-up humanoid BVH. Select a clip to apply it or choose + to append it.|Y 軸が上の人型 BVH に対応します。選択で適用、＋で末尾に追加します。|支持 Y 轴向上的人形 BVH。选择以应用，点 + 追加到末尾。
badBvh|BVH의 뼈 이름과 채널을 확인하세요. 최대 1,800프레임, 18 MiB까지 지원합니다.|Check the BVH joints and channels. Limit 1,800 frames and 18 MiB.|BVH のボーン名とチャンネルを確認してください。最大 1,800 フレーム、18 MiB です。|请检查 BVH 骨骼和通道。最多 1,800 帧、18 MiB。`);e("emptyOutput|선택한 프레임에 보이는 효과가 없습니다. 재생 구간과 레이어 표시를 확인하세요.|No effects are visible on the sampled frames. Check the range and layer visibility.|選択したフレームに効果がありません。範囲と表示を確認してください。|选取的帧没有可见特效。请检查范围和图层可见性。");e(`myProjects|내 프로젝트|My projects|マイプロジェクト|我的项目
shelfRefresh|목록 새로고침|Refresh list|一覧を更新|刷新列表
shelfNew|현재 작업 보관|Save a copy|作業を保存|保存当前副本
shelfOverwrite|덮어쓰기|Replace|上書き|覆盖
shelfHelp|이 브라우저에 복사본을 보관합니다. 자동 저장과 별개이며 사이트 데이터를 지우면 사라집니다. 중요한 작업은 파일로도 저장하세요.|Copies stay in this browser, separate from autosave. Clearing site data removes them. Download important work too.|自動保存とは別にこのブラウザーに保存します。サイトデータを消すと失われます。大切な作品はファイルにも保存してください。|副本与自动保存分开，保存在此浏览器中。清除网站数据会将其删除。重要作品也请下载到本地。
shelfEmpty|보관한 프로젝트가 없습니다|No saved copies yet|保存した作品はありません|还没有保存的副本
shelfFirst|지금 만든 장면을 첫 번째 프로젝트로 보관해 보세요.|Save your current scene to get started.|今のシーンを最初の作品として保存しましょう。|从保存当前场景开始吧。
shelfConfirmWrite|이 복사본을 현재 작업으로 바꿉니다. 이전 내용은 복구할 수 없습니다.|Replace this copy with your current work? This cannot be undone.|現在の作業で上書きします。以前の内容は復元できません。|用当前作品覆盖此副本？此操作无法撤销。
shelfConfirmDelete|이 복사본을 삭제합니다. 열려 있는 작업은 유지됩니다.|Delete this copy? Your open project stays in the editor.|このコピーを削除します。編集中の作業は残ります。|删除此副本？正在编辑的项目不受影响。
shelfSaved|이 브라우저에 보관했습니다.|Copy saved in this browser.|このブラウザーに保存しました。|已在此浏览器中保存。
shelfRemoved|복사본을 삭제했습니다.|Copy deleted.|コピーを削除しました。|副本已删除。
shelfSpace|브라우저 저장 공간이 부족합니다. 파일로 저장하세요.|Browser storage is full. Save to a file.|容量が不足しています。ファイルに保存してください。|浏览器存储空间不足，请保存为文件。
shelfFull|12칸을 모두 사용했습니다. 기존 복사본을 덮어쓰거나 지워 주세요.|All 12 slots are in use. Replace or delete an existing copy.|12件保存済みです。上書きするか削除してください。|12 个位置均已使用。请覆盖或删除现有副本。
shelfChanged|다른 탭에서 바뀌었습니다. 새 목록을 확인하세요.|Another tab changed this copy. Check the refreshed list.|別のタブで変更されました。一覧を確認してください。|其他标签页已更改此副本。请查看刷新后的列表。
shelfFailed|보관함을 사용할 수 없습니다. 다시 시도하거나 파일로 저장하세요.|Storage is unavailable. Try again or download your work.|保存場所を利用できません。再試行するかファイルに保存してください。|存储不可用。请重试或下载项目。`);e(`onion|잔상 비교 (O)|Onion skin (O)|オニオンスキン (O)|洋葱皮 (O)
ghostGap|비교할 프레임 간격|Frame spacing|比較フレーム間隔|帧间隔
ghostAlpha|잔상 불투명도|Onion skin opacity|残像の不透明度|残影不透明度
ghostPast|이전 자세 표시|Show earlier pose|前のポーズ|显示之前的姿势
ghostFuture|다음 자세 표시|Show later pose|次のポーズ|显示之后的姿势
prevKey|이전 키|Previous key|前のキー|上一关键帧
nextKey|다음 키|Next key|次のキー|下一关键帧
noMoreKeys|이 방향에 동작 키가 없습니다.|No motion key in this direction.|この方向にモーションキーはありません。|此方向没有更多动作关键帧。
pasteJoint|관절만 적용|One joint|関節のみ|仅关节
pasteMirror|좌우 반전 적용|Mirrored pose|反転姿勢|镜像姿势`);e(`recipes|이펙트 레시피|Effect recipes|エフェクトレシピ|特效配方
astralSeal|별의 봉인|Astral seal|星の封印|星之封印
sunImpact|태양 폭발|Solar impact|太陽の爆発|太阳爆发
violetStorm|자줏빛 낙뢰|Violet storm|紫の雷霆|紫电风暴
auroraGuard|오로라 방패|Aurora shield|オーロラシールド|极光护盾
cherryWind|꽃바람|Petal wind|花吹雪|花瓣风
frostBurst|서리 파동|Frost burst|霜の波動|冰霜脉冲
emberArc|홍련 이중 참격|Twin ember arcs|紅蓮二連斬|红莲双斩
silverBloom|초록빛 회복|Verdant healing|緑の回復|翠绿治愈
nativeColors|기본 배색|Original palette|元の色|原始配色
sunsetColors|일몰|Sunset|夕焼け|落日
polarColors|빙하|Glacier|氷河|冰川
mintColors|새싹|Sprout|若葉|新芽
duskColors|황혼|Twilight|たそがれ|暮色
perLayer|레이어별 기본값|Layer defaults|レイヤー別の初期値|各图层默认值
addRecipe|장면에 추가|Add to scene|シーンに追加|添加到场景
burstLayers|레이어|layers|レイヤー|图层
burstHelp|재생 구간 안에서 현재 프레임을 중심으로 배치합니다. 추가 후 레이어별로 편집할 수 있습니다.|The burst fits around the current frame inside the play range. Edit each layer after adding it.|再生範囲内で現在のフレームを中心に配置し、追加後はレイヤーごとに編集できます。|特效将以当前帧为中心放在播放范围内。添加后可以单独编辑每个图层。
burstFull|레이어가 부족해 레시피만 미리 봅니다. 기존 레이어를 줄인 뒤 추가하세요.|The layer limit would be exceeded. Previewing this recipe alone. Free up some layers to add it.|レイヤー数の上限を超えるためレシピだけを表示しています。レイヤーを減らしてから追加してください。|图层数超过上限，仅预览此配方。请先减少现有图层。`);e(`gameMode|게임 규칙|Game mode|ゲームルール|游戏模式
wardTitle|운석 방어전|Meteor ward|隕石防衛戦|陨石防线
wardGoal|{t}초 안에 운석 {n}개를 막으세요. 파란 운석은 방패로 받고 붉은 운석은 스킬로 깨세요.|Stop {n} meteors in {t}s. Block blue ones with your shield. Break red ones with your skill.|{t}秒以内に隕石を{n}個防ごう。青は盾で受け、赤はスキルで壊そう。|{t}秒内挡住{n}颗陨石。用盾接住蓝色陨石，用技能击碎红色陨石。
wardTarget|막을 운석 수|Meteors|隕石の数|陨石数量
wardWin|방어 성공!|The pass is safe!|防衛成功！|防守成功！
titanTitle|천공의 거신|Sky titan|天空の巨神|天空巨神
titanTarget|보스 체력|Titan health|ボスの体力|首领体力
titanGoal|{t}초 안에 거신의 체력 {n}을 깎으세요. 푸른 눈 아래에서 스킬을 쓰면 반격을 막습니다. 중앙은 피해 2배!|Deal {n} damage in {t}s. Use your skill under the blue eye to stop its laser. Center hits deal double damage!|{t}秒以内に体力{n}の巨神を倒そう。青い目の下でスキルを使うと反撃を防げる。中央はダメージ2倍！|{t}秒内对巨神造成{n}点伤害。在蓝眼下方使用技能阻止反击，正中命中造成双倍伤害！
titanWin|거신을 쓰러뜨렸어요!|Titan defeated!|巨神を倒した！|巨神已被击败！
titanOpen|약점 노출|Strike now|弱点露出|攻击弱点
titanEvade|레이저 회피|Dodge|回避|躲避激光
titanDown|반격 차단|Disarmed|反撃阻止|反击已阻止
titanLoad|조준 중|Aiming|照準中|瞄准中`);e(`mp4|영상|Video|動画|视频
webm|영상|Video|動画|视频
frameShape|화면 비율|Aspect ratio|画面比率|画面比例
landscape|가로|Landscape|横長|横屏
portrait|세로|Portrait|縦長|竖屏
square|정사각형|Square|正方形|正方形
videoSize|해상도|Resolution|解像度|分辨率
videoScale|장면 크기|Scene scale|シーンの大きさ|场景大小
greenScreen|크로마키 녹색|Chroma green|クロマキー緑|绿幕
videoHint|재생 구간 전체를 원래 프레임 속도의 무음 영상으로 저장합니다. 편집용 잔상과 관절은 포함되지 않습니다.|Export the whole play range as silent video at the project frame rate. Onion skins and joint markers are excluded.|再生範囲全体を元のフレームレートの無音動画で保存します。残像や関節マーカーは含みません。|以项目帧率保存整个播放范围的无声视频。不包含残影和关节标记。
videoLimit|영상 데이터가 128 MiB를 넘었습니다. 해상도를 낮추거나 구간을 줄이세요.|Video data exceeds 128 MiB. Lower the resolution or shorten the range.|映像が128 MiBを超えました。解像度を下げるか区間を短くしてください。|视频超过 128 MiB。请降低分辨率或缩短范围。
noWebm|이 환경에서는 WebM을 만들 수 없습니다. MP4 또는 PNG 연속 저장을 사용하세요.|This browser cannot encode WebM. Try MP4 or a PNG sequence.|この環境ではWebMを作成できません。MP4または連番PNGをお試しください。|此环境无法编码 WebM，请使用 MP4 或 PNG 序列。
noMp4|이 환경에서는 MP4 인코더를 사용할 수 없습니다. WebM을 선택해 보세요.|MP4 encoding is unavailable here. Try WebM.|この環境ではMP4エンコーダーを使用できません。WebMをお試しください。|此环境没有可用的 MP4 编码器，请尝试 WebM。
videoCodec|인코더가 모든 프레임을 처리하지 못했습니다. 해상도를 낮추거나 WebM으로 저장하세요.|The encoder could not process every frame. Lower the resolution or try WebM.|すべてのフレームを処理できません。解像度を下げるかWebMをお試しください。|编码器未能处理所有帧。请降低分辨率或尝试 WebM。`);e(`shelfStoredList|작업을 보관했습니다. 목록을 다시 불러오세요.|Copy saved. Reload the project list.|保存しました。一覧を再読み込みしてください。|已保存副本。请刷新项目列表。
shelfDeletedList|복사본을 삭제했습니다. 목록을 다시 불러오세요.|Copy deleted. Reload the project list.|削除しました。一覧を再読み込みしてください。|已删除副本。请刷新项目列表。
shelfStaleList|다른 탭에서 변경했습니다. 목록을 다시 불러오세요.|Another tab made a change. Reload the project list.|別のタブで変更されました。一覧を再読み込みしてください。|其他标签页已修改此副本。请刷新项目列表。`);e(`onionLabel|잔상 비교|Onion skin|オニオンスキン|洋葱皮
tipShelf|프로젝트 메뉴의 ‘내 프로젝트’에 최대 12개를 보관하세요. 다른 기기로 옮길 때는 .roky 파일로 저장하세요.|Keep 12 copies in My projects. Save a .roky file to move work to another device.|「マイプロジェクト」に12件まで保存できます。別の端末に移すには .roky で保存します。|在“我的项目”中保存最多 12 个副本。要移到其他设备，请下载 .roky 文件。
tipGhost|잔상 비교에서 빨강은 이전 자세, 파랑은 다음 자세입니다. 자세 편집에서 한 관절만 붙여 넣거나 좌우를 반전할 수 있어요.|Onion skin shows earlier poses in coral and later ones in blue. Paste one joint or a mirrored pose in the pose editor.|赤は前のポーズ、青は次のポーズです。ポーズ編集では関節単体の貼り付けや左右反転もできます。|残影中红色代表之前的姿势，蓝色代表之后的姿势。姿势编辑中可仅粘贴一个关节或镜像整个姿势。
tipBurst|이펙트 레시피 8종을 장면에서 미리 보세요. 한 번에 추가하고 레이어별로 수정할 수 있습니다.|Preview eight effect recipes on your scene. Add a whole burst, then edit its layers individually.|8種類のエフェクトレシピを確認してまとめて追加し、各レイヤーを調整できます。|在场景中预览 8 种特效配方。一键添加后可逐层编辑。
tipModes|게임 만들기에서 별빛 수호자, 운석 방어전, 천공의 거신 중 한 가지를 선택하세요.|Choose Star keeper, Meteor ward or Sky titan in Build game.|「ゲーム作成」で星の守護者、隕石防衛戦、天空の巨神から選べます。|制作游戏时可选择星光守护者、陨石防线或天空巨神。
tipMovie|내보내기에서 가로·세로·정사각형 무음 영상을 만들 수 있습니다. MP4 인코더가 없으면 WebM을 선택하세요.|Export silent landscape, portrait or square videos. Try WebM if MP4 encoding is unavailable.|横・縦・正方形の無音動画を書き出せます。MP4が利用できない場合はWebMを選んでください。|导出横屏、竖屏或正方形无声视频。无法编码 MP4 时请选择 WebM。`);var m={stars:{title:"gameTitle",goal:"gameGoal",win:"gameWin",target:"gameGoalCount"},ward:{title:"wardTitle",goal:"wardGoal",win:"wardWin",target:"wardTarget"},titan:{title:"titanTitle",goal:"titanGoal",win:"titanWin",target:"titanTarget"}};function y(t,r,a){return n(m[t].goal).replace("{n}",r).replace("{t}",a)}export{l as a,h as b,u as c,n as d,m as e,y as f};
