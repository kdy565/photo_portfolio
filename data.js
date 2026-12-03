// ─────────────────────────────────────────────────────────────
//  사이트 내용은 이 파일만 고치면 됩니다.
//  사진은 images/<slug>/ 폴더에 넣고, 아래 photos 목록에 파일명을 적으세요.
//  목록 순서 = 화면에 보이는 순서입니다.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "DOYEON KIM",
  instagram: "",          // 예: "https://instagram.com/아이디"  (비워두면 메뉴에서 숨김)
  email: "",              // 예: "hello@doyeonkim.kr"           (비워두면 숨김)
  about: [
    "여기에 짧은 소개를 적으세요.",
    "두 번째 문단도 쓸 수 있습니다. 문단마다 따옴표로 감싸고 쉼표로 구분하세요."
  ]
};

window.SERIES = [
  {
    slug: "series-01",
    title: "SERIES 01",
    year: "2026",
    medium: "35mm film",
    text: "시리즈 설명을 한두 문장으로 적으세요. 비워두면 표시되지 않습니다.",
    cover: "cover.jpg",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"]
  },
  {
    slug: "series-02",
    title: "SERIES 02",
    year: "2025",
    medium: "120 film",
    text: "",
    cover: "cover.jpg",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"]
  },
  {
    slug: "series-03",
    title: "SERIES 03",
    year: "2025",
    medium: "35mm film",
    text: "",
    cover: "cover.jpg",
    photos: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"]
  }
];
