/* =========================================================
   오늘 뭐 입지? — 4050 데일리 코디
   · 5 기온구간 × 4 일정 = 20 조합, 조합마다 2벌 → 40 코디
   · 날씨: Open-Meteo (무료, 키 불필요)
   ========================================================= */

/* ------------------------- 기본 데이터 ------------------------- */

const BANDS = [
  { id: 'freezing', label: '한겨울 추위', range: '4°C 이하',   hint: '두꺼운 아우터가 필요한 날' },
  { id: 'chilly',   label: '쌀쌀한 날씨', range: '5~11°C',     hint: '코트 한 겹이 고마운 날' },
  { id: 'mild',     label: '선선한 간절기', range: '12~17°C',  hint: '얇은 재킷이 딱인 날' },
  { id: 'warm',     label: '포근한 날',   range: '18~22°C',    hint: '가벼운 겉옷이면 충분한 날' },
  { id: 'hot',      label: '더운 여름',   range: '23°C 이상',  hint: '소재로 시원함을 만드는 날' }
];

const OCCASIONS = [
  { id: 'work',       label: '출근 · 수업',      hint: '단정하고 활동적인', icon: 'briefcase' },
  { id: 'exhibition', label: '전시 · 모임 약속', hint: '우아하고 센스 있는', icon: 'frame' },
  { id: 'cafe',       label: '동네 마실 · 카페', hint: '힘 뺀 듯 멋스러운', icon: 'cup' },
  { id: 'trip',       label: '나들이 · 여행',    hint: '편안하고 사진 잘 받는', icon: 'camera' }
];

const ICONS = {
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3 12.5h18"/></svg>',
  frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M7.5 8.5h9M7.5 12h6.5M7.5 15.5h4"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M16 10h1.8a2.7 2.7 0 0 1 0 5.4H16"/><path d="M7 6.2c0-.8.8-1 .8-1.8M11 6.2c0-.8.8-1 .8-1.8"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5h3l1.4-2h8.2l1.4 2h3v10h-17z"/><circle cx="12" cy="13" r="3.4"/></svg>'
};

/* ------------------------- 40 코디 -------------------------
   image: 룩북 사진 경로(있을 때만 결과 카드에 표시) · items / palette
   ---------------------------------------------------------- */

