# 에어비트 · AIRBEAT

[게임 열기](https://mcroky.github.io/roky-studio/airbeat/) · [로키스튜디오](https://mcroky.github.io/roky-studio/) · [의견 보내기](https://mcroky.github.io/roky-studio/#feedback)

노트가 원에 닿는 순간 손을 뻗는 리듬 게임입니다. 2027년 1월 3일 웹판 v2.4.0을 기준으로 작성했습니다.

## 곡에 맞는 배경과 노트 안내음

**설정 → 무대 배경**의 기본값은 **곡별 자동**입니다. [Moon Rabbit](https://mcroky.github.io/roky-studio/airbeat/?track=moon)에서는 학과 소나무, [Pixel Pop](https://mcroky.github.io/roky-studio/airbeat/?track=pixel)에서는 픽셀 왕국, [Neon Rush](https://mcroky.github.io/roky-studio/airbeat/?track=rush)에서는 미러볼 라이브가 펼쳐집니다. 12종 모두 첫 레벨부터 사용할 수 있습니다.

- 같은 곡을 반복할 때는 **매번 랜덤**을 골라 보세요. 방금 나온 배경은 한 번 건너뜁니다.
- **배경 직접 선택**을 펼쳐 그림을 누르면 다른 곡에서도 그 배경을 유지합니다.
- **장착 무대**는 레벨 보상으로 얻은 배경을 사용합니다. 프로필에서 무대를 장착할 때도 이 모드로 바뀝니다. 곡별 자동으로 돌아가도 양손 패드 색과 효과는 유지됩니다.
- 흰 테두리가 켜지는 순간이 노트 타이밍입니다. **설정 → 노트 안내음**을 켜면 각 노트의 목표 시각에 짧은 클릭이 납니다. 동시 노트는 한 번 울립니다. 효과음 볼륨을 올리고 들어 보세요. 연습실에서 메트로놈을 켜면 메트로놈이 우선합니다.

## 곡별 온라인 랭킹

[랭킹 열기](https://mcroky.github.io/roky-studio/airbeat/?mode=leaderboard) · [Neon Rush 수동 NORMAL](https://mcroky.github.io/roky-studio/airbeat/?mode=leaderboard&track=rush&level=1&input=manual)

1. 메인 화면의 **랭킹** 또는 **기록실 → 곡별 온라인 랭킹**을 엽니다. 상단의 앨범을 눌러 곡을 고르고 난이도와 조작 방식을 선택합니다. 100곡, 난이도 3개, 카메라와 키보드·터치 두 부문이 각각 분리됩니다.
2. **이 곡 도전**을 누르거나 일반 플레이로 수록곡을 완주하세요. 연습실, 개인 음원, 댄스, 보스전과 운동 코스는 곡별 랭킹에 반영되지 않습니다.
3. 결과 화면의 **곡별 랭킹 보기 · 점수 등록**을 누릅니다. 등록 가능한 최고점을 확인하고 **점수 공개 등록**을 눌러야 공개됩니다. 더 낮은 점수는 기존 기록을 덮어쓰지 않습니다.
4. 상위 50명과 내 순위가 표시됩니다. 동점이면 최대 콤보, 먼저 등록한 시간 순으로 정합니다. 주간 리그와 달리 매주 초기화되지 않습니다. 다른 사람이 등록한 후에는 **순위 새로 고침**을 누릅니다.

기록실과 온라인 순위는 별개입니다. 이전 버전의 기록은 해당 조작 방식의 최고점과 일치하는 노트별 판정이 기기에 남아 있는 경우에만 등록 가능합니다. 한 파일 버전에서는 웹판으로 연결됩니다. 웹판의 오프라인 플레이 기록은 같은 브라우저에서 인터넷에 연결한 뒤 등록할 수 있습니다.

기기에는 등록용 최고점과 노트별 판정을 저장합니다. 공개 등록 시 로키스튜디오 서버에 곡 ID, 난이도, 입력 부문, 노트별 판정과 브라우저의 임의 키를 보냅니다. 서버가 점수와 콤보를 다시 계산하며 공개되는 정보는 이 순위표의 DJ 번호, 점수와 콤보입니다. 서버 순위표에는 별명 식별값과 점수, 콤보, 등록 시각이 남습니다. 판정 배열과 임의 키, 카메라 영상과 음악은 순위표에 저장하지 않습니다.

삭제하려면 등록한 브라우저에서 같은 곡·난이도·조작 방식을 열고 **이 순위표에서 내 기록 삭제**를 누른 뒤 확인하세요. 기기 최고점과 다른 순위표는 유지됩니다. 사이트 데이터를 지우면 조회·삭제 키를 잃습니다. 다른 기기로 키를 옮기거나 하나의 계정으로 합치는 기능은 없습니다.

## 기기별 자동 박자 보정

설정을 바꾸지 않고 수록곡으로 플레이하세요. 음악이 출력되는 시점을 기준으로 동작을 판정합니다. 브라우저가 촬영 시각을 제공하면 해당 정보를 활용하고, 제공하지 않으면 카메라의 실제 프레임 간격으로 촬영 지연을 추정합니다.

- 일반 플레이에서 같은 방식으로 친 단일 노트가 9개 이상 쌓이고 일관된 시간 차가 보이면 이후 입력을 조금씩 보정합니다. 한 번에 최대 14ms씩, 전체 ±95ms 범위에서 조절합니다. 동시 노트, 홀드, 전신 동작, MISS는 학습에서 제외합니다. 연습실, 개인 음원, 도전과 리그에서는 새 값을 학습하지 않습니다.
- **설정 → 자동 박자 보정**에서 카메라, 터치, 키보드의 값을 확인합니다. **기본**은 아직 별도 학습값이 없는 상태입니다. 기기마다 이 브라우저에 따로 기억하며 다른 기기로 내보내지 않습니다. 출력 지연이 큰 환경이 감지되면 일반 출력과 구분해 보정합니다.
- **학습값 초기화**는 기기의 자동 보정값만 지웁니다. 자동 보정을 끄면 저장한 수동값으로 돌아갑니다. 박자 보정 테스트에서 추천값을 직접 적용하면 수동 모드로 전환합니다.
- 손 표시가 영상 프레임 사이에서도 이어집니다. 손목이 잠깐 흐릿해지면 화면에서 서서히 사라지며, 화면에 그린 중간 위치로 점수를 얻지는 않습니다.

## 첫 플레이

1. **플레이 방법 → 직접 해보기**에서 자신의 속도로 네 방향, 동시 입력, 1초 유지를 연습합니다.
2. 곡명 옆의 **100곡**을 누릅니다. 처음이라면 **Rain Check · EASY**로 시작하세요. 84 BPM에 노트 32개로 양손을 번갈아 움직일 수 있습니다.
3. **카메라로 시작** 후 카메라를 허용합니다. 어깨와 양손이 보이는 위치에서 두 손을 어깨 위로 약 1초간 들어 올립니다. 앉아서도 가능합니다. 주변을 비우고 편한 범위로 움직입니다.
4. 카운트다운 중 손을 가슴 앞으로 모읍니다. 왼손은 왼쪽, 오른손은 오른쪽을 담당합니다. 위쪽은 어깨 위로, 아래쪽은 어깨 아래로 뻗고 손을 몸 쪽으로 가져옵니다. 노란 노트는 양손을 함께 쓰고, 꼬리가 있는 노트는 끝까지 유지합니다.

| 위치 | 왼손 | 오른손 |
| --- | --- | --- |
| 위쪽 | W | I |
| 아래쪽 | S | K |

화면에서는 네 구역을 터치합니다. 스페이스 또는 Esc로 일시정지하고 Esc로 이어서 플레이할 수 있습니다. 카메라가 계속 연결된 상태에서는 손을 내렸다가 양손을 들어도 이어집니다. 다가오는 노트에 필요한 쪽 손이 약 0.3초 이상 보이지 않으면 음악과 판정을 잠시 멈춥니다. 손이 다시 연속으로 보이면 카운트다운 후 아직 판정하지 않은 노트 앞에서 이어집니다. 진행 중이던 길게 누르기 노트는 다시 시작합니다. 이미 받은 점수와 콤보는 그대로 유지합니다. 인식이 오래 돌아오지 않거나 끊김이 잦으면 일시정지 화면에서 이어서 플레이할 수 있습니다.

## 스마트폰에서 플레이하기

카메라를 고정하고 두 어깨와 손끝이 보이게 서거나 앉으세요. **팔 뻗는 범위 → 자동**은 세로 영상에서 왼쪽과 오른쪽에 남은 공간을 따로 계산합니다. 손이 잘리는 쪽으로 무리하게 팔을 뻗을 필요가 없습니다.

**설정 → 플레이 화면**에서 기기에 맞게 고르세요. 선택한 모드는 이 기기에 저장됩니다.

| 모드 | 언제 쓰면 좋을까요? |
| --- | --- |
| 자동 | 처음 시작할 때 권합니다. 화면이 계속 느려지면 무대 해상도와 효과를 줄입니다. |
| 가볍게 | 오래 플레이하거나 기기가 뜨거울 때 써 보세요. 무대는 초당 최대 30번 그리고 카메라 분석, 음악, 터치 판정은 따로 처리합니다. |
| 선명하게 | 세부 묘사를 우선합니다. 화면이 끊기면 ‘자동’으로 바꾸세요. |

카메라로 플레이하다 일시정지하면 직전의 **영상 분석 횟수와 처리 시간**을 볼 수 있습니다. 분석이 느려 **가벼운 화면으로 이어하기**가 보이면 이 버튼으로 바로 전환할 수 있습니다. 영상 분석이 계속 늦어 준비 단계에서 연결이 끊기면 **가볍게 재시도**를 누르세요. 낮은 해상도로 카메라를 다시 요청합니다. 카메라 없이도 화면의 네 구역을 두 손가락으로 동시에 누를 수 있습니다.

## [월드 투어](https://mcroky.github.io/roky-studio/airbeat/?mode=tour)

| 모드 | 플레이 방법 |
| --- | --- |
| [보스전](https://mcroky.github.io/roky-studio/airbeat/?mode=bosses) | 첫 보스 Bit Cat은 레벨 1부터 체험할 수 있습니다. 정식 대결은 레벨 5부터 5레벨마다 열립니다. 노란 테두리 노트는 피해가 두 배입니다. 공격 한 묶음의 60% 이상을 맞혀 방패를 지키고, 방패가 하나 이상 남은 상태에서 체력을 0으로 만드세요. |
| [캐릭터](https://mcroky.github.io/roky-studio/airbeat/?mode=closet) | 아바타 6명, 의상 8벌, 장비 11종, 타격 이펙트 7종을 조합합니다. 의상은 무대 테두리, 헤드폰은 카메라 손 궤적의 색을 바꿉니다. 모든 조합의 점수와 판정은 같습니다. |
| [운동 코스](https://mcroky.github.io/roky-studio/airbeat/?mode=exercise) | 5분, 10분, 20분 중 하나를 고릅니다. 펼쳐서 선곡 목록을 확인하고 **다른 선곡**으로 바꿀 수 있습니다. 준비와 곡 전환, 일시정지를 제외한 음악 시간입니다. 10% 이상 적중한 완주 기록을 최근 180건까지 저장하며 카메라와 수동 시간을 분리합니다. |
| [전신 댄스](https://mcroky.github.io/roky-studio/airbeat/?mode=dance) | 두 어깨부터 양쪽 무릎까지 화면에 넣고 똑바로 선 뒤 두 손을 올립니다. 가운데 링이 좁아질 때 표시 방향으로 몸을 기울이거나 살짝 앉았다가 중앙으로 돌아오세요. 키보드는 ←, →, ↓, 터치는 하단의 동작 버튼을 사용합니다. |
| [고스트 대전](https://mcroky.github.io/roky-studio/airbeat/?mode=ghost) | 일반 플레이에서 만든 내 최고 기록과 겨루거나 친구에게 결과 카드의 QR 또는 링크를 전달하세요. 노트별 판정으로 재현한 상대의 점수와 콤보, 내 점수 차이가 플레이 중 표시됩니다. |
| [시즌](https://mcroky.github.io/roky-studio/airbeat/?mode=season) | 한국 시간 월요일 0시에 주간 미션 4개가 시작됩니다. 완주 3회, 서로 다른 4곡, PERFECT 140회, 월드 투어의 보스·댄스·운동 중 하나를 완주하면 각각 별 하나와 45 XP를 받습니다. 네 주 동안 별 6개를 모으면 해당 시즌 의상을 계속 소장합니다. 의상은 네 시즌마다 순환합니다. |
| [온라인 리그](https://mcroky.github.io/roky-studio/airbeat/?mode=league) | 한 주 동안 같은 NORMAL 곡에 도전합니다. 카메라와 키보드·터치의 순위가 각각 있습니다. 세계 순위, 선택한 지역 순위, 국가·지역별 상위 3명의 점수 합계를 봅니다. **점수 공개 등록**을 눌러야 기록이 올라갑니다. |

**핸즈프리**는 월드 투어 화면에서 켭니다. 수록곡 일반 플레이와 믹스의 카메라 결과 화면에서 최대 30초간 작동합니다. 먼저 두 손을 내리고 왼손을 올리면 다시 하기, 오른손은 곡 바꾸기, 양손은 표시된 곡 시작입니다. 자세를 약 1초간 유지하세요. 매 동작 후에는 양손을 내립니다. **카메라 끄기**를 누르거나 게임이 배경으로 가면 즉시 종료합니다.

### 보스와 첫 승리 보상

| 레벨 | 보스 | 수록곡 | 난이도 | 첫 승리 장비 | 추가 XP |
| ---: | --- | --- | --- | --- | ---: |
| 5 | Bit Cat | Pixel Pop | EASY | Bass Paw | 100 |
| 10 | Kongo | Limewire | EASY | Flare | 110 |
| 15 | Tsunami | Coral Bay | NORMAL | Tidal | 120 |
| 20 | Kitsune | Moon Rabbit | NORMAL | Spirit | 130 |
| 25 | Onyx | Night Shift | NORMAL | Obsidian | 140 |
| 30 | Tempest | Skybound | NORMAL | Thunder | 150 |
| 35 | Corvid | Redline | NORMAL | Wing | 160 |
| 40 | Sub Zero | Laser Court | HARD | Echo | 170 |
| 45 | Pyra | Iron Howl | HARD | Inferno | 180 |
| 50 | Astral | Crown Gate | HARD | Nova | 최대 레벨 |

체험판에서는 경험치와 장비를 지급하지 않습니다. 추가 경험치는 레벨 50까지 남은 양을 한도로 합니다. 운동, 전신 댄스, 보스전 점수는 일반 곡 최고 기록에 섞이지 않습니다.

## 취향별로 듣고 고르기

100곡 모두 첫 레벨부터 고를 수 있습니다. 제목, 장르, BPM으로 검색하세요. 예를 들어 ‘국악’으로 검색하면 **Moon Rabbit**, ‘트로트’로 검색하면 **Lucky Night**이 나옵니다. 커버를 누르면 약 12초 동안 미리 듣고, 하트로 좋아하는 곡을 모읍니다.

**곡 선택 → 추천 믹스**에서 세 곡씩 묶은 테마 34개와 개인 추천을 볼 수 있습니다. 개인 추천은 이 기기의 하트와 플레이 기록을 참고해 아직 해 보지 않은 곡도 골라 줍니다. 마음에 드는 묶음을 고른 뒤 난이도와 입력 방식을 선택합니다. 결과에서 다음 곡을 누르면 세 곡의 합계 점수에 도전할 수 있습니다. 검색 결과나 하트 목록에서 2~3곡을 무작위로 묶을 수도 있습니다.

| 추천 믹스 | 곡 순서 | BPM | 재생 시간 |
| --- | --- | --- | ---: |
| [가볍게 시작](https://mcroky.github.io/roky-studio/airbeat/?mix=easyRide) | Rain Check → Café Sol → Sunset Drive | 84 → 96 → 100 | 3:42 |
| [우리 가락과 K팝](https://mcroky.github.io/roky-studio/airbeat/?mix=kBeat) | Moon Rabbit → Candy Signal → Lucky Night | 112 → 122 → 132 | 3:24 |
| [주말 카페](https://mcroky.github.io/roky-studio/airbeat/?mix=cafe) | Velvet Steps → Sunday Walk → Blue Hour | 90 → 102 → 132 | 3:16 |
| [여름 바다](https://mcroky.github.io/roky-studio/airbeat/?mix=waves) | Mango Club → Coral Bay → Fuego | 104 → 106 → 168 | 3:03 |
| [댄스 플로어](https://mcroky.github.io/roky-studio/airbeat/?mix=party) | Limewire → Mirrorball → Loopline | 110 → 118 → 130 | 3:09 |
| [심야 비트](https://mcroky.github.io/roky-studio/airbeat/?mix=midnight) | Block Party → Deep Pulse → Ice Blink | 94 → 116 → 148 | 3:50 |
| [게임 속 모험](https://mcroky.github.io/roky-studio/airbeat/?mix=arcade) | Pixel Pop → Cloud Nine → Boss Bloom | 144 → 150 → 152 | 3:31 |
| [나이트 드라이브](https://mcroky.github.io/roky-studio/airbeat/?mix=nightRun) | Neon Rush → Night Shift → Laser Court | 128 → 136 → 142 | 3:36 |
| [점점 빠르게](https://mcroky.github.io/roky-studio/airbeat/?mix=speed) | Skybound → Iron Howl → Afterburn | 138 → 156 → 174 | 3:04 |
| [록 페스티벌](https://mcroky.github.io/roky-studio/airbeat/?mix=festival) | Kickflip → Redline → Petal Chase | 164 → 168 → 176 | 3:41 |
| [팝 한 스푼](https://mcroky.github.io/roky-studio/airbeat/?mix=refresh) | Sea Glass → Lemon Soda → Cherry Circuit | 96 → 114 → 120 | 3:06 |
| [아이돌 무대](https://mcroky.github.io/roky-studio/airbeat/?mix=heart) | Haeundae → Flash Heart → First Stage | 116 → 128 → 150 | 2:58 |
| [우리 장단](https://mcroky.github.io/roky-studio/airbeat/?mix=heritage) | Starlit Palace → Peach Blossom → Fire Drum | 110 → 130 → 146 | 3:04 |
| [열대 리듬](https://mcroky.github.io/roky-studio/airbeat/?mix=summerBeat) | Orange Plaza → Palm Shade → Copa Libre | 96 → 100 → 126 | 3:01 |
| [서울의 밤](https://mcroky.github.io/roky-studio/airbeat/?mix=coast) | Han River → Euljiro → Echo Club | 94 → 104 → 124 | 3:12 |
| [느린 오후](https://mcroky.github.io/roky-studio/airbeat/?mix=slow) | Moss Garden → Slow Motion → Olive Street | 78 → 84 → 90 | 3:04 |
| [고개가 절로](https://mcroky.github.io/roky-studio/airbeat/?mix=headnod) | Velour → Honeycomb → Purple Concrete | 88 → 92 → 98 | 3:09 |
| [중저음 주의](https://mcroky.github.io/roky-studio/airbeat/?mix=heavy) | Tilt Shift → Snow Blind → Train Transfer | 140 → 144 → 150 | 3:02 |
| [세계 여행](https://mcroky.github.io/roky-studio/airbeat/?mix=journey) | Jade Kite → Saffron Sky → Dune Rider | 100 → 106 → 116 | 2:52 |
| [클럽 입장](https://mcroky.github.io/roky-studio/airbeat/?mix=floor) | Trade Winds → Ion Field → Hydraulic | 118 → 126 → 128 | 2:58 |
| [파워 부스터](https://mcroky.github.io/roky-studio/airbeat/?mix=burst) | Paper Planes → Silver Lining → Candy Crusher | 124 → 132 → 170 | 2:58 |
| [통기타 소풍](https://mcroky.github.io/roky-studio/airbeat/?mix=strings) | Fresh Linen → Blue Porch → Cedar Run | 102 → 108 → 126 | 3:02 |
| [기타 솔로](https://mcroky.github.io/roky-studio/airbeat/?mix=jam) | Hollow Earth → Comet Trail → River Rush | 118 → 144 → 160 | 2:55 |
| [한계 돌파](https://mcroky.github.io/roky-studio/airbeat/?mix=storm) | Blacksmith → Brass Knuckles → Meteor Rain | 168 → 172 → 174 | 3:00 |
| [심야 고속도로](https://mcroky.github.io/roky-studio/airbeat/?mix=pulseCity) | Turbo Lane → Vector Zone → Prism Rally | 106 → 112 → 158 | 3:03 |
| [동네 오락실](https://mcroky.github.io/roky-studio/airbeat/?mix=cabinet) | Pinball Club → Bubble Mode → Extra Life | 120 → 128 → 164 | 3:06 |
| [롤러장](https://mcroky.github.io/roky-studio/airbeat/?mix=vinylNight) | Tape Deck → Roller Rink → Sun Arcade | 108 → 114 → 118 | 2:56 |
| [성으로 가는 길](https://mcroky.github.io/roky-studio/airbeat/?mix=castleRun) | Summit Bell → Clockwork Castle → Runestone | 96 → 112 → 144 | 3:03 |
| [비밀 임무](https://mcroky.github.io/roky-studio/airbeat/?mix=spy) | Velvet Heist → Zero Gravity → Stage Hazard | 124 → 136 → 150 | 3:01 |
| [마지막 결전](https://mcroky.github.io/roky-studio/airbeat/?mix=finale) | Victory Lap → Queen of Tides → Crown Gate | 120 → 128 → 160 | 2:57 |
| [해변의 춤](https://mcroky.github.io/roky-studio/airbeat/?mix=bay) | Cielo Azul → Scarlet Shoes → Pearl Island | 98 → 116 → 128 | 2:59 |
| [거리 축제](https://mcroky.github.io/roky-studio/airbeat/?mix=street) | Guava Punch → Old Harbor → Bahia Breeze | 110 → 120 → 130 | 3:05 |
| [북소리를 따라](https://mcroky.github.io/roky-studio/airbeat/?mix=drums) | Ember Parade → Tiger Step → Midnight Fiesta | 122 → 140 → 156 | 3:02 |
| [막차를 타고](https://mcroky.github.io/roky-studio/airbeat/?mix=lastTrain) | Sunset Drive → Crosswalk → Redline | 100 → 136 → 168 | 3:50 |

## 내 레벨

첫 화면의 **LV**를 누르면 무대 꾸미기, 장르 수집과 최근 12판의 기록을 볼 수 있습니다. 결과 화면에서 경험치 막대를 누르면 그 판에서 받은 XP를 항목별로 확인합니다.

- 수록곡을 끝까지 플레이하고 노트를 10% 이상, 최소 4개 맞히면 난이도, 정확도, 콤보에 따라 경험치를 받습니다. 연습실과 튜토리얼, 내 음악은 제외합니다.
- 한 곡에서 처음 60만 점 이상을 얻으면 40 XP를 받습니다. 최고 기록을 경신하면 15 XP, 오늘의 도전에서 새로 받은 별 하나당 35 XP를 받습니다. 한 판에서 첫 클리어와 기록 경신 보너스 중 하나만 붙습니다.
- 열 가지 장르별로 60만 점 이상을 얻은 곡의 커버가 켜집니다. 한 장르의 1번째, 3번째, 5번째, 8번째, 10번째 커버를 켤 때 각각 25, 65, 120, 130, 180 XP를 추가로 받습니다.
- 2레벨의 **Sunrise**부터 50레벨의 **Aurora X**까지 새 무대가 열립니다. 기본 무대를 포함해 10종입니다. 무대를 바꾸면 배경, 양손의 색과 적중 효과가 바뀝니다. 칭호는 **Rookie**부터 **Air Master**까지 11개이며 현재 레벨에 맞춰 표시합니다.

## 음악과 기록

- **연습실**에서 8마디, 16마디 또는 전체를 골라 65%, 85%, 100% 속도로 연습합니다. 세 번 반복과 박자음도 선택할 수 있습니다. 결과 화면에서는 놓친 노트가 많은 구간을 추천합니다.
- **곡 선택 → 내 음악**에서 브라우저가 읽을 수 있는 파일 하나를 불러옵니다. 길이는 8초~6분, 크기는 최대 40MB입니다. 박자 추정이 빗나가면 BPM과 시작 위치를 조정합니다. 변박이 많은 곡에는 오차가 생길 수 있습니다.
- **오늘의 도전**은 한국 시간 자정에 바뀝니다. 점수, 콤보, PERFECT 개수 목표는 다른 시도에서 달성해도 누적됩니다. **기록실**에는 기본 곡의 조작별·난이도별 최고 기록과 배지 14종이 있습니다. 개인 곡과 연습 기록은 집계에서 제외합니다.
- **결과 카드**는 이미지로 저장하거나 도전 링크를 복사해 직접 전달합니다. 기본 곡 QR로 보내면 친구가 다음 판에서 내 판정과 겨룰 수 있습니다. 개인 곡 카드는 곡명을 숨기고 게임 홈으로 연결됩니다.
- **설정**에서 음악과 효과음, 판정 보정, 화면 효과와 지원 기기의 진동을 조절합니다. Web Audio가 없는 브라우저는 기본 음원 재생 모드로 동작하며 내 음악 분석·효과음·박자음·탭 보정 테스트가 제한됩니다.

## 저장과 개인정보

- **카메라**는 시작을 선택했을 때만 켜집니다. 마이크를 요청하지 않습니다. 영상은 기기에서만 분석하며 녹화하거나 전송하지 않습니다. 결과 화면에 들어가면 기본적으로 카메라가 꺼집니다. 핸즈프리를 직접 켠 경우에만 일반 수록곡과 믹스의 결과 화면에서 최대 30초 더 인식합니다. 홈이나 다른 탭으로 이동하면 꺼집니다. 개인 음악은 현재 페이지에서만 사용합니다.
- **자동 보정**은 이 브라우저의 `airbeat.sync.v1`에 입력 방식과 출력 지연 구간별 보정값만 저장합니다. 촬영 영상, 장치 식별자와 개별 입력 시각은 저장하지 않습니다.
- **기기 기록**은 이 브라우저의 `roky.airbeat.v3`와 직전 백업에 저장합니다. v1.0.0과 v1.1.x의 최고 기록을 읽고, 레벨이 있는 기존 플레이어는 높은 경험치를 유지합니다. 사이트 데이터를 지우면 이 기기에서 저장한 진행 상황도 사라집니다.
- **내 레벨 → 레벨·기록 백업**에서 JSON을 저장해 다른 기기로 옮길 수 있습니다. 불러오기 전에 합친 결과를 확인하세요. 경험치, 점수, 콤보는 높은 쪽을 유지합니다. 하트, 풀 콤보, 일일 별, 월드 투어 보상과 운동 기록은 합칩니다. 최근 12판 내역, 고스트, 선택 무대, 기기 설정, 리그 키와 개인 파일은 내보내지 않습니다.
- **결과 카드**에 들어가는 공개 링크에는 수록곡 ID, 난이도, 점수 및 노트별 판정이 담깁니다. 개인 음악의 제목이나 동작 좌표는 포함하지 않습니다. 저장한 이미지를 보내거나 링크를 전달하면 상대가 내용을 볼 수 있습니다.
- **오프라인 저장**은 설정에서 직접 선택합니다. 게임 파일과 100곡, 동작 인식 모델을 위해 약 200MB의 여유 공간을 준비하세요. 이전에 저장한 경우 인터넷에 연결하여 설정에서 **오프라인 파일 업데이트**를 선택합니다. 새 파일을 받는 동안 기존 묶음을 유지합니다. 오프라인 파일을 지워도 기기 기록은 남습니다. 브라우저가 여유 공간을 확보하기 위해 파일을 지우면 다시 받아야 합니다.

### 주간 온라인 리그

웹판의 리그 화면은 로키스튜디오의 Cloudflare Worker에서 현재 곡과 순위를 불러옵니다. 지역은 직접 선택합니다. GPS를 요청하지 않습니다. **리그 참가**를 누르면 임의로 만든 브라우저 키와 선택한 지역으로 시도가 시작됩니다. 재방문 시 같은 조작 방식의 기록을 확인하기 위해 이 키를 사용합니다. 게임을 완료해도 자동으로 등록되지 않습니다.

**점수 공개 등록**을 누르면 서버가 노트별 판정에서 점수와 최대 콤보를 계산합니다. 카메라와 수동 부문별로 주간 별명, 선택한 국가·지역, 최고 점수와 최대 콤보를 공개합니다. 동점이면 최대 콤보가 긴 기록, 다시 같으면 먼저 올린 기록이 앞섭니다. 국가 대항은 지역을 선택한 참가자 중 각 지역 상위 세 명의 점수를 더합니다. 자가 선택한 지역이며 실제 거주지를 검증하지 않습니다.

같은 브라우저에서 같은 부문을 열고 **내 리그 기록 삭제**를 두 번 눌러 회수할 수 있습니다. 키를 잃으면 다음 초기화까지 직접 회수할 수 없습니다. 순위는 월요일 0시(한국 시간)에 새로운 주로 전환합니다. 서버는 이전 주의 기록을 정리하며 제출 가능 시간은 참가 후 최대 한 시간입니다. 이때까지 판정 데이터는 플레이 화면에 있고 등록 시 채점에만 사용됩니다. 서버의 리그 저장소에는 카메라 영상, 이름, 원본 키, 음원과 판정 배열을 저장하지 않습니다. 접속 시 서비스 제공자에게 일반적인 네트워크 요청 정보가 전달됩니다. 과도한 요청을 제한하기 위해 접속 주소를 일시적으로 사용합니다.

## 기술과 배포

Canvas 2D와 Web Audio, MediaPipe Tasks Vision 1.5.0의 Pose Landmarker Lite를 사용합니다. 게임은 HTTPS 정적 사이트이고 주간 리그는 별도의 Cloudflare Worker와 SQLite 기반 Durable Object를 사용합니다. 라이브러리, 글꼴, 음원은 이 디렉터리 안에 있습니다. 외부 서비스 가입이 필요하지 않습니다. 정적 배포 시 폴더 전체와 대소문자를 유지합니다. `sw.js`는 이 디렉터리 아래에서만 동작합니다. 배포 파일을 수정할 때에는 콘텐츠 식별자와 정적 파일 목록을 개발본에서 다시 생성합니다.

- Google MediaPipe 배포물은 `vendor/LICENSE.txt`와 `vendor/NOTICE`를 동봉합니다. 이 판의 `vision_bundle.mjs`에서는 지표 생성, 그래프 로깅, 업로드 경로를 비활성화했습니다.
- Kazuhiko Arase의 QR Code Generator for JavaScript 1.4.4는 `vendor/LICENSE-qrcode.txt`를 따릅니다.
- Pretendard Variable과 Barlow Condensed의 라이선스는 `assets/fonts`에 있습니다.
- 수록곡 100곡은 이 게임을 위해 Sound로 생성한 오리지널 연주곡입니다. 캐릭터·장비·무대 배경과 커버는 이미지 생성 도구로 제작했습니다.

## 업데이트 내역

- **2027.01.03 · v2.4.0** — 수록곡 100곡의 상시 온라인 랭킹, 난이도·입력별 최고점 등록과 회수, TOP 50 및 내 세계 순위
- **2027.01.01 · v2.3.0** — 카메라·터치·키보드 자동 박자 보정과 스마트폰 손목 떨림 완화, 카메라 촬영 시점 반영
- **2027.01.01 · v2.2.0** — 100곡의 음원에 맞춘 노트와 조명, 새 배경 12종과 자동·랜덤·고정 선택, 노트 안내음과 출력 시각 보정
- **2027.01.01 · v2.1.1** — 영상 분석이 늦을 때 새 프레임 우선 처리, 가볍게 재시도, 보조 분석 방식으로 연결 시 응답 대기 시간 초기화
- **2027.01.01 · v2.1.0** — 카메라 입력과 무대 렌더링 분리, 손목이 흐릿할 때 손가락과 팔꿈치로 위치 보완, 세로 영상 좌우 범위 보정, 화면 품질 3종, 분석 속도 표시, 두 손가락 입력과 회전 대응
- **2027.01.01 · v2.0.0** — 손별 가림 감지, 보스전, 캐릭터 수집, 운동 코스, 전신 댄스, 고스트 대전, 시즌, 핸즈프리, 100곡과 믹스 34개, 주간 온라인 리그

- **2027.01.01 · v1.1.1** — 카메라 인식 지연으로 놓칠 수 있는 노트 보호, 자동 카운트다운과 재개, 잦은 끊김 시 일시정지
- **2027.01.01 · v1.1.0** — 오리지널 25곡 추가, 총 90개 채보, 장르·검색·하트와 추천 믹스, 50레벨, 무대 10종과 칭호 11개, 장르 수집, 배지 12종과 진행 기록 백업
- **2026.12.31 · v1.0.0** — 양손 모션 리듬 게임, 오리지널 5곡과 내 음악, 동작 튜토리얼, 구간 연습, 오늘의 도전, QR 결과 카드, 오프라인 저장

## 향후 Android 개발

현재 공개 범위는 웹입니다. Android 패키지 후보는 `io.github.mcroky.airbeat`이며 등록과 서명은 확정 전입니다. 향후에는 로컬 자산을 포함하는 Android WebView 빌드를 검토하고 카메라 권한을 사용 시점에 요청합니다. 외부 주소는 시스템 브라우저에서 열고 앱 전환과 뒤로 가기에 맞춰 일시정지 및 카메라 해제를 확인합니다. 업데이트 전후 저장 자료 복원, 회전, 발열, 지연, 카메라 재연결과 저사양 실기기 점검이 필요합니다. 게임에 후원이나 결제 기능은 없습니다. Play 배포 전에는 리그 이용 동의·기록 회수와 웹 전용 전자책 링크, 권한 안내, 데이터 보안 신고와 서명된 AAB를 별도 검토합니다.
