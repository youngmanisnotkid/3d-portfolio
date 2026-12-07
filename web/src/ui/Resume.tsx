import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const CREATOR_LINKS = [
  { id: 'instagram', label: '@minojun_meme', href: 'https://www.instagram.com/minojun_meme/' },
  { id: 'instagram', label: '@youngman.notkid', href: 'https://www.instagram.com/youngman.notkid/' },
]
const WAYTOUOS_LINKS = [
  { id: 'web', label: 'waytouos.vercel.app', href: 'https://waytouos.vercel.app' },
  { id: 'github', label: 'GitHub · youngmanisnotkid', href: 'https://github.com/youngmanisnotkid' },
]

// 이력 데이터(한/영). 항목 순서 = glb 안 카메라 정거장(focus-1…5) 순서.
interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
export type Lang = 'ko' | 'en'

const RESUME: Record<Lang, { title: string; entries: ResumeEntry[] }> = {
  ko: {
    title: 'Résumé',
    entries: [
      {
        period: '2023.11 – 2025.10',
        place: '필립모리스 아이코스 가로수길 플래그십',
        role: '코치 → 매장 리더',
        points: [
          'POS 데이터로 직원별 목표 관리 · 신규 고객 리드 2기 연속 전국 1위',
          '입사 7개월 만에 매장 리더 승진',
          '외국인 고객 비중 40% 매장 운영 · 규제 산업 리테일 마케팅',
        ],
      },
      {
        period: '재학 중',
        place: '서울시립대학교 경영학부',
        role: '3학년 · 학점 3.92 / 4.5',
        points: [
          'TOEIC 975 · 영어 업무 통역 가능',
          '인공지능 에이전트 기초 나노디그리 수료 (90시간)',
          'Google Gemini Academy 수료 · SMAT 서비스경영 1급',
        ],
      },
      {
        period: '2026.08 – 2026.10',
        place: '스마트라이프위크 2026 대학생 서포터즈',
        role: '서울특별시장 활동인증서',
        points: ['감비아 부시장 전담 리에종', '기업 미팅을 3건에서 8건으로 늘려 영어 통역'],
        groups: [
          {
            heading: '콘텐츠 크리에이터',
            sub: '바이럴 밈 채널 · 패션 브랜드 협업 30건+',
            links: CREATOR_LINKS,
          },
        ],
      },
      {
        period: '2026.11',
        place: '거래데이터와 AI 에이전트',
        role: '롯데카드 × 서울시립대 · 30명 선발',
        points: [
          '카드 거래데이터 1,756만 행 정제 · 품질 점검',
          '품목 데이터 853만 행 → 정답 표본 1,000건 층화 추출',
          '수도권 창업 상권 진단 AI 에이전트 (개인 프로젝트)',
        ],
      },
      {
        period: '2026.11 – 현재',
        place: 'waytouos · 시대로',
        role: '캠퍼스·실내 길찾기 웹서비스 · 4인 팀 총괄, 개발 주도',
        points: [
          '실내 지도 자동 검사 오류 49 → 0',
          'Claude Code로 이끈 커밋 144개',
          '실내 도면 26개 건물 · 한국어 / English / 日本語 / 中文',
        ],
        groups: [{ links: WAYTOUOS_LINKS }],
      },
    ],
  },
  en: {
    title: 'Résumé',
    entries: [
      {
        period: 'Nov 2023 – Oct 2025',
        place: 'IQOS Garosu-gil Flagship · Philip Morris',
        role: 'Coach → Store Leader',
        points: [
          'Managed staff targets with POS data · #1 nationwide in new-customer leads, two terms in a row',
          'Promoted to store leader 7 months after joining',
          'Ran a store where 40% of customers were international · regulated-industry retail marketing',
        ],
      },
      {
        period: 'Current',
        place: 'University of Seoul · Business Administration',
        role: 'Third year · GPA 3.92 / 4.5',
        points: [
          'TOEIC 975 · business interpreting in English',
          'AI Agent Fundamentals nanodegree (90 hours)',
          'Google Gemini Academy · SMAT Service Management Level 1',
        ],
      },
      {
        period: 'Aug – Oct 2026',
        place: 'Smart Life Week 2026 · Student Ambassador',
        role: 'Certificate from the Mayor of Seoul',
        points: [
          'Dedicated liaison for the Deputy Mayor of The Gambia',
          'Grew business meetings from 3 to 8 and interpreted them in English',
        ],
        groups: [
          {
            heading: 'Content creator',
            sub: 'Viral meme channel · 30+ fashion brand partnerships',
            links: CREATOR_LINKS,
          },
        ],
      },
      {
        period: 'Nov 2026',
        place: 'Transaction Data & AI Agents',
        role: 'Lotte Card × University of Seoul · 1 of 30 selected',
        points: [
          'Cleaned and quality-checked 17.56M card transaction rows',
          'Sampled 1,000 labelled cases from 8.53M product rows',
          'Built a commercial-area diagnosis agent for new founders (solo)',
        ],
      },
      {
        period: 'Nov 2026 – Now',
        place: 'waytouos · 시대로',
        role: 'Campus & indoor wayfinding web service · team lead, led development',
        points: [
          'Indoor-map validation errors: 49 → 0',
          '144 commits led with Claude Code',
          'Indoor floor plans for 26 buildings · KO / EN / JA / ZH',
        ],
        groups: [{ links: WAYTOUOS_LINKS }],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
    <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
      {group.heading}
    </a>
  ) : group.heading ? (
    <span>{group.heading}</span>
  ) : null

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.href}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
                <span className="tl-logo-label">{l.label}</span>
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: Lang }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
