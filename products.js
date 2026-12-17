const CATEGORIES = {
  "all": "전체",
  "diary": "다이어리",
  "memo": "메모·플래너",
  "tools": "기록 도구",
  "sticker": "스티커·테이프",
  "refill": "다이어리 내지"
};
const PRODUCTS = [
  {
    "id": "diary-001",
    "name": "다이어리 기본형 블랙",
    "category": "diary",
    "price": 18500,
    "thumbnail": "assets/diary-001.webp",
    "images": [
      "assets/diary-001.webp"
    ],
    "description": "차분한 블랙 컬러와 스냅 잠금 방식으로 일상의 기록을 간결하게 보관하세요.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "가죽 표지의 질감과 스티치, 한 손으로 여닫기 좋은 스냅 밴드를 살펴보세요.",
    "reference": {
      "image": "assets/diary-001-detail.webp",
      "heading": "제품 디테일",
      "description": "가까이에서 본 블랙 스냅 밴드와 PageOne 각인."
    }
  },
  {
    "id": "diary-002",
    "name": "다이어리 기본형 브라운",
    "category": "diary",
    "price": 18500,
    "thumbnail": "assets/diary-002.webp",
    "images": [
      "assets/diary-002.webp"
    ],
    "description": "따뜻한 브라운 컬러와 스냅 잠금 밴드가 어우러진 다이어리입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "표지의 가죽 질감과 브라운 스티치, 잠금 밴드의 디테일을 확인해 보세요.",
    "reference": {
      "image": "assets/diary-002-detail.webp",
      "heading": "제품 디테일",
      "description": "브라운 스냅 밴드와 가장자리 스티치."
    }
  },
  {
    "id": "diary-003",
    "name": "스트링 다이어리 블랙",
    "category": "diary",
    "price": 18000,
    "thumbnail": "assets/diary-003.webp",
    "images": [
      "assets/diary-003.webp"
    ],
    "description": "미니멀한 블랙 가죽 표지에 스트링으로 여닫는 다이어리입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "스트링을 풀고 한 장씩 기록할 수 있는 간결한 형태. 표지와 스트링의 디테일을 살펴보세요.",
    "reference": {
      "image": "assets/diary-003-detail.webp",
      "heading": "제품 디테일",
      "description": "블랙 스트링의 굵기와 표지의 질감."
    }
  },
  {
    "id": "diary-004",
    "name": "스트링 다이어리 브라운",
    "category": "diary",
    "price": 18000,
    "thumbnail": "assets/diary-004.webp",
    "images": [
      "assets/diary-004.webp"
    ],
    "description": "브라운 가죽 표지에 탄성 스트링을 더한 다이어리입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "가죽 특유의 깊은 색감과 수평으로 감기는 스트링이 자연스럽게 어우러집니다.",
    "reference": {
      "image": "assets/diary-004-detail.webp",
      "heading": "제품 디테일",
      "description": "브라운 스트링과 가죽의 차분한 색감."
    }
  },
  {
    "id": "memo-001",
    "name": "미니멀 그리드 메모패드",
    "category": "memo",
    "price": 4500,
    "thumbnail": "assets/memo-001.webp",
    "images": [
      "assets/memo-001.webp"
    ],
    "description": "작은 생각부터 짧은 메모까지 자유롭게 담는 미니멀 그리드 메모패드입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "책상 위에 두고 필요한 순간에 한 장씩 메모로 활용해 보세요.",
    "reference": {
      "image": "assets/hero-10.webp",
      "heading": "사용 예시",
      "description": "클립과 함께 짧은 메모를 한눈에 정리한 모습."
    }
  },
  {
    "id": "memo-002",
    "name": "데일리 루틴 트래커 패드",
    "category": "memo",
    "price": 5000,
    "thumbnail": "assets/memo-002.webp",
    "images": [
      "assets/memo-002.webp"
    ],
    "description": "일상의 작은 루틴을 한눈에 확인할 수 있는 데일리 루틴 트래커 패드입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "매일 확인하고 싶은 습관을 적어 부담 없이 체크해 보세요.",
    "reference": {
      "image": "assets/hero-07.webp",
      "heading": "사용 예시",
      "description": "손에 들고 작은 루틴을 확인하는 모습."
    }
  },
  {
    "id": "memo-003",
    "name": "데일리 투두 메모패드",
    "category": "memo",
    "price": 5000,
    "thumbnail": "assets/memo-003.webp",
    "images": [
      "assets/memo-003.webp"
    ],
    "description": "오늘 해야 할 일을 간결하게 정리할 수 있는 체크리스트 메모패드입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "작은 일부터 기록하고 완료할 때마다 체크해 보세요.",
    "reference": {
      "image": "assets/hero-09.webp",
      "heading": "사용 예시",
      "description": "체크리스트에 오늘 할 일을 정리한 모습."
    }
  },
  {
    "id": "tools-001",
    "name": "레코드 아이보리 북마크",
    "category": "tools",
    "price": 2000,
    "thumbnail": "assets/tools-001.webp",
    "images": [
      "assets/tools-001.webp"
    ],
    "description": "읽고 있던 페이지나 기록하고 싶은 문장을 표시하는 아이보리 북마크입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "다이어리와 책 사이에 끼워 필요한 페이지를 쉽게 다시 찾아보세요.",
    "reference": {
      "image": "assets/hero-11.webp",
      "heading": "사용 예시",
      "description": "읽던 페이지에 북마크를 끼운 모습."
    }
  },
  {
    "id": "tools-002",
    "name": "레트로 블랙 날짜 스탬프와 잉크 패드",
    "category": "tools",
    "price": 6000,
    "thumbnail": "assets/tools-002.webp",
    "images": [
      "assets/tools-002.webp"
    ],
    "description": "기록하는 순간에 날짜를 찍어 남기는 블랙 스탬프와 잉크 패드 구성입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "사진, 메모, 다이어리 한쪽에 날짜를 표시해 오늘의 기록을 완성해 보세요.",
    "reference": {
      "image": "assets/hero-12.webp",
      "heading": "사용 예시",
      "description": "날짜를 메모에 남기는 모습."
    }
  },
  {
    "id": "tools-003",
    "name": "미니멀 블랙 펜 트레이 세트",
    "category": "tools",
    "price": 6500,
    "thumbnail": "assets/tools-003.webp",
    "images": [
      "assets/tools-003.webp"
    ],
    "description": "검은색 트레이와 펜이 함께 놓이는 미니멀한 기록 도구 세트입니다.",
    "options": [],
    "isNew": true,
    "isBest": false,
    "longDescription": "자주 사용하는 펜을 한곳에 정돈해 기록을 시작할 때 쉽게 꺼내 사용할 수 있어요."
  },
  {
    "id": "tools-004",
    "name": "매트블랙 와이드 북클립",
    "category": "tools",
    "price": 4000,
    "thumbnail": "assets/tools-004.webp",
    "images": [
      "assets/tools-004.webp"
    ],
    "description": "책이나 다이어리를 펼쳐 두고 기록하기 좋은 와이드 형태의 매트블랙 북클립입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "읽던 페이지를 고정하거나 기록 중인 내지를 정리할 때 활용해 보세요.",
    "reference": {
      "image": "assets/hero-13.webp",
      "heading": "사용 예시",
      "description": "페이지를 고정하고 독서에 집중하는 모습."
    }
  },
  {
    "id": "tools-005",
    "name": "데일리 컬러 볼펜",
    "category": "tools",
    "price": 1500,
    "thumbnail": "assets/tools-005.webp",
    "images": [
      "assets/tools-005.webp"
    ],
    "description": "매일의 기록에 자연스럽게 어울리는 차분한 컬러의 볼펜입니다.",
    "options": [],
    "isNew": false,
    "isBest": false,
    "longDescription": "블랙, 그레이, 버건디 세 가지 컬러로 취향에 맞는 기록을 시작해 보세요."
  },
  {
    "id": "sticker-001",
    "name": "모노 데이트 닷 스티커팩",
    "category": "sticker",
    "price": 2000,
    "thumbnail": "assets/sticker-001.webp",
    "images": [
      "assets/sticker-001.webp"
    ],
    "description": "날짜를 간결하게 표시하는 1–31 숫자 원형 스티커팩입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "다이어리나 플래너의 날짜가 필요한 위치에 붙여 한 장씩 나만의 기록을 만들어 보세요."
  },
  {
    "id": "sticker-002",
    "name": "미니멀 도트 스티커 세트 팩",
    "category": "sticker",
    "price": 2000,
    "thumbnail": "assets/sticker-002.webp",
    "images": [
      "assets/sticker-002.webp"
    ],
    "description": "단순한 원형 도트로 기록에 작은 표시를 더하는 스티커 세트입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "중요한 일정, 완료한 일, 분류가 필요한 메모에 붙여 사용해 보세요."
  },
  {
    "id": "sticker-003",
    "name": "블랙 & 화이트 마스킹 테이프 세트",
    "category": "sticker",
    "price": 3000,
    "thumbnail": "assets/sticker-003.webp",
    "images": [
      "assets/sticker-003.webp"
    ],
    "description": "블랙과 화이트의 간결한 조합으로 사진이나 메모를 붙이는 마스킹 테이프 세트입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "기록에 사진과 짧은 메모를 덧붙여 나만의 페이지를 만들어 보세요.",
    "reference": {
      "image": "assets/hero-14.webp",
      "heading": "사용 예시",
      "description": "사진 가장자리를 테이프로 붙인 기록 예시."
    }
  },
  {
    "id": "sticker-004",
    "name": "기록하는 고양이 스티커팩",
    "category": "sticker",
    "price": 4000,
    "thumbnail": "assets/sticker-004.webp",
    "images": [
      "assets/sticker-004.webp"
    ],
    "description": "기록하는 고양이의 다양한 모습을 담은 흑백 일러스트 스티커팩입니다.",
    "options": [],
    "isNew": false,
    "isBest": true,
    "longDescription": "서로 다른 그림이 담긴 3장의 스티커를 기록의 분위기에 맞춰 골라 붙여 보세요."
  },
  {
    "id": "refill-001",
    "name": "줄노트 내지 · 6공형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-001.webp",
    "images": [
      "assets/refill-001.webp"
    ],
    "description": "하루의 생각과 문장을 차분히 정리하기 좋은 줄노트 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "하루의 생각과 문장을 차분히 정리하기 좋은 줄노트 내지입니다. 6공형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-002",
    "name": "줄노트 내지 · 노트형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-002.webp",
    "images": [
      "assets/refill-002.webp"
    ],
    "description": "하루의 생각과 문장을 차분히 정리하기 좋은 줄노트 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "하루의 생각과 문장을 차분히 정리하기 좋은 줄노트 내지입니다. 노트형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-003",
    "name": "무지 내지 · 6공형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-003.webp",
    "images": [
      "assets/refill-003.webp"
    ],
    "description": "글, 그림, 사진을 자유롭게 담을 수 있는 무지 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "글, 그림, 사진을 자유롭게 담을 수 있는 무지 내지입니다. 6공형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-004",
    "name": "무지 내지 · 노트형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-004.webp",
    "images": [
      "assets/refill-004.webp"
    ],
    "description": "글, 그림, 사진을 자유롭게 담을 수 있는 무지 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "글, 그림, 사진을 자유롭게 담을 수 있는 무지 내지입니다. 노트형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-005",
    "name": "도트 내지 · 6공형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-005.webp",
    "images": [
      "assets/refill-005.webp"
    ],
    "description": "글씨와 그림을 자유롭게 정리하기 좋은 도트 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "글씨와 그림을 자유롭게 정리하기 좋은 도트 내지입니다. 6공형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-006",
    "name": "도트 내지 · 노트형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-006.webp",
    "images": [
      "assets/refill-006.webp"
    ],
    "description": "글씨와 그림을 자유롭게 정리하기 좋은 도트 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "글씨와 그림을 자유롭게 정리하기 좋은 도트 내지입니다. 노트형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-007",
    "name": "그리드 내지 · 6공형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-007.webp",
    "images": [
      "assets/refill-007.webp"
    ],
    "description": "일정과 기록을 반듯하게 정리하기 좋은 그리드 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "일정과 기록을 반듯하게 정리하기 좋은 그리드 내지입니다. 6공형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-008",
    "name": "그리드 내지 · 노트형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-008.webp",
    "images": [
      "assets/refill-008.webp"
    ],
    "description": "일정과 기록을 반듯하게 정리하기 좋은 그리드 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "일정과 기록을 반듯하게 정리하기 좋은 그리드 내지입니다. 노트형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-009",
    "name": "먼슬리 내지 · 6공형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-009.webp",
    "images": [
      "assets/refill-009.webp"
    ],
    "description": "한 달의 흐름과 중요한 일정을 한눈에 기록하는 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "한 달의 흐름과 중요한 일정을 한눈에 기록하는 내지입니다. 6공형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-010",
    "name": "먼슬리 내지 · 노트형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-010.webp",
    "images": [
      "assets/refill-010.webp"
    ],
    "description": "한 달의 흐름과 중요한 일정을 한눈에 기록하는 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "한 달의 흐름과 중요한 일정을 한눈에 기록하는 내지입니다. 노트형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-011",
    "name": "위클리 내지 · 6공형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-011.webp",
    "images": [
      "assets/refill-011.webp"
    ],
    "description": "한 주의 계획과 일상을 나누어 기록하는 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "한 주의 계획과 일상을 나누어 기록하는 내지입니다. 6공형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  },
  {
    "id": "refill-012",
    "name": "위클리 내지 · 노트형",
    "category": "refill",
    "price": 2000,
    "thumbnail": "assets/refill-012.webp",
    "images": [
      "assets/refill-012.webp"
    ],
    "description": "한 주의 계획과 일상을 나누어 기록하는 내지입니다.",
    "options": [
      {
        "id": "white",
        "label": "하양"
      },
      {
        "id": "cream",
        "label": "크림"
      }
    ],
    "isNew": false,
    "isBest": false,
    "longDescription": "한 주의 계획과 일상을 나누어 기록하는 내지입니다. 노트형 · 하양 / 크림 2가지 색상으로 준비했습니다."
  }
];
const HERO_PHOTOS = [
  "assets/hero-01.webp",
  "assets/hero-02.webp",
  "assets/hero-03.webp",
  "assets/hero-04.webp",
  "assets/hero-05.webp",
  "assets/hero-06.webp",
  "assets/hero-07.webp",
  "assets/hero-08.webp",
  "assets/hero-09.webp",
  "assets/hero-10.webp",
  "assets/hero-11.webp",
  "assets/hero-12.webp",
  "assets/hero-13.webp",
  "assets/hero-14.webp",
  "assets/hero-15.webp"
];
const REVIEW_PHOTOS = [
  "assets/review-01.webp",
  "assets/review-02.webp",
  "assets/review-03.webp",
  "assets/review-04.webp",
  "assets/review-05.webp",
  "assets/review-06.webp"
];
