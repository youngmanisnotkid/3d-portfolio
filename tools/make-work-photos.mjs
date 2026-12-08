// 작품 팝업 사진 만들기: tools/work-photos/<slug>/ 의 원본 사진을 줄여서
// web/public/works/<slug>/ 에 webp로 저장한다. (위치·카메라 정보는 지워진다)
//
// 사용법 (tools 폴더에서): npm run work-photos
//
// - <slug> 폴더 이름은 web/src/content/works/<slug>.md 와 같아야 한다 (예: waytouos, card-agent)
// - 파일 이름이 banner(.jpg/.png/...)이면 팝업 맨 위 큰 그림이 된다.
//   <slug>.md 와 <slug>-en.md 의 frontmatter에 banner 줄을 자동으로 넣는다.
// - 나머지 사진은 파일 이름 순서대로 01.webp, 02.webp … 로 저장되고,
//   팝업 본문 md에 붙여 넣을 줄(![설명](/works/<slug>/01.webp))을 출력한다.
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const inRoot = path.join(here, 'work-photos')
const outRoot = path.join(root, 'web/public/works')
const mdRoot = path.join(root, 'web/src/content/works')

const IMAGE = /\.(jpe?g|png|webp|gif|tiff?|avif)$/i
const BANNER_W = 1920 // 팝업 맨 위(가로로 넓게 잘려 보임)
const PHOTO_W = 1400 // 본문 사진(팝업 글 폭이 약 650px, 고해상도 화면 고려)

// frontmatter의 banner 줄을 넣거나 바꾼다
function setBanner(mdPath, value) {
  if (!fs.existsSync(mdPath)) return false
  const raw = fs.readFileSync(mdPath, 'utf8')
  const m = /^---\s*\r?\n([\s\S]*?)\r?\n---/.exec(raw)
  if (!m) return false
  const lines = m[1].split(/\r?\n/).filter((l) => !/^banner\s*:/.test(l.trim()))
  const ti = lines.findIndex((l) => /^title\s*:/.test(l.trim()))
  lines.splice(ti >= 0 ? ti + 1 : 0, 0, `banner: ${value}`)
  fs.writeFileSync(mdPath, raw.replace(m[1], lines.join('\n')))
  return true
}

if (!fs.existsSync(inRoot)) {
  console.log('tools/work-photos 폴더가 없습니다')
  process.exit(0)
}

const slugs = fs.readdirSync(inRoot).filter((d) => fs.statSync(path.join(inRoot, d)).isDirectory())
if (!slugs.length) console.log('tools/work-photos/<slug>/ 에 사진을 넣어 주세요 (README.md 참고)')

for (const slug of slugs) {
  if (!fs.existsSync(path.join(mdRoot, `${slug}.md`))) {
    console.warn(`! ${slug}: web/src/content/works/${slug}.md 가 없어 건너뜀 (폴더 이름 확인)`)
    continue
  }
  const files = fs
    .readdirSync(path.join(inRoot, slug))
    .filter((f) => IMAGE.test(f))
    .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }))
  const skipped = fs.readdirSync(path.join(inRoot, slug)).filter((f) => !IMAGE.test(f) && !f.startsWith('.'))
  if (skipped.length) console.warn(`! ${slug}: 사진이 아니거나 못 읽는 형식이라 건너뜀 → ${skipped.join(', ')} (HEIC는 JPG로 바꿔 주세요)`)
  if (!files.length) continue

  const outDir = path.join(outRoot, slug)
  fs.mkdirSync(outDir, { recursive: true })
  console.log(`\n[${slug}]`)
  let n = 0
  const snippets = []
  for (const f of files) {
    const isBanner = /^banner\./i.test(f)
    const name = isBanner ? 'banner.webp' : `${String(++n).padStart(2, '0')}.webp`
    const out = path.join(outDir, name)
    // rotate(): 휴대폰 사진 방향(EXIF) 반영. withMetadata를 안 쓰므로 GPS 등 정보는 저장되지 않는다
    await sharp(path.join(inRoot, slug, f))
      .rotate()
      .resize({ width: isBanner ? BANNER_W : PHOTO_W, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out)
    const kb = Math.round(fs.statSync(out).size / 1024)
    console.log(`  ${f} → works/${slug}/${name} (${kb}KB)`)
    if (isBanner) {
      const v = `/works/${slug}/banner.webp`
      const ko = setBanner(path.join(mdRoot, `${slug}.md`), v)
      const en = setBanner(path.join(mdRoot, `${slug}-en.md`), v)
      console.log(`  팝업 맨 위 그림으로 지정: ${[ko && `${slug}.md`, en && `${slug}-en.md`].filter(Boolean).join(', ')}`)
    } else {
      snippets.push(`![${path.parse(f).name}](/works/${slug}/${name})`)
    }
  }
  if (snippets.length) {
    console.log(`  본문에 넣을 줄 (${slug}.md / ${slug}-en.md 의 원하는 위치에 붙여 넣기):`)
    snippets.forEach((s) => console.log(`    ${s}`))
  }
}