const OUTFITS = {

  /* ===== 한겨울 추위 · 4°C 이하 ===== */
  'freezing-work': [
    {
      image: 'images/freezing-work-1.jpg',
      title: '에스프레소 톤온톤',
      mood: '검정 대신 따뜻한 갈색 한 줄기로, 단정함과 온기를 함께.',
      palette: [['에스프레소', '#4B3327'], ['웜 카멜', '#B98A5A'], ['크림 아이보리', '#F1E7D6'], ['골드 포인트', '#B08D4F']],
      items: [
        ['아우터', '에스프레소 캐시미어 혼방 롱 코트 — 무릎 아래 기장'],
        ['상의', '크림 아이보리 메리노 터틀넥 니트 (안에 얇은 이너)'],
        ['하의', '다크 브라운 울 슬랙스 — 세미 와이드'],
        ['슈즈 · 가방', '브라운 스웨이드 앵클 부츠 5cm / 골드 하드웨어 토트백']
      ],
      point: '목을 감싸는 터틀넥은 얼굴선을 반듯하게 정돈해 주고, 세미 와이드 슬랙스는 두꺼운 타이즈 위에 입어도 라인이 무너지지 않아요. 코트와 부츠를 같은 갈색 계열로 맞추면 키가 커 보입니다.',
      rain: '눈·비에는 스웨이드 대신 방수 가죽 부츠로, 코트는 발목 길이로 줄이세요. 우산은 어두운 색이 옷에 잘 어울립니다.'
    },
    {
      image: 'images/freezing-work-2.jpg',
      title: '그레이 & 네이비 클래식',
      mood: '회색 코트와 네이비 팬츠, 가장 안정적인 겨울 출근복.',
      palette: [['미드 그레이', '#8A8D8F'], ['네이비', '#2C3A52'], ['아이보리', '#F0EBE3'], ['실버', '#B6B8B6']],
      items: [
        ['아우터', '미드 그레이 울 더블 코트'],
        ['상의', '아이보리 크루넥 니트 + 얇은 실크 머플러'],
        ['하의', '네이비 스트레이트 슬랙스'],
        ['슈즈 · 가방', '블랙 로퍼 3cm / 네이비 토트백']
      ],
      point: '그레이 코트에 네이비 팬츠는 4050에게 가장 실패가 적은 배색이에요. 목이 짧아 보이면 터틀넥 대신 크루넥에 머플러를 한 번만 둘러 주세요.',
      rain: '그레이 코트는 빗물 자국이 남아요. 어두운 네이비 코트로 바꾸고, 로퍼는 방수 가죽으로 신으세요.'
    }
  ],

  'freezing-exhibition': [
    {
      image: 'images/freezing-exhibition-1.jpg',
      title: '버건디 & 차콜, 전시장의 밤',
      mood: '짙은 와인빛 니트 하나로 은은하게 빛나는 겨울 저녁.',
      palette: [['버건디', '#6E2639'], ['차콜', '#33322F'], ['샴페인', '#E3D3B4'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '차콜 울 롱 코트'],
        ['상의', '버건디 브이넥 니트'],
        ['하의', '블랙 A라인 미디 스커트 (안에 기모 타이즈)'],
        ['슈즈 · 가방', '블랙 스틸레토 5cm / 골드 체인 클러치']
      ],
      point: '브이넥 버건디 니트는 얼굴 톤을 밝게 받쳐 주고, A라인 미디 스커트는 힙과 허벅지를 편하게 감싸요. 골드 체인 하나만으로 전시장 조명 아래 은은한 반짝임이 생깁니다.',
      rain: '비·눈에는 스커트 대신 같은 톤의 슬랙스로, 힐 대신 3cm 앵클 부츠로 바꾸세요. 클러치는 어깨에 거는 백으로.'
    },
    {
      image: 'images/freezing-exhibition-2.jpg',
      title: '캐멀 & 아이보리, 우아한 낮',
      mood: '벨트로 허리를 잡은 캐멀 코트, 낮 전시에 어울리는 격식.',
      palette: [['캐멀', '#C09668'], ['아이보리', '#F3EADB'], ['초콜릿', '#4A362A'], ['브론즈', '#9C7A4E']],
      items: [
        ['아우터', '캐멀 핸드메이드 코트 — 허리 벨트'],
        ['상의', '아이보리 캐시미어 니트'],
        ['하의', '초콜릿 브라운 일자 슬랙스'],
        ['슈즈 · 가방', '브라운 가죽 부츠 4cm / 브론즈 버킷백']
      ],
      point: '코트 벨트를 묶어 허리를 잡아 주면 코트를 입은 채로도 비율이 살아요. 아이보리 니트를 얼굴 바로 아래에 두면 피부가 한 톤 밝아 보입니다.',
      rain: '캐멀 코트는 비에 약해요. 같은 배색의 짙은 브라운 코트로 바꾸고, 밝은 색 가방은 피하세요.'
    }
  ],

  'freezing-cafe': [
    {
      image: 'images/freezing-cafe-1.jpg',
      title: '그레이 니트 & 기모 데님',
      mood: '어깨가 편한 재킷과 기모 데님, 동네 산책의 온기.',
      palette: [['웜 그레이', '#9A968E'], ['미디엄 데님', '#5B6B82'], ['아이보리', '#EFE8DC'], ['코냑', '#8B5A34']],
      items: [
        ['아우터', '웜 그레이 오버사이즈 울 재킷 — 어깨 패드 없음'],
        ['상의', '아이보리 크루넥 니트'],
        ['하의', '미디엄 블루 기모 스트레이트 데님'],
        ['슈즈 · 가방', '코냑 컬러 앵클 부츠 / 크로스 스퀘어백']
      ],
      point: '패드 없는 재킷은 어깨가 편하고 팔뚝을 자연스럽게 가려 줘요. 데님은 밝은 워싱보다 중간 톤이 4050에 가장 자연스럽습니다.',
      rain: '기모 데님 대신 어두운 인디고 데님으로, 스웨이드 부츠 대신 방수 가죽 부츠로. 크로스백은 몸 앞으로 돌려 두세요.'
    },
    {
      image: 'images/freezing-cafe-2.jpg',
      title: '코코아 톤온톤',
      mood: '코코아색 패딩과 밀크티 스커트, 따뜻한 카페 거리.',
      palette: [['코코아', '#6B5140'], ['밀크티', '#C9B79F'], ['오트밀', '#E8DECB'], ['앤티크 골드', '#A98A55']],
      items: [
        ['아우터', '코코아 경량 롱 패딩 — 허리 끈'],
        ['상의', '오트밀 니트 베스트 + 아이보리 이너'],
        ['하의', '밀크티 H라인 니트 스커트 (기모 타이즈)'],
        ['슈즈 · 가방', '브라운 첼시 부츠 / 앤티크 골드 버클 숄더백']
      ],
      point: '패딩은 허리 끈을 살짝 조여 입으면 부해 보이지 않아요. H라인 니트 스커트는 기모 타이즈를 받쳐도 실루엣이 깔끔합니다.',
      rain: '니트 스커트는 눈·비에 무거워져요. 같은 톤의 코듀로이 팬츠로 바꾸고, 레인부츠나 방수 첼시 부츠를 신으세요.'
    }
  ],

  'freezing-trip': [
    {
      image: 'images/freezing-trip-1.jpg',
      title: '아이보리 패딩, 설경 앞에서',
      mood: '짧은 기장의 아이보리 패딩으로 다리 라인을 살린 겨울 나들이.',
      palette: [['아이보리', '#F2EAD9'], ['카키', '#6E6A55'], ['브라운', '#5A3F2D'], ['레드 포인트', '#A33A2F']],
      items: [
        ['아우터', '아이보리 숏 패딩 — 허리선 기장'],
        ['상의', '카키 캐시미어 니트'],
        ['하의', '브라운 코듀로이 일자 팬츠'],
        ['슈즈 · 가방', '방수 첼시 부츠 / 크로스백 + 레드 스카프']
      ],
      point: '숏 패딩은 다리 라인이 드러나 사진에서 키가 커 보여요. 레드 스카프 하나면 설경 앞에서 얼굴이 화사하게 나옵니다.',
      rain: '눈길에는 밑창 접지력이 좋은 방수 부츠를, 코듀로이 대신 방수 팬츠를. 밝은 패딩에는 어두운 우산을 드세요.'
    },
    {
      image: 'images/freezing-trip-2.jpg',
      title: '네이비 다운 & 부츠컷 데님',
      mood: '가볍고 따뜻한 롱 다운, 오래 걸어도 편한 여행 코디.',
      palette: [['네이비', '#29384F'], ['인디고 데님', '#3F5470'], ['그레이', '#8F8F8C'], ['머스터드', '#C79A3C']],
      items: [
        ['아우터', '네이비 경량 롱 다운'],
        ['상의', '그레이 기모 맨투맨'],
        ['하의', '인디고 부츠컷 데님'],
        ['슈즈 · 가방', '방수 워킹화 / 네이비 백팩 + 머스터드 비니']
      ],
      point: '여행은 가방과 신발이 전부예요. 롱 다운은 무릎 아래로, 부츠컷 데님은 굽 있는 워킹화와 맞으면 다리가 길어 보입니다.',
      rain: '데님 대신 방수 팬츠, 운동화 대신 방수 트레킹화로. 백팩 안에 접이식 우산을 넣어 두세요.'
    }
  ],

  /* ===== 쌀쌀한 날씨 · 5~11°C ===== */
  'chilly-work': [
    {
      image: 'images/chilly-work-1.jpg',
      title: '글렌 체크의 단정함',
      mood: '잔무늬 체크 재킷 하나로 정돈되는 아침.',
      palette: [['글렌 체크', '#7E7C77'], ['화이트', '#F4F1EA'], ['차콜', '#34322F'], ['버건디 포인트', '#7B2B36']],
      items: [
        ['아우터', '글렌 체크 울 싱글 재킷'],
        ['상의', '화이트 코튼 셔츠'],
        ['하의', '차콜 테이퍼드 슬랙스'],
        ['슈즈 · 가방', '블랙 로퍼 3cm / 블랙 토트백 + 버건디 스카프']
      ],
      point: '체크는 큰 무늬보다 잔무늬가 4050에 차분해요. 테이퍼드 슬랙스는 발목이 드러나 키가 커 보이고, 셔츠 깃을 세우면 목선이 길어집니다.',
      rain: '체크 재킷 대신 짙은 그레이 트렌치로, 로퍼 대신 방수 더비 슈즈로 바꾸세요.'
    },
    {
      image: 'images/chilly-work-2.jpg',
      title: '베이지 트렌치 & 스트라이프',
      mood: '벨트 하나로 완성되는, 가장 신뢰하는 봄가을 출근복.',
      palette: [['베이지', '#C9B391'], ['네이비 스트라이프', '#2F3D52'], ['아이보리', '#F1EAE0'], ['토프', '#6E6154']],
      items: [
        ['아우터', '베이지 트렌치 코트 — 허리 벨트'],
        ['상의', '네이비 스트라이프 니트'],
        ['하의', '토프 일자 슬랙스'],
        ['슈즈 · 가방', '브라운 로퍼 / 토프 숄더백']
      ],
      point: '트렌치 벨트는 앞에서 한 번만 묶어 주세요. 가는 세로 스트라이프는 상체를 슬림하게 보여 줍니다.',
      rain: '비 오면 트렌치가 제 역할을 해요. 밝은 베이지는 물자국이 남으니 방수 스프레이를 미리 뿌리고, 신발은 방수 로퍼로.'
    }
  ],

  'chilly-exhibition': [
    {
      image: 'images/chilly-exhibition-1.jpg',
      title: '모스 그린 & 실크',
      mood: '차분한 그린 위에 샴페인 실크 한 겹, 전시장의 격식.',
      palette: [['모스 그린', '#5B6650'], ['실크 샴페인', '#E7D8BE'], ['블랙', '#2A2825'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '모스 그린 트위드 재킷'],
        ['상의', '샴페인 실크 블라우스'],
        ['하의', '블랙 와이드 슬랙스'],
        ['슈즈 · 가방', '블랙 스틸레토 5cm / 골드 클러치']
      ],
      point: '트위드 재킷은 어깨선이 살짝 올라와 상체를 반듯하게 보여 줘요. 와이드 슬랙스는 힐과 함께 입으면 다리가 길어 보이고, 실크 블라우스는 목선을 비워 얼굴을 밝힙니다.',
      rain: '트위드는 젖으면 모양이 남아요. 같은 색 톤의 울 재킷으로 바꾸고, 힐은 3cm로 낮추세요.'
    },
    {
      image: 'images/chilly-exhibition-2.jpg',
      title: '카멜 & 플리츠, 미술관 오후',
      mood: '잔잔한 주름이 움직일 때마다 빛을 받는 코디.',
      palette: [['카멜', '#BD9264'], ['아이보리', '#F2E9DA'], ['브라운', '#4E382A'], ['펄', '#D9D2C4']],
      items: [
        ['아우터', '카멜 더블 재킷'],
        ['상의', '아이보리 브이넥 케이블 니트'],
        ['하의', '브라운 플리츠 미디 스커트'],
        ['슈즈 · 가방', '브라운 앵클 부츠 4cm / 펄 버튼 숄더백']
      ],
      point: '플리츠는 골지가 잔잔한 것을 고르면 힙이 부해 보이지 않아요. 케이블 니트는 목이 파인 브이넥으로 골라 얼굴을 살리세요.',
      rain: '플리츠는 비에 무거워져요. 같은 브라운 톤의 일자 슬랙스로 바꾸고 방수 부츠를 신으세요.'
    }
  ],

  'chilly-cafe': [
    {
      image: 'images/chilly-cafe-1.jpg',
      title: '오트밀 니트 & 라이트 데님',
      mood: '코듀로이 셔츠 재킷 걸치기만 해도 결이 생기는 코디.',
      palette: [['오트밀', '#E6DAC4'], ['라이트 데님', '#8FA3B8'], ['토프', '#7A6A58'], ['오렌지 포인트', '#C2703A']],
      items: [
        ['아우터', '토프 코듀로이 셔츠 재킷'],
        ['상의', '오트밀 라운드 니트'],
        ['하의', '라이트 데님 스트레이트'],
        ['슈즈 · 가방', '아이보리 스니커즈 / 캔버스 토트 + 오렌지 머플러']
      ],
      point: '셔츠 재킷은 니트 위에 걸치기만 해도 코디가 완성돼요. 라이트 데님은 상체를 밝게, 오렌지 머플러는 얼굴에 생기를 더합니다.',
      rain: '코듀로이 대신 어두운 데님 재킷으로, 스니커즈 대신 방수 스니커즈로 바꾸세요.'
    },
    {
      image: 'images/chilly-cafe-2.jpg',
      title: '차콜 셔츠 재킷 & 카멜 코듀로이',
      mood: '소매를 한 번 접어 손목을 보여 주는 여유.',
      palette: [['차콜', '#3A3835'], ['크림', '#F4EEE1'], ['카멜', '#B78F5F'], ['실버', '#B9BAB6']],
      items: [
        ['아우터', '차콜 오버 셔츠 재킷'],
        ['상의', '크림 스트라이프 셔츠'],
        ['하의', '카멜 코듀로이 팬츠'],
        ['슈즈 · 가방', '블랙 첼시 부츠 / 실버 하드웨어 숄더백']
      ],
      point: '셔츠 재킷은 소매를 한 번 접어 손목을 드러내면 훨씬 가벼워 보여요. 카멜 팬츠는 크림 셔츠와 이어 입으면 다리가 길어집니다.',
      rain: '코듀로이 팬츠는 비에 젖으면 무거워요. 어두운 슬랙스로 바꾸고, 첼시 부츠는 방수로 신으세요.'
    }
  ],

  'chilly-trip': [
    {
      image: 'images/chilly-trip-1.jpg',
      title: '카키 필드 재킷, 가을 산책',
      mood: '허리 끈으로 실루엣을 잡은 실용적인 나들이.',
      palette: [['카키', '#6F6B52'], ['아이보리', '#F1E9D9'], ['러스트', '#9C5232'], ['브라운', '#5B4231']],
      items: [
        ['아우터', '카키 필드 재킷'],
        ['상의', '아이보리 니트'],
        ['하의', '러스트 코듀로이 팬츠'],
        ['슈즈 · 가방', '브라운 워킹 슈즈 / 크로스백 + 브라운 비니']
      ],
      point: '필드 재킷은 허리 끈을 묶으면 실루엣이 잡혀요. 러스트 팬츠는 단풍 배경과 겹치지 않으면서 사진에 온기를 더합니다.',
      rain: '필드 재킷은 비에 강해 좋은 선택이에요. 코듀로이 대신 방수 팬츠, 워킹화는 방수로 바꾸세요.'
    },
    {
      image: 'images/chilly-trip-2.jpg',
      title: '데님 온 데님, 여행의 편안함',
      mood: '위는 진하게 아래는 연하게, 부담 없는 데님 코디.',
      palette: [['인디고', '#3C4E68'], ['라이트 데님', '#93A6BA'], ['크림', '#F0E8DA'], ['레드', '#A83B30']],
      items: [
        ['아우터', '인디고 기모 데님 재킷'],
        ['상의', '크림 니트'],
        ['하의', '라이트 데님 와이드'],
        ['슈즈 · 가방', '스니커즈 / 백팩 + 레드 스카프']
      ],
      point: '데님 온 데님은 위는 진하게, 아래는 연하게 하면 4050에도 부담이 없어요. 와이드 데님은 발등을 덮는 기장이 다리를 길게 봅니다.',
      rain: '데님은 비에 늘어져요. 방수 팬츠에 같은 색 데님 재킷, 스니커즈는 방수로 신으세요.'
    }
  ],

  /* ===== 선선한 간절기 · 12~17°C ===== */
  'mild-work': [
    {
      image: 'images/mild-work-1.jpg',
      title: '아이보리 트위드 & 카멜',
      mood: '밝은 트위드 재킷으로 얼굴까지 화사해지는 출근복.',
      palette: [['아이보리', '#EFE6D5'], ['카멜', '#BE9668'], ['블랙', '#2B2926'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '아이보리 트위드 재킷'],
        ['상의', '블랙 브이넥 니트'],
        ['하의', '카멜 스트레이트 슬랙스'],
        ['슈즈 · 가방', '블랙 로퍼 / 골드 체인 숄더백']
      ],
      point: '트위드는 소매를 손목까지 내려 입으면 단정해 보여요. 브이넥 니트는 목이 길어 보이고, 카멜 팬츠는 아이보리 재킷과 자연스럽게 이어집니다.',
      rain: '트위드 대신 짙은 색 블레이저로, 로퍼는 방수로. 골드 체인은 가벼운 파우치에 넣어 두세요.'
    },
    {
      image: 'images/mild-work-2.jpg',
      title: '네이비 재킷 & 화이트 셔츠',
      mood: '가장 믿음직한 두 색, 수업이 많은 날의 단정함.',
      palette: [['네이비', '#2B3A52'], ['화이트', '#F6F3EC'], ['그레이', '#8C8C88'], ['버건디', '#7C2A34']],
      items: [
        ['아우터', '네이비 싱글 재킷'],
        ['상의', '화이트 셔츠'],
        ['하의', '그레이 세미 와이드 슬랙스'],
        ['슈즈 · 가방', '블랙 더비 슈즈 / 네이비 토트 + 버건디 스카프']
      ],
      point: '셔츠는 목 단추를 하나 열고, 재킷은 허리선이 살짝 들어온 것을 고르세요. 세미 와이드는 앉았다 일어나도 무릎이 덜 눈에 띕니다.',
      rain: '비엔 네이비 재킷이 안전해요. 셔츠 위에 얇은 니트를 더하고, 신발은 방수 더비로.'
    }
  ],

  'mild-exhibition': [
    {
      image: 'images/mild-exhibition-1.jpg',
      title: '더스티 로즈 & 차콜',
      mood: '얼굴 가까이에 로즈를 두어 혈색을 살린 우아한 오후.',
      palette: [['더스티 로즈', '#B98A84'], ['차콜', '#35332F'], ['펄', '#DCD4C5'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '차콜 소프트 블레이저 — 얇은 어깨 패드'],
        ['상의', '더스티 로즈 실크 블라우스'],
        ['하의', '차콜 와이드 슬랙스'],
        ['슈즈 · 가방', '블랙 힐 4cm / 펄 클러치 + 골드 이어링']
      ],
      point: '얼굴 가까이에 더스티 로즈를 두면 혈색이 좋아 보여요. 소프트 블레이저는 어깨 패드가 얇아 편하고, 와이드 슬랙스는 힐로 기장을 맞추세요.',
      rain: '실크 블라우스는 물에 약해요. 같은 로즈 톤 니트로 바꾸고, 힐은 3cm 방수 부츠로.'
    },
    {
      image: 'images/mild-exhibition-2.jpg',
      title: '크림 & 카키, 미술관의 낮',
      mood: '소재의 결로 격식을 만드는 크림 톤온톤.',
      palette: [['크림', '#F1E9D8'], ['카키 그린', '#6C6E55'], ['브론즈', '#93764C'], ['초콜릿', '#463528']],
      items: [
        ['아우터', '크림 린넨 혼방 재킷'],
        ['상의', '카키 실크 혼방 셔츠'],
        ['하의', '크림 와이드 팬츠'],
        ['슈즈 · 가방', '브라운 뮬 or 로퍼 / 초콜릿 숄더 + 브론즈 목걸이']
      ],
      point: '크림 톤온톤은 소재를 다르게 섞어야 심심하지 않아요. 린넨 재킷과 실크 셔츠의 결 차이가 은은한 격식을 만듭니다.',
      rain: '크림 팬츠는 물에 취약해요. 같은 톤의 브라운 팬츠로, 신발은 방수 로퍼로 바꾸세요.'
    }
  ],

  'mild-cafe': [
    {
      image: 'images/mild-cafe-1.jpg',
      title: '스트라이프 셔츠 & 데님',
      mood: '소매를 접은 트러커 재킷, 주말 오후의 가벼움.',
      palette: [['네이비 스트라이프', '#2F3E55'], ['미디엄 데님', '#5C6D82'], ['아이보리', '#F2EBDE'], ['코냑', '#8B5A34']],
      items: [
        ['아우터', '아이보리 트러커 재킷'],
        ['상의', '네이비 스트라이프 셔츠'],
        ['하의', '미디엄 데님 스트레이트'],
        ['슈즈 · 가방', '코냑 로퍼 or 스니커즈 / 캔버스 토트']
      ],
      point: '트러커 재킷은 소매를 접어 손목을 드러내면 훨씬 가벼워요. 스트라이프 셔츠는 밑단을 다 넣지 말고 반만 넣어 여유를 주세요.',
      rain: '트러커 대신 어두운 데님 재킷으로, 스니커즈는 방수로. 토트백은 지퍼가 있는 것이 좋아요.'
    },
    {
      image: 'images/mild-cafe-2.jpg',
      title: '라벤더 & 그레이, 힘 뺀 센스',
      mood: '롱 가디건과 조거 슬랙스, 오래 앉아 있어도 편한 차림.',
      palette: [['라벤더', '#A79BB5'], ['웜 그레이', '#98948C'], ['아이보리', '#F0E9DD'], ['실버', '#B8B9B4']],
      items: [
        ['아우터', '아이보리 롱 니트 가디건'],
        ['상의', '라벤더 니트'],
        ['하의', '웜 그레이 조거 슬랙스 — 허리 밴딩'],
        ['슈즈 · 가방', '아이보리 스니커즈 / 실버 미니 크로스백']
      ],
      point: '롱 가디건은 힙을 덮어 편하고, 조거 슬랙스는 허리 밴딩이라 오래 앉아 있어도 편해요. 라벤더는 얼굴 아래에 두면 누런 기를 가려 줍니다.',
      rain: '니트 가디건 대신 방수 소재의 짧은 재킷으로, 스니커즈는 방수로 바꾸세요.'
    }
  ],

  'mild-trip': [
    {
      image: 'images/mild-trip-1.jpg',
      title: '세이지 린넨 & 화이트 데님',
      mood: '가볍게 걸친 린넨 셔츠와 라탄백, 봄 나들이.',
      palette: [['세이지', '#7E8B74'], ['화이트', '#F7F4ED'], ['라이트 데님', '#8DA2B7'], ['탠', '#B98A5A']],
      items: [
        ['아우터', '세이지 린넨 셔츠 재킷'],
        ['상의', '화이트 코튼 티'],
        ['하의', '라이트 데님 와이드'],
        ['슈즈 · 가방', '스니커즈 / 라탄백 + 탠 스카프']
      ],
      point: '린넨 셔츠 재킷은 가볍게 걸치고, 와이드 데님은 발등까지 오는 기장으로. 라탄백과 스카프가 사진에 여행 감성을 더해요.',
      rain: '린넨은 금방 젖어요. 얇은 방수 재킷으로 바꾸고, 라탄백은 지퍼 파우치로 챙기세요.'
    },
    {
      image: 'images/mild-trip-2.jpg',
      title: '네이비 & 스트라이프, 바닷가 산책',
      mood: '보트 재킷과 스트라이프, 물빛 배경에 어울리는 배색.',
      palette: [['네이비', '#2A3950'], ['브레이크 화이트', '#F4F1E8'], ['스카이', '#9FB6C9'], ['레드', '#A63B33']],
      items: [
        ['아우터', '네이비 보트 재킷'],
        ['상의', '브레이크 화이트 스트라이프 니트'],
        ['하의', '스카이 데님 or 네이비 치노'],
        ['슈즈 · 가방', '보트 슈즈 or 스니커즈 / 네이비 토트 + 레드 스카프']
      ],
      point: '보트 재킷은 단추를 열고 입으면 편해요. 스트라이프는 가로줄이 촘촘한 것을 고르면 상체가 부해 보이지 않습니다.',
      rain: '보트 재킷 대신 방수 바람막이로, 캔버스 보트 슈즈 대신 방수 스니커즈로 바꾸세요.'
    }
  ],

  /* ===== 포근한 날 · 18~22°C ===== */
  'warm-work': [
    {
      image: 'images/warm-work-1.jpg',
      title: '베이지 재킷 & 아이보리 니트',
      mood: '얇은 재킷 한 겹으로 실내 냉방까지 챙기는 날.',
      palette: [['베이지', '#C8B08A'], ['아이보리', '#F3ECDD'], ['브라운', '#5A4331'], ['골드', '#AF8C4E']],
      items: [
        ['아우터', '베이지 린넨 혼방 재킷'],
        ['상의', '아이보리 얇은 니트'],
        ['하의', '브라운 일자 슬랙스'],
        ['슈즈 · 가방', '브라운 로퍼 / 골드 버클 토트백']
      ],
      point: '얇은 재킷 안에 니트를 넣으면 실내 냉방에도 대응돼요. 아이보리 니트는 얼굴을 밝게, 브라운 팬츠는 하체를 정돈합니다.',
      rain: '린넨 재킷 대신 얇은 트렌치로, 로퍼는 방수로 바꾸세요.'
    },
    {
      image: 'images/warm-work-2.jpg',
      title: '화이트 셔츠 & 네이비 슬랙스',
      mood: '소매를 두 번 접은 셔츠, 가볍고 단정한 하루.',
      palette: [['화이트', '#F7F4EC'], ['네이비', '#2D3B53'], ['라이트 그레이', '#A9A9A4'], ['탠', '#B98757']],
      items: [
        ['아우터', '라이트 그레이 얇은 가디건'],
        ['상의', '화이트 셔츠'],
        ['하의', '네이비 스트레이트 슬랙스'],
        ['슈즈 · 가방', '탠 로퍼 / 네이비 숄더백']
      ],
      point: '셔츠 소매를 두 번 접으면 활동적이에요. 네이비 팬츠에 탠 로퍼를 맞추면 발끝이 가벼워 보입니다.',
      rain: '화이트 셔츠는 비에 비쳐요. 같은 핏의 옅은 블루 셔츠로, 신발은 방수로.'
    }
  ],

  'warm-exhibition': [
    {
      image: 'images/warm-exhibition-1.jpg',
      title: '세이지 & 아이보리 실크',
      mood: '미술관 벽과 잘 어울리는 차분한 그린.',
      palette: [['세이지', '#7F8B72'], ['아이보리', '#F1EADA'], ['토프', '#6E6153'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '세이지 린넨 재킷'],
        ['상의', '아이보리 실크 블라우스'],
        ['하의', '토프 와이드 팬츠'],
        ['슈즈 · 가방', '아이보리 뮬 / 골드 클러치']
      ],
      point: '세이지는 전시장 조명에서 튀지 않으면서 품위가 있어요. 실크 블라우스는 목선을 열고, 와이드 팬츠는 허리선을 높게 잡아 다리를 길게 보이세요.',
      rain: '린넨 재킷과 아이보리 뮬은 비에 부담스러워요. 같은 세이지 톤의 얇은 재킷, 방수 로퍼로 바꾸세요.'
    },
    {
      image: 'images/warm-exhibition-2.jpg',
      title: '블랙 원피스 & 샴페인 스카프',
      mood: '한 벌로 완성되는 검정, 스카프 하나로 얼굴을 밝히는 법.',
      palette: [['블랙', '#2A2825'], ['샴페인', '#E4D5B8'], ['골드', '#B08D4F'], ['다크 그레이', '#4A4845']],
      items: [
        ['아우터', '다크 그레이 얇은 재킷'],
        ['원피스', '블랙 슬리브리스 미디 원피스'],
        ['슈즈 · 가방', '블랙 힐 4cm / 골드 클러치']
      ],
      point: '블랙 원피스는 목선이 단정한 라운드나 브이를 고르고, 샴페인 스카프를 목에 한 번 두르면 얼굴이 화사해져요. 힐은 4cm면 충분합니다.',
      rain: '미디 원피스는 비에 기장이 부담스러워요. 무릎 위 길이로, 힐 대신 방수 부츠로. 얇은 재킷은 방수 소재로 바꾸세요.'
    }
  ],

  'warm-cafe': [
    {
      image: 'images/warm-cafe-1.jpg',
      title: '스트라이프 & 크림, 주말 카페',
      mood: '니트 베스트로 팔뚝을 가리면서 시원해 보이는 코디.',
      palette: [['브레이크 화이트', '#F5F1E7'], ['네이비 스트라이프', '#33425A'], ['카멜', '#BC9264'], ['세이지', '#7D8A73']],
      items: [
        ['아우터', '카멜 니트 베스트'],
        ['상의', '네이비 스트라이프 티'],
        ['하의', '크림 와이드 팬츠'],
        ['슈즈 · 가방', '스니커즈 / 세이지 크로스백']
      ],
      point: '니트 베스트는 셔츠 위에 걸치면 팔뚝을 가려 주면서 시원해 보여요. 크림 팬츠는 주름이 적은 소재로 고르세요.',
      rain: '크림 팬츠는 젖으면 눈에 띄어요. 같은 톤의 그레이 팬츠로, 스니커즈는 방수로.'
    },
    {
      image: 'images/warm-cafe-2.jpg',
      title: '데님 셔츠 & 화이트 티',
      mood: '단추를 다 풀어 걸치는 데님 셔츠, 꾸안꾸의 정석.',
      palette: [['미디엄 데님', '#5D6E84'], ['화이트', '#F7F4EC'], ['코냑', '#8B5A34'], ['버건디', '#7A2C35']],
      items: [
        ['아우터', '얇은 데님 셔츠 — 오픈'],
        ['상의', '화이트 티'],
        ['하의', '미디엄 데님 스트레이트'],
        ['슈즈 · 가방', '코냑 로퍼 / 버건디 미니 크로스백']
      ],
      point: '데님 셔츠는 허리에서 묶지 말고 그냥 걸치세요. 허리에 얇은 벨트를 한 번, 버건디 가방이 포인트가 됩니다.',
      rain: '데님 셔츠 대신 어두운 데님 재킷으로, 로퍼는 방수로. 미니 크로스는 지퍼형으로 바꾸세요.'
    }
  ],

  'warm-trip': [
    {
      image: 'images/warm-trip-1.jpg',
      title: '아이보리 원피스 & 라탄',
      mood: '허리 끈 하나로 실루엣이 잡히는 린넨 원피스.',
      palette: [['아이보리', '#F2EBDB'], ['라탄', '#C4A276'], ['세이지', '#7E8B74'], ['테라코타', '#B26244']],
      items: [
        ['아우터', '세이지 얇은 셔츠 — 오픈'],
        ['원피스', '아이보리 린넨 미디 원피스'],
        ['슈즈 · 가방', '낮은 굽 샌들 / 라탄백 + 테라코타 스카프']
      ],
      point: '린넨 원피스는 허리 끈으로 실루엣을 잡아 주세요. 얇은 셔츠를 걸치면 팔뚝이 가려지고 사진에 결이 생깁니다.',
      rain: '린넨 원피스는 비에 무거워져요. 같은 아이보리 톤의 팬츠 코디로 바꾸고, 샌들 대신 방수 스니커즈를 신으세요.'
    },
    {
      image: 'images/warm-trip-2.jpg',
      title: '네이비 & 화이트, 사진 잘 받는 하루',
      mood: '어떤 배경에서도 얼굴이 살아나는 배색.',
      palette: [['네이비', '#2B3A52'], ['화이트', '#F6F3EB'], ['스카이', '#A2B8C9'], ['레드 포인트', '#A83C31']],
      items: [
        ['아우터', '네이비 얇은 재킷'],
        ['상의', '화이트 니트'],
        ['하의', '스카이 데님 와이드'],
        ['슈즈 · 가방', '화이트 스니커즈 / 네이비 크로스 + 레드 스카프']
      ],
      point: '네이비와 화이트는 어떤 배경에서도 얼굴이 살아요. 와이드 데님에 화이트 스니커즈, 레드 스카프 하나면 충분합니다.',
      rain: '네이비 재킷은 그대로 좋아요. 데님 대신 방수 팬츠로, 스니커즈는 방수로 바꾸세요.'
    }
  ],

  /* ===== 더운 여름 · 23°C 이상 ===== */
  'hot-work': [
    {
      image: 'images/hot-work-1.jpg',
      title: '아이스 블루 셔츠 & 네이비',
      mood: '반소매 셔츠와 쿨링 슬랙스, 시원한 단정함.',
      palette: [['아이스 블루', '#B9C9D6'], ['네이비', '#2C3B53'], ['화이트', '#F7F5EF'], ['샌드', '#C9B393']],
      items: [
        ['아우터', '화이트 얇은 가디건 — 냉방 대비'],
        ['상의', '아이스 블루 반소매 셔츠'],
        ['하의', '네이비 쿨링 슬랙스'],
        ['슈즈 · 가방', '샌드 로퍼 or 샌들 / 샌드 토트백']
      ],
      point: '반소매 셔츠는 소매 끝을 한 번 접으면 팔뚝이 덜 신경 쓰여요. 쿨링 소재 슬랙스는 실내 냉방에도 좋습니다.',
      rain: '반소매 셔츠 위에 얇은 방수 재킷을 더하고, 샌들 대신 방수 스니커즈로 바꾸세요.'
    },
    {
      image: 'images/hot-work-2.jpg',
      title: '화이트 & 베이지, 시원한 단정함',
      mood: '흰색 온 흰색, 소재 결로 만드는 여름의 격식.',
      palette: [['화이트', '#F8F5EE'], ['베이지', '#D2BD9D'], ['토프', '#6F6153'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '베이지 린넨 블레이저 — 실내용'],
        ['상의', '화이트 슬리브리스 블라우스'],
        ['하의', '베이지 와이드 팬츠'],
        ['슈즈 · 가방', '골드 샌들 or 로퍼 / 토프 숄더백']
      ],
      point: '슬리브리스는 겨드랑이가 넉넉한 것을 고르세요. 화이트 온 화이트는 소재 결을 다르게 하면 격식이 생깁니다.',
      rain: '화이트 팬츠 대신 토프 팬츠로, 샌들 대신 방수 로퍼로 바꾸세요.'
    }
  ],

  'hot-exhibition': [
    {
      image: 'images/hot-exhibition-1.jpg',
      title: '샌드 린넨 원피스 & 골드',
      mood: '주름이 자연스러운 린넨, 여름 전시장의 여유.',
      palette: [['샌드', '#D3BE9E'], ['올리브', '#6C6E52'], ['화이트', '#F7F3E9'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '올리브 얇은 셔츠 재킷'],
        ['원피스', '샌드 린넨 미디 원피스'],
        ['슈즈 · 가방', '골드 샌들 3cm / 라탄 클러치']
      ],
      point: '린넨 원피스는 주름이 자연스러운 것을 고르면 오히려 고급스러워요. 골드 샌들은 굽 3cm면 전시장에서도 편합니다.',
      rain: '린넨 원피스는 비에 무거워요. 같은 샌드 톤의 팬츠 코디로 바꾸고, 샌들 대신 방수 플랫을 신으세요.'
    },
    {
      image: 'images/hot-exhibition-2.jpg',
      title: '아이보리 투피스 & 펄',
      mood: '반소매 니트와 A라인 스커트, 밝고 단정한 두 벌.',
      palette: [['아이보리', '#F4EDDD'], ['펄 그레이', '#C9C5BC'], ['차콜', '#3A3833'], ['골드', '#B08D4F']],
      items: [
        ['아우터', '차콜 얇은 재킷'],
        ['상의', '아이보리 반소매 니트'],
        ['하의', '아이보리 A라인 미디 스커트 — 안감 있는 것'],
        ['슈즈 · 가방', '차콜 힐 3cm / 펄 클러치']
      ],
      point: '아이보리 스커트는 안감이 있는 것을 골라야 비치지 않아요. 차콜 재킷을 걸치면 전시장에서도 단정합니다.',
      rain: '아이보리 스커트 대신 펄 그레이 슬랙스로, 힐 대신 방수 플랫으로 바꾸세요.'
    }
  ],

  'hot-cafe': [
    {
      image: 'images/hot-cafe-1.jpg',
      title: '데님 셔츠 & 화이트, 시원한 오후',
      mood: '팔을 걷은 데님 셔츠, 가장 편한 여름 산책.',
      palette: [['라이트 데님', '#93A7BB'], ['화이트', '#F8F5ED'], ['스톤', '#C6BEAF'], ['코랄', '#C2745C']],
      items: [
        ['아우터', '얇은 데님 셔츠 — 오픈, 소매 걷기'],
        ['상의', '화이트 티'],
        ['하의', '라이트 데님 와이드'],
        ['슈즈 · 가방', '스니커즈 / 스톤 미니 크로스 + 코랄 스카프']
      ],
      point: '데님 셔츠는 소매를 걷고 허리에서 묶지 말고 그냥 걸치세요. 라이트 데님은 흰 티와 함께 입으면 시원해 보입니다.',
      rain: '데님 셔츠 대신 어두운 데님 재킷으로, 스니커즈는 방수로 바꾸세요.'
    },
    {
      image: 'images/hot-cafe-2.jpg',
      title: '세이지 & 크림',
      mood: '시원한 색 두 가지로 완성하는 여름 카페 차림.',
      palette: [['세이지', '#7E8B72'], ['크림', '#F4EEE0'], ['샌드', '#CDB796'], ['실버', '#B9BAB4']],
      items: [
        ['아우터', '세이지 얇은 니트 가디건'],
        ['상의', '크림 슬리브리스 니트 — 넓은 어깨끈'],
        ['하의', '샌드 와이드 팬츠'],
        ['슈즈 · 가방', '실버 샌들 / 크림 토트백']
      ],
      point: '세이지와 크림은 여름에도 차분해 보여요. 슬리브리스는 어깨끈이 넓은 것을 고르면 팔뚝이 편해집니다.',
      rain: '니트 가디건 대신 얇은 방수 재킷으로, 샌들 대신 방수 플랫으로 바꾸세요.'
    }
  ],

  'hot-trip': [
    {
      image: 'images/hot-trip-1.jpg',
      title: '화이트 원피스 & 라탄, 여름 나들이',
      mood: '햇빛을 막아 주는 얇은 셔츠 한 겹, 사진은 더 밝게.',
      palette: [['화이트', '#F8F5EE'], ['라탄', '#C6A47A'], ['스카이', '#A3B9CA'], ['레몬 포인트', '#D6B94E']],
      items: [
        ['아우터', '스카이 얇은 셔츠'],
        ['원피스', '화이트 코튼 미디 원피스'],
        ['슈즈 · 가방', '샌들 or 스니커즈 / 라탄백 + 레몬 스카프']
      ],
      point: '코튼 원피스는 허리선이 살짝 들어온 것을 고르세요. 스카이 셔츠를 걸치면 햇빛도 가려지고 사진도 밝게 나옵니다.',
      rain: '원피스 대신 화이트 팬츠에 얇은 방수 재킷으로, 샌들 대신 방수 스니커즈를 신으세요.'
    },
    {
      image: 'images/hot-trip-2.jpg',
      title: '네이비 & 화이트, 여행의 기본',
      mood: '가장 사진이 잘 나오는 두 색, 가벼운 여행 차림.',
      palette: [['네이비', '#29384F'], ['화이트', '#F7F4EC'], ['스카이', '#A5BBCC'], ['코랄', '#C2745C']],
      items: [
        ['아우터', '화이트 얇은 셔츠'],
        ['상의', '네이비 슬리브리스'],
        ['하의', '화이트 와이드 팬츠'],
        ['슈즈 · 가방', '화이트 스니커즈 / 네이비 크로스 + 코랄 스카프']
      ],
      point: '네이비 상의에 화이트 팬츠는 사진이 가장 잘 나오는 배색이에요. 팬츠는 주름이 적은 소재, 스니커즈는 가벼운 것으로.',
      rain: '화이트 팬츠 대신 네이비 팬츠로, 스니커즈는 방수로 바꾸세요.'
    }
  ]
};

