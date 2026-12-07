import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// 새로고침해도 항상 첫 화면(소개)부터 시작: 브라우저가 이전 스크롤 위치를 되살리면
// 중간 이력 화면으로 바로 떨어져 소개 글이 안 보이고 3D 카메라도 어긋난다.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.scrollTo(0, 0)

createRoot(document.getElementById('root')!).render(<App />)
