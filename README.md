# 포트폴리오 사이트

빌드 과정 없는 순수 HTML/CSS/JS 정적 사이트입니다. `index.html`을 브라우저로 열면 바로 확인됩니다.

## 구조
```
index.html      # 전체 섹션 (소개/스킬/프로젝트/경험/연락)
css/style.css   # 스타일 (맨 위 :root 변수로 색상 변경)
js/main.js      # 다크모드, 모바일 메뉴, 스크롤 효과
assets/         # 이미지 (profile.jpg, 프로젝트 썸네일 등) — 직접 추가
```

## 배포 + 도메인 연결 (추천: Cloudflare Pages / Vercel / Netlify)
1. GitHub에 저장소 생성 후 이 폴더를 push
2. Vercel(또는 Netlify, Cloudflare Pages)에서 저장소 import → Framework "Other", 빌드 명령 없음
3. 배포 후 Settings → Domains에서 구입한 도메인 추가
4. 안내되는 DNS 레코드(A / CNAME)를 도메인 업체 DNS 설정에 입력 → HTTPS 자동 적용
