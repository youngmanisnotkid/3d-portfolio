// Works(작품) 카드 왼쪽 표지 그림을 새 스티커로 다시 만든다.
// 표지 = 어두운 그라데이션 배경(tools/cover-bg.png, 기존 표지에서 뽑은 것) + 스티커 + 부드러운 그림자.
//
// 사용법 (tools 폴더에서): npm run work-covers
// 표지 ↔ 스티커 짝은 아래 COVERS에서 바꾼다. 스티커 그림이 sticker-art/에 없으면 그 표지는 건너뛴다.
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { loadArt } from './sticker-art-lib.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(here, '../web/public/works/covers')
const artDir = path.join(here, 'sticker-art')

// 표지 이름(web/src/data/works.ts의 SECTION_COVERS) → 스티커 그림
const COVERS = {
  waytouos: '05-waytouos.png',
  data: '04-17-5m-rows.png',
  retail: '02-iqos-leader.png',
  // product(노트북)는 원래 장식 스티커 그대로라 바꾸지 않는다
}

const BOX = 345 // 스티커가 들어갈 정사각 상자(px). 기존 표지 스티커 크기(약 340px)와 맞춤
const CENTER = { x: 356, y: 236 } // 기존 표지 스티커 중심
const TILT = -4 // 살짝 기울임(도)

const bg = path.join(here, 'cover-bg.png')
const { width: W, height: H } = await sharp(bg).metadata()

for (const [name, file] of Object.entries(COVERS)) {
  const src = path.join(artDir, file)
  if (!fs.existsSync(src)) {
    console.log(`건너뜀 ${name}: ${file} 없음`)
    continue
  }
  const { img } = await loadArt(src)
  const sticker = await img
    .png()
    .toBuffer()
    .then((b) => sharp(b).resize(BOX, BOX, { fit: 'inside' }).rotate(TILT, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer())
  const meta = await sharp(sticker).metadata()
  // 그림자: 스티커 모양(알파)을 검게 칠해 흐리게, 아래로 살짝
  const alpha = await sharp(sticker).extractChannel('alpha').toBuffer()
  const shadow = await sharp({ create: { width: meta.width, height: meta.height, channels: 3, background: { r: 0, g: 0, b: 0 } } })
    .joinChannel(await sharp(alpha).linear(0.55, 0).toBuffer())
    .png()
    .toBuffer()
    .then((b) => sharp(b).extend({ top: 24, bottom: 24, left: 24, right: 24, background: { r: 0, g: 0, b: 0, alpha: 0 } }).blur(9).png().toBuffer())
  const left = Math.round(CENTER.x - meta.width / 2)
  const top = Math.round(CENTER.y - meta.height / 2)
  const out = path.join(outDir, `${name}.png`)
  await sharp(bg)
    .composite([
      { input: shadow, left: left - 24, top: top - 24 + 8 },
      { input: sticker, left, top },
    ])
    .png({ compressionLevel: 9 })
    .toFile(out)
  console.log(`표지 ${name}.png ← ${file} (${W}x${H})`)
}