/* ------------------------- 상태 ------------------------- */

const state = {
  band: null,        // freezing | chilly | mild | warm | hot
  occasion: null,    // work | exhibition | cafe | trip
  variant: 0,        // 0 | 1
  rain: false,
  source: 'manual'   // manual | weather
};

const $ = (id) => document.getElementById(id);

/* ------------------------- 날씨 ------------------------- */

const WEATHER_TEXT = {
  0: '맑음', 1: '대체로 맑음', 2: '구름 조금', 3: '흐림',
  45: '안개', 48: '안개',
  51: '약한 이슬비', 53: '이슬비', 55: '이슬비',
  56: '어는 이슬비', 57: '어는 이슬비',
  61: '약한 비', 63: '비', 65: '강한 비',
  66: '어는 비', 67: '어는 비',
  71: '약한 눈', 73: '눈', 75: '많은 눈', 77: '눈 알갱이',
  80: '소나기', 81: '소나기', 82: '강한 소나기',
  85: '눈 소나기', 86: '눈 소나기',
  95: '천둥번개', 96: '천둥번개', 99: '천둥번개'
};

const RAIN_CODES = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99];

function weatherText(code) {
  return WEATHER_TEXT[code] || '날씨 정보';
}

function isWet(code, precipitation) {
  return RAIN_CODES.indexOf(code) !== -1 || (typeof precipitation === 'number' && precipitation > 0);
}

