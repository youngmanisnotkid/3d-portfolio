# 새 스티커 그림 넣는 곳

GPT로 만든 스티커를 **아래 파일 이름 그대로** 이 폴더에 넣고, `tools` 폴더에서 `npm run swap-stickers`를 실행하면
`web/public/models/me.glb` 안의 스티커 그림만 바뀝니다. (스티커 모양·위치는 그대로)
없는 파일은 원래 그림을 계속 씁니다.

| 파일 이름 | 이력 (얼굴 위치) | 글자 |
|---|---|---|
| `02-iqos-leader.png` | 필립모리스 아이코스 (첫 번째 정거장) | IQOS LEADER |
| `01-uos-biz.png` | 서울시립대 경영학부 | UOS BIZ |
| `03-slw-2026.png` | 스마트라이프위크 2026 | SLW 2026 |
| `04-17-5m-rows.png` | 롯데카드 거래데이터 | 17.5M ROWS |
| `05-waytouos.png` | waytouos | WAYTOUOS |
| `06-compass.png` 외 3개 | 장식(나침반·반짝이·노트북·화살표) | 없음 |

## 그림 규칙

- 배경은 **자홍색 #FF00FF 단색**(도구가 알아서 투명하게 지우고 여백을 잘라 냄) 또는 투명 PNG
- 스티커 바깥 **두꺼운 흰 테두리**까지 한 덩어리로, 그림자·그라데이션 없이
- **정사각형에 가깝게**(얼굴에 붙은 스티커 칸이 거의 정사각형이라 길쭉하면 작아 보임)
- 배경에 자홍색 계열(분홍·보라)을 쓰지 않기 — 같이 지워질 수 있음

## GPT 프롬프트 (한 장씩, 로고 첨부)

```
A single die-cut sticker, retro pop cartoon style, based on the attached [회사/학교] logo —
keep the logo's shapes and colors recognizable, simplified with thick black outlines and flat colors.
Bold [폰트 이름]-style text on a ribbon banner at the bottom, spelled exactly: "[글자]".
Thick white outline around the whole sticker. Centered, nearly square, the sticker fills about 80% of the frame.
Flat solid #FF00FF magenta background, no shadows, no gradients, no other objects.
```

글자 철자는 GPT가 자주 틀리니 꼭 확인하세요.
