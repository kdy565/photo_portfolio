# photo_portfolio

검은 배경 · 흰 타이틀 사진 포트폴리오. 빌드 없는 정적 사이트라서 GitHub Pages에 그대로 올리면 됩니다.

## 사진 바꾸기
1. `images/<시리즈이름>/` 폴더에 사진을 넣습니다. 긴 변 2000px 안팎의 JPG를 추천해요.
2. `data.js`에서 시리즈 제목, 연도, 필름, 설명, `cover`, `photos` 목록을 고칩니다.
3. 시리즈를 추가하려면 `data.js`의 `{ ... }` 블록 하나를 복사해서 `slug`(=폴더 이름)를 바꾸세요.

자기소개, 이메일, 인스타그램 주소도 `data.js` 맨 위 `SITE`에서 바꿉니다.

## 페이지
- `index.html`: 시리즈 목록 (대표 사진 + 큰 제목 + SEE MORE)
- `series.html?s=<slug>`: 시리즈 사진 (클릭하면 크게 보기, ← → 키로 넘기기)
- `about.html`: 소개

## 배포
Settings → Pages → Source: **Deploy from a branch**, `main` / `(root)`  
Custom domain: `doyeonkim.kr` (`CNAME` 파일에 이미 들어 있음)