function bandForTemp(temp) {
  if (temp <= 4) return 'freezing';
  if (temp <= 11) return 'chilly';
  if (temp <= 17) return 'mild';
  if (temp <= 22) return 'warm';
  return 'hot';
}

function bandById(id) {
  return BANDS.find((b) => b.id === id);
}

function occasionById(id) {
  return OCCASIONS.find((o) => o.id === id);
}

function setWeatherStatus(text, kind) {
  const el = $('weather-status');
  el.textContent = text;
  el.classList.remove('is-ok', 'is-error');
  if (kind) el.classList.add(kind);
}

async function fetchWeather(lat, lon, placeLabel) {
  const url = 'https://api.open-meteo.com/v1/forecast'
    + '?latitude=' + lat.toFixed(3)
    + '&longitude=' + lon.toFixed(3)
    + '&current=temperature_2m,weather_code,precipitation'
    + '&timezone=auto';

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  const cur = data && data.current;
  if (!cur || typeof cur.temperature_2m !== 'number') throw new Error('no current weather');

  return {
    temp: cur.temperature_2m,
    code: cur.weather_code,
    precipitation: cur.precipitation,
    place: placeLabel
  };
}

function applyWeather(w) {
  const band = BANDS.find((b) => b.id === bandForTemp(w.temp));
  const wet = isWet(w.code, w.precipitation);

  state.band = band.id;
  state.source = 'weather';
  state.rain = wet;
  $('rain-toggle').checked = wet;

  renderTempList();
  renderOccasionList();
  updateRainVisual();

  const tempText = Math.round(w.temp) + '°C';
  const desc = weatherText(w.code);
  const rainText = wet ? ' · 비·눈 소식이 있어요' : '';
  setWeatherStatus(
    w.place + ' ' + tempText + ' · ' + desc + ' — \'' + band.label + '\'로 골라 두었어요' + rainText,
    'is-ok'
  );
  $('weather-fallback').hidden = true;
}

