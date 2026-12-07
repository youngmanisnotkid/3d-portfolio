// 모바일 브라우저는 스크롤할 때 주소창이 접히고 펴지면서 window.innerHeight가 계속 바뀐다.
// 그 값을 그대로 쓰면 스크롤 → 카메라 계산이 흔들려 3D 화면이 커졌다 작아졌다 한다.
// 그래서 "화면 높이"는 가로폭이 바뀔 때(회전·창 크기 변경)만 새로 읽는다.
let width = typeof window !== 'undefined' ? window.innerWidth : 0
let height = typeof window !== 'undefined' ? window.innerHeight : 800

if (typeof window !== 'undefined') {
  window.addEventListener('resize', () => {
    if (window.innerWidth !== width) {
      width = window.innerWidth
      height = window.innerHeight
    }
  })
}

export function stableViewportHeight(): number {
  return height
}
