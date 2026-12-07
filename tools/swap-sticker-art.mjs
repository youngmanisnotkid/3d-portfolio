// 스티커 "그림"만 바꾸기: me.glb 안의 스티커 텍스처(3x3 아틀라스)만 새로 만들어 끼운다.
// 스티커 모양·위치(얼굴에 붙은 메시)는 그대로라 원본 Tripo 모델 없이도 된다.
//
// 사용법 (저장소 루트에서):
//   cd tools && npm install          (처음 한 번)
//   node tools/swap-sticker-art.mjs  [새그림폴더=tools/sticker-art] [glb=web/public/models/me.glb]
//
// 새 그림 규칙:
//   - 파일 이름은 tools/stickers.json의 file과 같게 (예: 02-iqos-leader.png). 없는 파일은 원래 그림을 그대로 쓴다.
//   - 배경 투명 PNG. 스티커 바깥 흰 테두리까지 그림 안에 넣는다(투명도 40% 미만은 잘려 보이지 않음).
//   - 비율이 원래 그림과 달라도 되지만, 원래 그림 상자 안에 "맞춰 넣기"라서 비율이 많이 다르면 작아 보인다.
//     원래 그림은 거의 정사각형(약 400x400)이라 정사각형으로 만들면 꽉 찬다.
//
// 아틀라스 배치(2048px, 3열, 여백 12px, 칸 가운데 정렬)는 build-glb.mjs와 똑같이 계산해야
// 이미 glb에 구워진 UV와 맞는다. 배치 기준 크기는 web/public/stickers의 "원래" 그림 크기다.
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const artDir = path.resolve(process.argv[2] || path.join(here, 'sticker-art'))
const glbPath = path.resolve(process.argv[3] || path.join(root, 'web/public/models/me.glb'))
const origDir = path.join(root, 'web/public/stickers')
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'stickers.json'), 'utf8'))

const files = cfg.stickers.map((s) => s.file).filter((f, i, a) => a.indexOf(f) === i)
const A = 2048
const cols = 3
const cell = Math.floor(A / cols)
const pad = 12

const comps = []
const used = []
for (let i = 0; i < files.length; i++) {
  const f = files[i]
  // 배치는 원래 그림 크기로 계산(= glb UV와 일치)
  const meta = await sharp(path.join(origDir, f)).metadata()
  const k = Math.min((cell - 2 * pad) / meta.width, (cell - 2 * pad) / meta.height)
  const w = Math.round(meta.width * k)
  const h = Math.round(meta.height * k)
  const x = (i % cols) * cell + Math.round((cell - w) / 2)
  const y = Math.floor(i / cols) * cell + Math.round((cell - h) / 2)
  // 새 그림이 있으면 그걸, 없으면 원래 그림을 같은 상자(w x h)에 맞춰 넣는다
  const newPath = path.join(artDir, f)
  const src = fs.existsSync(newPath) ? newPath : path.join(origDir, f)
  if (src === newPath) used.push(f)
  const input = await sharp(src)
    .resize(w, h, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
  comps.push({ input, left: x, top: y })
}

const atlas = await sharp({ create: { width: A, height: A, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite(comps)
  .webp({ quality: 90, alphaQuality: 100 })
  .toBuffer()

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
const doc = await io.read(glbPath)
const tex = doc.getRoot().listTextures().find((t) => t.getName() === 'stickers')
if (!tex) throw new Error('glb에 이름이 stickers인 텍스처가 없습니다')
tex.setImage(new Uint8Array(atlas)).setMimeType('image/webp')
await io.write(glbPath, doc)

console.log(`새 그림 ${used.length}개 적용: ${used.join(', ') || '(없음, 원래 그림으로 다시 만듦)'}`)
console.log('저장:', path.relative(root, glbPath), (fs.statSync(glbPath).size / 1e6).toFixed(2), 'MB')