function loadWeatherByLocation() {
  const btn = $('weather-btn');
  btn.disabled = true;
  $('weather-fallback').hidden = true;
  setWeatherStatus('지금 있는 곳의 날씨를 확인하고 있어요…');

  const fail = (message, offerFallback) => {
    btn.disabled = false;
    setWeatherStatus(message, 'is-error');
    $('weather-fallback').hidden = !offerFallback;
  };

  if (!navigator.geolocation) {
    fail('이 브라우저에서는 위치를 쓸 수 없어요. 아래에서 오늘 기온을 직접 골라 주세요.', true);
    return;
  }

  let settled = false;
  const timer = setTimeout(() => {
    if (settled) return;
    settled = true;
    fail('위치를 확인하는 데 오래 걸려요. 아래에서 기온을 직접 골라 주세요.', true);
  }, 12000);

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        const w = await fetchWeather(pos.coords.latitude, pos.coords.longitude, '지금 있는 곳');
        applyWeather(w);
      } catch (err) {
        fail('날씨 정보를 받아오지 못했어요. 아래에서 기온을 직접 골라 주세요.', true);
      } finally {
        btn.disabled = false;
      }
    },
    (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const denied = err && (err.code === 1 || err.code === 2);
      fail(
        denied
          ? '위치를 허용하지 않아 자동으로 불러오지 못했어요. 아래에서 기온을 직접 골라 주세요.'
          : '날씨를 불러오지 못했어요. 아래에서 기온을 직접 골라 주세요.',
        true
      );
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 }
  );
}

