# 제자로교회 홈페이지

기독교대한감리회 제자로교회 홈페이지입니다. React + Vite로 만든 한 페이지짜리 반응형 사이트로, 휴대폰(767px 이하)과 PC 화면에서 각각 맞는 배치로 보입니다.

## 내용 고치기

교회 이름, 예배 시간, 목사님 약력, 비전, 공동체, 교회 소식, 오시는 길, 헌금 계좌 등 **문구는 거의 모두 `src/data.js` 한 파일**에 있습니다. GitHub 웹 화면에서 이 파일을 열고 연필(Edit) 버튼으로 고친 뒤 커밋하면 몇 분 뒤 사이트에 자동으로 반영됩니다.

- **교회 소식**: `news` 목록에 항목을 넣으면 '교회 소식' 구역이 나타나고, 비워 두면 숨겨집니다.
- **목사님 사진**: 사진을 `src/assets/pastor.jpg`로 올리고 `pastor.photo`를 아래처럼 바꾸세요.
  ```js
  photo: new URL('./assets/pastor.jpg', import.meta.url).href,
  ```
- **첫 화면 사진**: `src/assets/hero.jpg`를 같은 이름의 새 사진으로 바꾸면 됩니다.
- **지도**: '오시는 길'의 카카오맵은 `public/map.html`에 있습니다. `data.js`의 주소를 바꿔도 지도는 따라 바뀌지 않으니, 이사하면 이 파일 안의 안내대로 약도 소스를 새로 만들어 바꾸세요.

## 내 컴퓨터에서 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 배포용 파일을 dist/ 에 만듭니다
```

## GitHub Pages 배포

`main` 브랜치에 올리면 `.github/workflows/deploy.yml`이 자동으로 빌드해서 GitHub Pages에 배포합니다.

처음 한 번만 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔 주세요.

사이트 주소는 저장소 위치에 따라 정해집니다.

| 저장소 | 사이트 주소 |
|---|---|
| `levelup233/jejaro` | https://levelup233.github.io/jejaro/ |
| `jejaro/church` (GitHub 계정 또는 조직 이름이 `jejaro`) | https://jejaro.github.io/church/ |

빌드가 상대 경로(`base: './'`)로 되어 있어서, 어느 저장소에 올려도 코드를 고칠 필요는 없습니다.
