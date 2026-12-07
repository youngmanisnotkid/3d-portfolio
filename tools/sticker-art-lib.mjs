// 스티커 그림 공통 처리 (swap-sticker-art.mjs, make-work-covers.mjs가 같이 씀)
import sharp from 'sharp'
import path from 'path'

// 새 그림 읽기: 배경이 자홍색(#FF00FF)이면 투명으로 지우고, 스티커 둘레 빈 여백은 잘라 낸다.
// (GPT 이미지는 진짜 투명 배경 대신 단색 배경으로 받는 편이 깔끔하다)
export async function loadArt(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: W, height: H } = info
  const px = (x, y) => (y * W + x) * 4
  const isMagenta = (i) => data[i] > 190 && data[i + 2] > 190 && data[i + 1] < 90
  const corners = [px(0, 0), px(W - 1, 0), px(0, H - 1), px(W - 1, H - 1)]
  const keyed = corners.filter(isMagenta).length >= 3
  if (keyed) {
    // 배경색 = 네 모서리 평균(GPT 배경은 완전한 단색이 아니라 조금씩 다르다)
    const bg = [0, 1, 2].map((c) => corners.reduce((s, i) => s + data[i + c], 0) / corners.length)
    const dist = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2])
    const NEAR = 40 // 이보다 배경에 가까우면 완전 투명
    const FAR = 90 // 이보다 멀면 불투명(그 사이는 반투명 가장자리)
    // 그림 가장자리와 이어진 배경만 지운다: 스티커 안의 분홍(예: SLW의 W)은 건드리지 않는다
    const bgMask = new Uint8Array(W * H)
    const stack = []
    const seed = (x, y) => {
      const k = y * W + x
      if (!bgMask[k] && dist(k * 4) < FAR) { bgMask[k] = 1; stack.push(k) }
    }
    for (let x = 0; x < W; x++) { seed(x, 0); seed(x, H - 1) }
    for (let y = 0; y < H; y++) { seed(0, y); seed(W - 1, y) }
    while (stack.length) {
      const k = stack.pop()
      const x = k % W, y = (k - x) / W
      if (x > 0) seed(x - 1, y)
      if (x < W - 1) seed(x + 1, y)
      if (y > 0) seed(x, y - 1)
      if (y < H - 1) seed(x, y + 1)
    }
    // 배경 바로 옆 2px(흰 테두리와 자홍이 섞인 띠)도 번짐 제거 대상으로 넓힌다
    let ring = bgMask
    for (let pass = 0; pass < 2; pass++) {
      const next = ring.slice()
      for (let k = 0; k < W * H; k++) {
        if (ring[k]) continue
        const x = k % W
        if ((x > 0 && ring[k - 1]) || (x < W - 1 && ring[k + 1]) || (k >= W && ring[k - W]) || (k < W * (H - 1) && ring[k + W])) next[k] = 1
      }
      ring = next
    }
    for (let k = 0; k < W * H; k++) {
      if (!ring[k]) continue
      const i = k * 4
      // 가장자리 자홍빛 번짐 제거: 빨강·파랑이 초록보다 높은 만큼 빼서 흰 테두리가 분홍으로 안 보이게
      const spill = Math.max(0, Math.min(data[i], data[i + 2]) - data[i + 1])
      if (bgMask[k]) data[i + 3] = Math.round(data[i + 3] * Math.min(1, Math.max(0, (dist(i) - NEAR) / (FAR - NEAR))))
      data[i] -= spill
      data[i + 2] -= spill
    }
  }
  // 불투명한 부분의 테두리 상자로 자르기(+2% 여백)
  let x0 = W, y0 = H, x1 = -1, y1 = -1
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (data[px(x, y) + 3] > 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
  }
  if (x1 < 0) throw new Error(`${path.basename(file)}: 스티커를 찾지 못했습니다(전부 투명)`)
  const m = Math.round(Math.max(x1 - x0, y1 - y0) * 0.02)
  x0 = Math.max(0, x0 - m); y0 = Math.max(0, y0 - m); x1 = Math.min(W - 1, x1 + m); y1 = Math.min(H - 1, y1 + m)
  const img = sharp(data, { raw: { width: W, height: H, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
  return { img, keyed }
}