async function loadWeatherDaegu() {
  const btn = $('weather-btn');
  const fb = $('weather-fallback');
  btn.disabled = true;
  fb.disabled = true;
  setWeatherStatus('대구 날씨를 확인하고 있어요…');
  try {
    const w = await fetchWeather(35.83, 128.53, '대구');
    applyWeather(w);
  } catch (err) {
    setWeatherStatus('지금은 날씨를 불러올 수 없어요. 아래에서 기온을 직접 골라 주세요.', 'is-error');
    $('weather-fallback').hidden = false;
  } finally {
    btn.disabled = false;
    fb.disabled = false;
  }
}

/* ------------------------- 렌더링 · 조건 ------------------------- */

function renderTempList() {
  const wrap = $('temp-list');
  wrap.innerHTML = '';
  BANDS.forEach((b) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option';
    btn.dataset.band = b.id;
    btn.setAttribute('aria-pressed', String(state.band === b.id));
    btn.innerHTML =
      '<span class="option-body">'
      + '<span class="option-label">' + b.label
      + (state.band === b.id && state.source === 'weather' ? '<span class="auto-badge">날씨로 선택</span>' : '')
      + '</span>'
      + '<span class="option-hint">' + b.hint + '</span>'
      + '</span>'
      + '<span class="option-side">' + b.range + '</span>';
    if (state.band === b.id) {
      btn.classList.add('is-selected');
      if (state.source === 'weather') btn.classList.add('is-auto');
    }
    btn.addEventListener('click', () => {
      state.band = b.id;
      state.source = 'manual';
      state.variant = 0;
      renderTempList();
      maybeShowResult();
    });
    wrap.appendChild(btn);
  });
}

