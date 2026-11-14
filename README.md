# 포트폴리오 사이트

빌드 과정 없는 순수 HTML/CSS/JS 정적 사이트입니다. `index.html`을 브라우저로 열면 바로 확인됩니다.

- 주소: https://www.kwsacct.kr
- 배포: GitHub `main` 브랜치에 push하면 Railway(`portfolio` 서비스)가 자동으로 배포합니다.

## 구조
```
index.html      # 전체 섹션 (소개/스킬/프로젝트/활동·수상/연락)
css/style.css   # 스타일 (맨 위 :root 변수로 색상 변경)
js/main.js      # 다크모드, 모바일 메뉴, 세미나 접기, 스크롤 효과
assets/         # 이미지 (profile.jpg, og-image.png, 프로젝트 썸네일 등)
```

## 주의
- `.gitignore`에 등록된 `연구실 세미나 자료/`, `*.pptx`, `*.pdf`는 GitHub와 배포에 올라가지 않습니다.
- 사이트에 쓸 이미지는 `assets/` 폴더에만 넣으세요.
