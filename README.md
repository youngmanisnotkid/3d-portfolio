# 김영웅 3D 포트폴리오

스크롤하면 카메라가 3D 캐릭터 얼굴의 경력 스티커를 하나씩 찾아가며 이력을 보여 주는 포트폴리오 사이트입니다. 한국어 / English 전환을 지원합니다.

- 프레임워크: React 18 · TypeScript · React Three Fiber · Vite (정적 사이트, 서버·API 키 없음)
- 내용 수정 위치
  - 첫 화면 소개: `web/src/App.tsx`의 `COPY`
  - 이력(카메라 정거장 5곳): `web/src/ui/Resume.tsx`
  - 프로젝트 목록: `web/src/data/works.ts`, 상세 페이지: `web/src/content/works/*.md`
  - 3D 캐릭터: `web/public/models/me.glb` (재생성: `tools/build-glb.mjs` + `tools/stickers.json`)

```bash
cd web
npm install
npm run dev     # http://localhost:5173
npm run build   # web/dist
```

## 크레딧과 라이선스

이 사이트의 코드는 Sen Zheng의 [sen-3d-resume](https://github.com/dayinji/sen-3d-resume)(MIT)을 바탕으로 만들었습니다. 원작의 MIT 라이선스(`LICENSE`)와 고지(`NOTICE`)를 그대로 유지합니다.
원작자의 개인 콘텐츠(이름, 캐릭터 모델, 이력, 로고)는 모두 제거했고, 이 저장소의 이력·프로젝트 내용, 캐릭터 모델, 스티커 이미지는 © 2026 김영웅입니다.