function renderOccasionList() {
  const wrap = $('occasion-list');
  wrap.innerHTML = '';
  OCCASIONS.forEach((o) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option';
    btn.dataset.occasion = o.id;
    btn.setAttribute('aria-pressed', String(state.occasion === o.id));
    btn.innerHTML =
      '<span class="option-icon">' + ICONS[o.icon] + '</span>'
      + '<span class="option-body">'
      + '<span class="option-label">' + o.label + '</span>'
      + '<span class="option-hint">' + o.hint + '</span>'
      + '</span>';
    if (state.occasion === o.id) btn.classList.add('is-selected');
    btn.addEventListener('click', () => {
      state.occasion = o.id;
      state.variant = 0;
      renderOccasionList();
      if (!state.band) {
        setWeatherStatus('오늘 기온을 먼저 골라 주세요. 위의 01에서 고르실 수 있어요.', 'is-error');
        const first = $('temp-list').querySelector('.option');
        if (first) first.focus({ preventScroll: false });
        return;
      }
      showResult();
    });
    wrap.appendChild(btn);
  });
}

function updateRainVisual() {
  $('rain-toggle').checked = state.rain;
}

function setRain(value) {
  state.rain = value;
  updateRainVisual();
  const chip = $('rain-chip');
  if (chip) chip.setAttribute('aria-pressed', String(value));
  if (!$('screen-result').hidden) renderResult();
}

/* ------------------------- 결과 ------------------------- */

function currentOutfit() {
  const key = state.band + '-' + state.occasion;
  const list = OUTFITS[key];
  if (!list) return null;
  return list[state.variant % list.length];
}

function showResult() {
  const outfit = currentOutfit();
  if (!outfit) return;

  $('screen-home').hidden = true;
  const result = $('screen-result');
  result.hidden = false;
  renderResult();
  preloadCombo();

  window.scrollTo({ top: 0, behavior: 'auto' });
  result.focus({ preventScroll: true });
}

function maybeShowResult() {
  if (state.band && state.occasion) showResult();
}

