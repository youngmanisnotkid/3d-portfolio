// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'ko' | 'en', WorksLang> = {
  ko: {
    title: 'Works',
    closeLabel: '닫기',
    openLabel: '프로젝트 보기',
    hint: '계속 내려보세요',
    awardsLabel: '수상',
    visitLabel: '사이트 방문',
    detailPlaceholder: '프로젝트 설명',
    phImageLabel: '이미지 / 영상',
    phButtonLabel: '링크 버튼',
    countLabel: (n) => `프로젝트 ${n}개`,
    sections: [
      {
        id: 'waytouos',
        no: '01',
        title: 'waytouos · 시대로',
        tagline: '캠퍼스·실내 길찾기 웹서비스',
        items: [
          {
            name: 'waytouos — 건물 안까지 이어지는 캠퍼스 길찾기',
            meta: '2026.11 – 현재 · 팀 총괄',
            tags: ['Next.js', 'Supabase', '네이버 지도 API', 'Gemini API', 'Claude Code'],
            link: 'https://waytouos.vercel.app',
            slug: 'waytouos',
          },
        ],
        footer: '실내 도면 26개 건물 · 비 오는 날·배리어프리 경로 · 시간표 이동 · 빈 강의실 · 4개 언어',
      },
      {
        id: 'data',
        no: '02',
        title: '데이터 · AI 에이전트',
        tagline: '롯데카드 × 서울시립대',
        items: [
          { name: '카드 거래데이터 기반 창업 상권 진단 에이전트', meta: '1,756만 행 · 개인', slug: 'card-agent' },
          { name: '품목명 기반 헬시플레저 식품 판별 Agent', meta: '853만 행 · 4인 팀', slug: 'healthy-pleasure' },
          { name: '메일·공지 분류 AI 에이전트', meta: '매일 운영 · 개인', slug: 'mail-agent' },
        ],
        footer: 'Python · DuckDB · pandas · TF-IDF · 로지스틱회귀',
      },
      {
        id: 'product',
        no: '03',
        title: '서비스 기획 · 배포',
        tagline: 'PRD부터 실서비스까지',
        items: [
          {
            name: '핸즈프리 AI 요리 파트너 예쉐프',
            meta: '나노디그리 최종 과제 · 1인',
            link: 'https://yeschef-kappa-three.vercel.app/onboarding',
            slug: 'yeschef',
          },
        ],
        footer: 'PRD · 화면기획서 12개 화면 · Gemini API · Vercel',
      },
      {
        id: 'retail',
        no: '04',
        title: '리테일 · 콘텐츠',
        tagline: '현장에서 배운 마케팅',
        items: [
          { name: '아이코스 가로수길 플래그십', meta: '신규 고객 리드 2기 연속 전국 1위', slug: 'iqos' },
          { name: '콘텐츠 크리에이터', meta: '@minojun_meme · @youngman.notkid', slug: 'creator' },
        ],
        awards: ['ROKA 70초 영화제 우수상 (팀)', 'SLW 2026 서울특별시장 활동인증'],
      },
    ],
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Project description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} project${n === 1 ? '' : 's'}`,
    sections: [
      {
        id: 'waytouos',
        no: '01',
        title: 'waytouos',
        tagline: 'Campus & indoor wayfinding',
        items: [
          {
            name: 'waytouos — campus directions that continue inside buildings',
            meta: 'Nov 2026 – now · team lead',
            tags: ['Next.js', 'Supabase', 'Naver Maps API', 'Gemini API', 'Claude Code'],
            link: 'https://waytouos.vercel.app',
            slug: 'waytouos-en',
          },
        ],
        footer: 'Floor plans for 26 buildings · rain & barrier-free routes · timetable moves · empty rooms · 4 languages',
      },
      {
        id: 'data',
        no: '02',
        title: 'Data & AI Agents',
        tagline: 'Lotte Card × University of Seoul',
        items: [
          { name: 'Commercial-area diagnosis agent on card data', meta: '17.56M rows · solo', slug: 'card-agent-en' },
          { name: 'Healthy-pleasure food classifier from item names', meta: '8.53M rows · team of 4', slug: 'healthy-pleasure-en' },
          { name: 'Mail & notice triage agent', meta: 'runs daily · solo', slug: 'mail-agent-en' },
        ],
        footer: 'Python · DuckDB · pandas · TF-IDF · logistic regression',
      },
      {
        id: 'product',
        no: '03',
        title: 'Product Planning',
        tagline: 'From PRD to a live service',
        items: [
          {
            name: 'YesChef — a hands-free AI cooking partner',
            meta: 'Nanodegree capstone · solo',
            link: 'https://yeschef-kappa-three.vercel.app/onboarding',
            slug: 'yeschef-en',
          },
        ],
        footer: 'PRD · 12-screen spec · Gemini API · Vercel',
      },
      {
        id: 'retail',
        no: '04',
        title: 'Retail & Content',
        tagline: 'Marketing learned on the floor',
        items: [
          { name: 'IQOS Garosu-gil Flagship', meta: '#1 nationwide in new leads, twice', slug: 'iqos-en' },
          { name: 'Content creator', meta: '@minojun_meme · @youngman.notkid', slug: 'creator-en' },
        ],
        awards: ['ROKA 70-sec Film Festival, Excellence Award (team)', 'SLW 2026 certificate, Mayor of Seoul'],
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {
  waytouos: `${import.meta.env.BASE_URL}works/covers/waytouos.png`,
  data: `${import.meta.env.BASE_URL}works/covers/data.png`,
  product: `${import.meta.env.BASE_URL}works/covers/product.png`,
  retail: `${import.meta.env.BASE_URL}works/covers/retail.png`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