function renderLookbook(outfit, occ) {
  const box = $('lookbook');
  const img = $('lookbook-img');

  if (outfit.image) {
    if (img.getAttribute('src') !== outfit.image) img.setAttribute('src', outfit.image);
    img.alt = outfit.title + ' 착장 예시 — ' + occ.label + ' 코디';
    box.hidden = false;
    if (img.complete && img.naturalWidth > 0) img.classList.add('is-ready');
  } else {
    box.hidden = true;
    img.classList.remove('is-ready');
    img.removeAttribute('src');
    img.alt = '';
  }
}

/* 같은 조건의 다른 코디 사진을 미리 받아 두어 넘길 때 비지 않게 */
function preloadCombo() {
  const list = OUTFITS[state.band + '-' + state.occasion] || [];
  list.forEach((o) => {
    if (!o.image) return;
    const im = new Image();
    im.src = o.image;
  });
}

function renderResult() {
  const outfit = currentOutfit();
  if (!outfit) return;

  const band = bandById(state.band);
  const occ = occasionById(state.occasion);

  $('result-eyebrow').textContent =
    band.range + ' · ' + band.label + '   |   ' + occ.label;

  $('result-kicker').textContent =
    'TODAY’S COORDI ' + (state.variant + 1) + ' / ' + OUTFITS[state.band + '-' + state.occasion].length;

  $('result-title').textContent = outfit.title;
  $('result-mood').textContent = outfit.mood;

  renderLookbook(outfit, occ);

  const palette = $('palette');
  palette.innerHTML = '';
  outfit.palette.forEach(([name, hex]) => {
    const li = document.createElement('li');
    li.className = 'swatch';
    li.innerHTML =
      '<span class="swatch-chip" style="background:' + hex + '"></span>'
      + '<span class="swatch-name">' + name + '</span>';
    palette.appendChild(li);
  });

  const items = $('items');
  items.innerHTML = '';
  outfit.items.forEach(([label, value]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    row.appendChild(dt);
    row.appendChild(dd);
    items.appendChild(row);
  });

  $('point').textContent = outfit.point;

  const rainBox = $('rain-box');
  if (state.rain) {
    $('rain-tip').textContent = outfit.rain;
    rainBox.hidden = false;
  } else {
    rainBox.hidden = true;
  }
  $('rain-chip').setAttribute('aria-pressed', String(state.rain));

  const dots = $('dots');
  dots.innerHTML = '';
  const count = OUTFITS[state.band + '-' + state.occasion].length;
  for (let i = 0; i < count; i += 1) {
    const d = document.createElement('span');
    d.className = 'dot' + (i === state.variant % count ? ' is-on' : '');
    dots.appendChild(d);
  }
  $('dots-label').textContent = '같은 조건의 코디 ' + (state.variant + 1) + ' / ' + count;

  const next = $('next-btn');
  next.textContent = count > 1 ? '다른 코디 보기' : '코디 다시 보기';
}

function swapOutfit() {
  const list = OUTFITS[state.band + '-' + state.occasion];
  if (!list) return;
  state.variant = (state.variant + 1) % list.length;

  const card = $('coordi-card');
  card.classList.remove('is-swapping');
  void card.offsetWidth;
  card.classList.add('is-swapping');

  renderResult();
}

function goHome() {
  $('screen-result').hidden = true;
  $('screen-home').hidden = false;
  renderTempList();
  renderOccasionList();
  window.scrollTo({ top: 0, behavior: 'auto' });
  $('screen-home').focus({ preventScroll: true });
}

function restart() {
  state.band = null;
  state.occasion = null;
  state.variant = 0;
  state.source = 'manual';
  state.rain = false;
  $('rain-toggle').checked = false;
  setWeatherStatus('위치를 허용하면 오늘 기온을 바로 골라 드려요.');
  $('weather-fallback').hidden = true;
  goHome();
}

/* ------------------------- 공유 문구 ------------------------- */

function shareText() {
  const outfit = currentOutfit();
  const band = bandById(state.band);
  const occ = occasionById(state.occasion);
  if (!outfit) return '';

  const colors = outfit.palette.map(([name]) => name).join(' / ');
  const lines = [
    '「오늘 뭐 입지?」 4050 데일리 코디',
    '',
    '· 날씨: ' + band.label + ' (' + band.range + ')' + (state.rain ? ' · 비·눈 오는 날' : ''),
    '· 일정: ' + occ.label,
    '',
    '▸ ' + outfit.title,
    outfit.mood,
    '',
    '컬러: ' + colors
  ];
  outfit.items.forEach(([label, value]) => {
    lines.push(label + ': ' + value);
  });
  lines.push('');
  lines.push('포인트: ' + outfit.point);
  if (state.rain) lines.push('비·눈 팁: ' + outfit.rain);
  lines.push('');
  lines.push('— 오늘 뭐 입지? · 4050 데일리 코디');
  return lines.join('\n');
}

function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-1000px';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

let toastTimer = null;

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
}

async function copyShare() {
  const text = shareText();
  if (!text) return;

  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (err) {
      copied = legacyCopy(text);
    }
  } else {
    copied = legacyCopy(text);
  }

  toast(copied ? '공유 문구를 복사했어요. 붙여넣기 해 보세요.' : '복사가 되지 않았어요. 다시 한 번 눌러 주세요.');

  if (copied) {
    const btn = $('copy-btn');
    const original = btn.textContent;
    btn.textContent = '복사했어요 ✓';
    setTimeout(() => { btn.textContent = original; }, 1800);
  }
}

/* ------------------------- 이벤트 연결 ------------------------- */

function bind() {
  $('lookbook-img').addEventListener('load', (e) => {
    e.target.classList.add('is-ready');
  });

  $('weather-btn').addEventListener('click', loadWeatherByLocation);
  $('weather-fallback').addEventListener('click', loadWeatherDaegu);

  $('rain-toggle').addEventListener('change', (e) => {
    setRain(e.target.checked);
    if (e.target.checked) toast('비·눈 팁을 코디에 더했어요.');
  });

  $('rain-chip').addEventListener('click', () => {
    const next = !state.rain;
    setRain(next);
    if (next) toast('비·눈 팁을 코디에 더했어요.');
  });

  $('next-btn').addEventListener('click', swapOutfit);

  $('copy-btn').addEventListener('click', copyShare);

  $('back-btn').addEventListener('click', goHome);

  $('restart-btn').addEventListener('click', restart);

  // 결과 화면에서 키보드로 코디를 넘길 수 있게
  document.addEventListener('keydown', (e) => {
    if ($('screen-result').hidden) return;
    if (e.key === 'ArrowRight') swapOutfit();
  });

  // 처음 기온이 하나뿐인 시제품 안내용: URL 해시로 조건을 바로 열 수 있음
  const params = new URLSearchParams(location.search);
  const b = params.get('band');
  const o = params.get('occasion');
  if (b && bandById(b)) {
    state.band = b;
    if (o && occasionById(o)) {
      state.occasion = o;
      state.rain = params.get('rain') === '1';
      $('rain-toggle').checked = state.rain;
      renderTempList();
      renderOccasionList();
      showResult();
      return;
    }
  }
  if (params.get('rain') === '1') {
    state.rain = true;
    $('rain-toggle').checked = true;
  }
  renderTempList();
  renderOccasionList();
}

/* ------------------------- 시작 ------------------------- */

bind();

/* 검증·확인용 (콘솔에서 확인 가능) */
window.coordiApp = {
  state,
  bands: BANDS,
  occasions: OCCASIONS,
  outfits: OUTFITS,
  outfitCount: Object.keys(OUTFITS).reduce((n, k) => n + OUTFITS[k].length, 0),
  combos: Object.keys(OUTFITS).length,
  current: currentOutfit,
  shareText
};
