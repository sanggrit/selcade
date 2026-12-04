/**
 * Selcade Co., Ltd. — 셀케이드 주식회사
 * React + Tailwind CSS single-page site
 *
 * Section order (이메일 제안을 보고 들어온 기업 대표 기준):
 *   Header → Hero(#amazon-12-week) → Proof → Program →
 *   Pricing(#refund 포함) → Lectures → Company → Contact → Footer
 *
 * Color tokens (tailwind.config.js):
 *   ink #101214 · paper #F6F5F1 · line #D8D5CC · mute #565B62
 *   brand #F59E0B (기존 브랜드 앰버) · deep #8A4A06
 */

import { useState, useEffect, useRef, useCallback, Component } from 'react'

/* ─────────────────────────────────────────────────────────────
   STATIC DATA
   ───────────────────────────────────────────────────────────── */

const DIAGNOSIS = '12주 프로그램 무료 진단'
const CTA_LABEL = '무료 온라인 진단 신청'
const CTA_HINT  = '제품소개서나 판매 링크를 공유해 주세요.'

const NAV_LINKS = [
  { label: '대표와 성과',   href: '#proof' },
  { label: '12주 프로그램', href: '#program' },
  { label: '비용·환불',     href: '#pricing' },
  { label: '강의 이력',     href: '#lectures' },
  { label: '자주 묻는 질문', href: '#faq' },
]

const HERO_SCOPE = [
  '아마존 시장조사 · 입점 교육',
  '고객사 명의 계정 개설 · 브랜드 등록 지원',
  '첫 5개 상품 리스팅 · 영문 상세페이지 · A+ 콘텐츠',
  '초기 광고 세팅 · 브랜드 스토어',
  '주 1회 교육 · 12주 차 운영 인수인계',
]

const PROOF_FACTS = [
  { value: '1위',        label: '아마존 북미 카테고리 베스트셀러 기록', note: '2026년 12월 기준 현재 4위' },
  { value: '100만 달러', label: '협업 제조사, 수출의 탑 달성' },
  { value: '4개국',      label: '미국 · 일본 · 영국 · UAE 아마존에서 판매 중' },
  { value: '6년째',      label: '인천 남동공단 제조사와 지금도 협업 중' },
]

const PHASES = [
  {
    weeks: '1~4주',
    title: '조사와 입점 준비',
    items: [
      '아마존 시장 · 경쟁사 조사',
      '입점 교육',
      '최초 5종 선정',
      '고객사 명의 계정 개설 지원',
      '아마존 브랜드 등록 지원',
    ],
    result: '판매할 5종이 정해지고, 계정 개설과 브랜드 등록 신청이 진행됩니다.',
  },
  {
    weeks: '5~8주',
    title: '판매 준비',
    items: [
      '최초 5종 리스팅',
      '아마존용 영문 상세페이지 제작',
      'A+ 콘텐츠 제작',
      '초기 광고 세팅',
      '브랜드 스토어 개설 · 디자인',
    ],
    result: '5종의 상품 페이지와 A+ 콘텐츠, 광고, 브랜드 스토어가 판매 준비를 마칩니다.',
  },
  {
    weeks: '9~12주',
    title: '직접 운영 실습과 인수인계',
    items: [
      '담당자가 직접 상품 수정',
      '광고 예산 조정',
      '재고 · 주문 · 성과 확인 실습',
      '마지막 주에 운영 인수인계',
    ],
    result: '대표자나 사내 담당자가 직접 운영할 수 있게 됩니다.',
  },
]

const FAQS = [
  {
    q: '아마존 판매 경험이 전혀 없어도 되나요?',
    a: '네. 아마존을 처음 시작하는 국내 기업을 위한 프로그램입니다. 시장조사와 입점 교육부터 시작하고, 계정 개설과 브랜드 등록도 함께 진행합니다.',
  },
  {
    q: '월 150만 원 외에 따로 드는 비용이 있나요?',
    a: '광고 집행비와 물류비 같은 외부 실비는 별도이며, 사전에 승인하신 금액만 집행합니다. 신규 촬영, 상표 출원, 월 운영대행은 기본 범위가 아니며 필요하면 별도로 의뢰하실 수 있습니다.',
  },
  {
    q: '진행하다가 맞지 않으면 어떻게 하나요?',
    a: '첫 달을 마치고 진행 방식이 맞지 않으면, 둘째 달 시작 전에 말씀해 주세요. 첫 달에 결제하신 서비스비는 전액 환불해 드리고, 남은 두 달 비용은 청구하지 않습니다. (사전에 승인하신 광고비·물류비 등 외부 실비는 환불 대상에서 제외됩니다.)',
  },
  {
    q: '사내에 해외마케팅 담당자가 없어도 되나요?',
    a: '됩니다. 대표님이나 사내 담당자 한 분이 주 1회 교육에 참여하시면 됩니다. 9~12주에는 그분이 직접 상품 수정, 광고 예산 조정, 재고·주문·성과 확인을 실습합니다.',
  },
  {
    q: '12주가 끝나면 어떻게 되나요?',
    a: '마지막 주에 운영을 인수인계하고, 이후에는 사내에서 직접 운영합니다. 계속 맡기고 싶으시면 월 운영대행을 별도로 의뢰하실 수 있습니다.',
  },
  {
    q: '계정 승인이나 매출을 보장하나요?',
    a: '보장해 드리지 않습니다. 계정·브랜드 승인과 스토어 공개는 아마존 심사 일정에 따릅니다.',
  },
  {
    q: '신청하면 모두 진행할 수 있나요?',
    a: '아닙니다. 상담에서 3개월 안에 세팅이 가능한지, 아마존 진출에 결격 사유가 없는지를 먼저 확인합니다. 두 가지가 확인된 기업과 협업을 진행하며, 어려운 경우에는 그 이유와 먼저 준비할 항목을 말씀드립니다.',
  },
  {
    q: '무료 온라인 진단을 받으면 꼭 계약해야 하나요?',
    a: '아닙니다. 진단만 받으셔도 됩니다. 제품소개서나 판매 링크를 보내 주시면 제품과 입점 준비 상태를 확인하고, 우선 준비할 항목을 안내해 드립니다.',
  },
]

const AFTER_APPLY = [
  { title: '신청',        desc: '제품소개서나 판매 링크를 남깁니다. 1분이면 됩니다.' },
  { title: '연락',        desc: '1~2 영업일 이내에 대표가 직접 연락드립니다.' },
  { title: '온라인 진단', desc: '3개월 안에 세팅이 가능한지, 진출 결격 사유가 없는지 확인하고 우선 준비할 항목을 안내합니다.' },
  { title: '결정',        desc: '두 가지가 확인되면 협업을 제안드립니다. 진행 여부는 그 뒤에 정하시면 되고, 진단만 받으셔도 됩니다.' },
]

const CRITERIA = [
  '3개월 안에 아마존 세팅이 가능한가',
  '아마존 진출에 결격 사유가 없는가',
]

const NOT_INCLUDED = ['신규 촬영', '상표 출원', '광고 집행비', '물류비', '월 운영대행']

const LECTURES = [
  {
    when: '2026.04.15',
    org: 'aT 농수산식품유통교육원',
    course: '「K-푸드 미주시장 진출 고도화」',
    desc: '미국 아마존 입점 실무와 성공·실패 사례.',
  },
  {
    when: '2025.06.17',
    org: 'aT 농수산식품유통교육원',
    course: '「농식품 수출 실무 심화」',
    desc: '온라인 마케팅 실무.',
  },
  {
    when: '2024',
    org: 'aT 농수산식품유통교육원',
    desc: '농식품 기업 대상 아마존 교육 출강.',
  },
  {
    when: '2019~2021',
    org: '한국무역협회 GTEP',
    desc: '동국대 · 신라대 · 충북대 · 숭실대 · 한국산업기술대(당시 명칭) · 경희대 6개 대학 전자상거래 강의, 일부 대학 멘토링.',
  },
  {
    when: '2019 · 2021',
    org: '한국무역협회 · 산학협동재단',
    desc: '글로벌 이커머스 스쿨 아마존 강의(2019년 멘토링 포함), 한국무역협회 부산 글로벌 셀링 교육 아마존 강의.',
  },
  {
    when: '2021',
    org: '한국무역협회 무역아카데미',
    desc: '글로벌셀러 양성 프로그램 강의 · 멘토링.',
  },
  {
    when: '2019',
    org: '아마존 서비시스 코리아',
    desc: '본사에서 신규 업체 대상 아마존 시장조사 및 마케팅 강의.',
  },
  {
    when: '2019',
    org: '경북 청년무역사관학교',
    desc: '아마존 강의.',
  },
]

// 컨설팅한 기업 — 로고 파일이 있는 곳은 로고로, 없는 곳은 회사명으로 표시
const CLIENTS = [
  { name: '이지듀',     logo: 'easydew.png',  w: 152, h: 43, cls: 'h-[22px]' },
  { name: '알레르망',   logo: 'allerman.svg', w: 631, h: 72, cls: 'h-[10px]' },
  { name: '웰크론',     logo: 'welcron.svg',  w: 130, h: 36, cls: 'h-[24px]' },
  { name: '한남하이텍' },
  { name: '동현정공' },
]

const SERVICES_LIST = [
  { title: '아마존 운영대행',     desc: '제품 등록, 광고 운영, 리뷰 · 재고 관리까지 판매 운영을 대행합니다.' },
  { title: '글로벌 콘텐츠 기획',  desc: '해외 고객의 구매 언어로 상세페이지와 브랜드 콘텐츠를 기획 · 제작합니다.' },
  { title: '시장 진입 전략',      desc: '카테고리 경쟁과 수요 데이터를 바탕으로 진출 방향과 우선순위를 제시합니다.' },
  { title: '브랜드 · 채널 운영',  desc: '브랜드 가이드라인에 맞춰 채널 전략과 운영 체계를 함께 세웁니다.' },
  { title: '물류 · 오퍼레이션',   desc: 'FBA 셋업, 재고 관리, 출고 일정 등 판매 이후 운영을 정비합니다.' },
  { title: '기업 · 기관 교육',    desc: '대학 · 무역기관 · 기업 맞춤형 강의와 실무 워크숍을 진행합니다.' },
  { title: '지자체 · 기관 협업',  desc: '지자체 · 지원기관과 함께 지역 기업 대상 아마존 입점 · 교육 프로그램을 진행합니다.' },
]

const INQUIRY_OPTIONS = [
  { value: '',         label: '선택해 주세요' },
  { value: DIAGNOSIS,  label: DIAGNOSIS },
  { value: '운영대행', label: '운영대행' },
  { value: '교육',     label: '교육' },
  { value: '지자체·기관 협업', label: '지자체·기관 협업' },
  { value: '컨설팅',   label: '컨설팅' },
  { value: '기타',     label: '기타' },
]

const FORMSPREE_URL = 'https://formspree.io/f/mnjglage'

const EMPTY_FORM = {
  org: '', name: '', phone: '', email: '',
  inquiryType: '', product: '', country: '', message: '',
}

const FIELD_ORDER = ['org', 'name', 'phone', 'email', 'inquiryType', 'product', 'country', 'message']

const WRAP = 'max-w-6xl mx-auto px-5 sm:px-8 lg:px-10'

/* ─────────────────────────────────────────────────────────────
   ERROR BOUNDARY
   ───────────────────────────────────────────────────────────── */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', padding: '2rem', textAlign: 'center', background: '#101214' }}>
          <div>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#A7ADB8', marginBottom: '1rem' }}>SELCADE</p>
            <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#F5F5F4', marginBottom: '0.5rem' }}>페이지를 불러오는 중 오류가 발생했습니다.</p>
            <p style={{ fontSize: '0.8rem', color: '#A7ADB8', marginBottom: '1.5rem' }}>잠시 후 다시 시도해 주세요.</p>
            <button
              onClick={() => window.location.reload()}
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.85rem', fontWeight: 600, background: '#F59E0B', color: '#101214', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
            >
              새로고침
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

/* ─────────────────────────────────────────────────────────────
   SHARED PIECES
   ───────────────────────────────────────────────────────────── */

// 첫 화면과 가격 구역에서 같은 문구로 쓰는 진단 CTA
function DiagnosisCTA({ onPick, className = '' }) {
  return (
    <a
      href="#contact"
      data-cta
      onClick={() => onPick(DIAGNOSIS)}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-[16px] font-semibold text-ink transition-colors duration-200 hover:bg-[#E08E06] ${className}`}
    >
      {CTA_LABEL}
      <span aria-hidden="true">→</span>
    </a>
  )
}

function Eyebrow({ children, dark = false }) {
  return (
    <p className={`text-[13px] font-semibold tracking-[0.02em] ${dark ? 'text-[#A7ADB8]' : 'text-deep'}`}>
      {children}
    </p>
  )
}

// 목록용 체크 아이콘 (16px, 선 1.5, 보조 글자색)
function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mt-1 h-4 w-4 flex-shrink-0 text-mute"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

/* ─────────────────────────────────────────────────────────────
   STICKY CTA — 좁은 화면에서 진단 버튼이 화면에 없을 때만 하단에 고정
   ───────────────────────────────────────────────────────────── */
function StickyCTA({ onPick }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const targets = [...document.querySelectorAll('[data-cta], #contact')]
    const visible = new Set()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setShow(visible.size === 0)
    })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  if (!show) return null
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-[#2E3238] bg-ink px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
        <p className="text-[13px] font-medium leading-tight text-[#F5F5F4]">
          <span className="block text-[13px] text-[#C9CDD4]">첫 2곳 한정가</span>
          월 150만 원 <span className="ml-1 text-[#A7ADB8] line-through">300만 원</span>
        </p>
        <a
          href="#contact"
          onClick={() => onPick(DIAGNOSIS)}
          className="flex-shrink-0 rounded-lg bg-brand px-4 py-3 text-[15px] font-semibold text-ink"
        >
          {CTA_LABEL}
        </a>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   HEADER
   ───────────────────────────────────────────────────────────── */
function Header({ onPick }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className={`${WRAP} flex h-16 items-center justify-between gap-6 lg:h-[72px]`}>
        <a
          href="#amazon-12-week"
          className="flex select-none flex-col gap-1"
          aria-label="셀케이드 주식회사 홈으로"
        >
          <span className="text-[16px] font-semibold uppercase leading-none tracking-[0.16em] text-ink">SELCADE</span>
          <span className="text-[11px] font-medium tracking-[0.04em] text-mute">셀케이드 주식회사</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="주요 메뉴">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-[14px] font-medium text-mute transition-colors duration-200 hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={() => onPick(DIAGNOSIS)}
          className="hidden rounded-lg bg-ink px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[#2A2E33] lg:block"
        >
          무료 진단 신청
        </a>
      </div>
    </header>
  )
}

/* ─────────────────────────────────────────────────────────────
   HERO — #amazon-12-week (이메일 링크 도착 지점)
   DOM 순서: 제목 → 가격·범위·환불 요약 → 진단 버튼 (모바일 읽기 순서)
   데스크톱: 왼쪽 제안·CTA / 오른쪽 요약 패널
   ───────────────────────────────────────────────────────────── */
function Hero({ onPick }) {
  return (
    <section id="amazon-12-week" aria-labelledby="hero-title" className="border-b border-line">
      <div className={`${WRAP} grid gap-x-16 gap-y-5 pb-12 pt-6 sm:gap-y-7 sm:pt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-y-10 lg:pb-24 lg:pt-20`}>

        {/* 제안 */}
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="text-[14px] font-semibold text-deep">
            국내 기업 신규 2곳 모집
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-[30px] font-semibold leading-[1.22] tracking-[-0.02em] text-ink sm:text-[44px] lg:mt-6 lg:text-[52px] xl:text-[56px]"
          >
            국내 기업의 첫 아마존, <br className="hidden sm:block" />
            <span className="hl">12주</span> 동안 함께 시작합니다
          </h1>

          <p className="mt-4 hidden max-w-xl text-[18px] leading-[1.7] text-mute sm:block lg:mt-6">
            입점과 첫 5개 상품의 판매 준비부터 주 1회 교육까지. 12주 뒤에는 사내에서 직접 운영할 수 있도록 인수인계합니다.
          </p>
        </div>

        {/* 가격 · 기간 · 포함 범위 요약 */}
        <aside
          aria-label="제안 요약"
          className="on-dark rounded-xl bg-ink p-5 text-[#F5F5F4] sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
        >
          <p className="hidden text-[13px] font-medium text-[#A7ADB8] sm:block">아마존 입점·운영 12주 올인원</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:mt-4">
            <span className="rounded bg-brand px-2 py-1 text-[13px] font-semibold text-ink">첫 2곳 한정 · 정규가의 절반</span>
            <span className="text-[15px] font-medium text-[#A7ADB8] line-through">정규 월 300만 원</span>
          </p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[32px] font-semibold tabular-nums leading-none tracking-[-0.02em] sm:text-[40px]">월 150만 원</span>
            <span className="text-[14px] font-medium text-[#C9CDD4] sm:text-[15px]">· 3개월 총 450만 원(VAT 별도)</span>
          </p>

          <dl className="mt-4 sm:mt-6 divide-y divide-[#2E3238] border-y border-[#2E3238] text-[14px] sm:text-[15px]">
            <div className="hidden grid-cols-[3.5rem_1fr] gap-3 py-3 sm:grid">
              <dt className="font-medium text-[#A7ADB8]">대상</dt>
              <dd>상담으로 3개월 내 세팅 가능 여부와 진출 결격 사유를 확인한 국내 기업</dd>
            </div>
            <div className="grid grid-cols-[2.25rem_1fr] gap-3 py-2 sm:grid-cols-[3.5rem_1fr] sm:py-3">
              <dt className="font-medium text-[#A7ADB8]">기간</dt>
              <dd>12주 · 주 1회 온라인 또는 오프라인 교육</dd>
            </div>
            <div className="grid grid-cols-[2.25rem_1fr] gap-3 py-2 sm:grid-cols-[3.5rem_1fr] sm:py-3">
              <dt className="font-medium text-[#A7ADB8]">포함</dt>
              <dd>
                <ul className="space-y-0.5 sm:space-y-2">
                  {HERO_SCOPE.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </dd>
            </div>
            <div className="grid grid-cols-[2.25rem_1fr] gap-3 py-2 sm:grid-cols-[3.5rem_1fr] sm:py-3">
              <dt className="font-medium text-[#A7ADB8]">환불</dt>
              <dd>
                <p className="font-medium">첫 달 진행 후 중단 시 첫 달 서비스비 전액 환불</p>
                <a href="#refund" className="mt-2 inline-block font-medium underline decoration-[#A7ADB8] underline-offset-4 hover:decoration-[#F5F5F4]">
                  환불 조건 보기
                </a>
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-[13px] font-medium leading-relaxed text-[#F5F5F4] sm:mt-4 sm:text-[14px]">
            이 가격은 2곳까지 · 이후에는 월 300만 원
          </p>
        </aside>

        {/* CTA */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <DiagnosisCTA onPick={onPick} />
            <p className="text-[14px] text-mute">{CTA_HINT}</p>
          </div>
          <a
            href="#program"
            className="mt-3 inline-block py-2 text-[15px] font-medium text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            12주 프로그램 보기 <span aria-hidden="true">↓</span>
          </a>
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   STATS BAND — 첫 화면 바로 아래에서 성과를 숫자로 먼저 보여 준다
   ───────────────────────────────────────────────────────────── */
function StatsBand() {
  return (
    <section aria-label="셀케이드 협업 성과" className="on-dark bg-ink text-[#F5F5F4]">
      <dl className={`${WRAP} grid grid-cols-2 lg:grid-cols-4`}>
        {PROOF_FACTS.map(({ value, label, note }, i) => (
          <div
            key={value}
            className={`flex flex-col-reverse justify-end border-[#2E3238] py-7 sm:py-10 ${i % 2 ? 'pl-5 sm:pl-8' : 'pr-5 sm:pr-8'} ${i % 2 ? 'border-l' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0`}
          >
            <dt className="mt-2 text-[13px] leading-[1.55] text-[#C9CDD4] sm:text-[15px]">
              {label}
              {note && <span className="mt-1 block text-[13px] text-[#A7ADB8]">{note}</span>}
            </dt>
            <dd className={`text-[28px] font-semibold tabular-nums leading-none tracking-[-0.02em] sm:text-[40px] ${i === 0 ? 'text-brand' : ''}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   PROOF — 대표와 성과
   ───────────────────────────────────────────────────────────── */
function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="border-b border-line bg-white">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-28`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Eyebrow>대표와 성과</Eyebrow>
            <h2 id="proof-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
              B2B 거래만 하던 인천 남동공단의 제조사, 자사 브랜드로 <span className="hl">아마존 북미 1위</span>까지
            </h2>
            <div className="mt-6 space-y-4 text-[16px] leading-[1.8] text-mute">
              <p>
                인천 남동공단에서 보일러 부품을 만드는 플라스틱 사출 제조사입니다.
                B2B 거래만 해 왔지만, 자기 브랜드를 만들고 싶다는 생각은 오래 품고 있었습니다.
              </p>
              <p>
                셀케이드와 첫 제품 기획부터 함께 시작했고, 6년째 아마존 사업을 같이 운영하고 있습니다.
                그 사이 이 제조사는 100만 달러 수출의 탑을 달성했고, 첫 자체 브랜드 생활용품은 아마존 북미
                해당 카테고리에서 베스트셀러 1위에 올랐습니다. 2026년 12월 기준 현재 순위는 4위입니다.
              </p>
              <p>
                지금 이 제조사의 제품은 아마존을 통해 미국, 일본, 영국, UAE에서 판매되고 있습니다.
                협업은 지금도 이어가고 있습니다.
              </p>
            </div>
            <div className="mt-8 border-t border-ink pt-5">
              <p className="text-[13px] font-medium text-mute">셀케이드 주식회사 대표</p>
              <p className="mt-1 text-[20px] font-semibold text-ink">김상걸</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-mute">
                시장조사부터 입점, 상품 등록, 초기 광고 세팅, 인수인계까지 대표가 직접 운영하고 챙깁니다.
              </p>
            </div>
          </div>

          <figure className="lg:pt-10">
            <img
              src={`${import.meta.env.BASE_URL}proof/bestseller-rank-1.jpg`}
              alt="아마존 북미 카테고리 베스트셀러 목록에서 1위에 오른 협업 제조사 제품 화면."
              width="1200"
              height="728"
              loading="lazy"
              className="w-full rounded-xl border border-line"
            />
            <figcaption className="mt-3 text-[13px] leading-relaxed text-mute">
              1위 기록 당시 아마존 북미 베스트셀러 화면입니다. 2026년 12월 기준 현재 4위.
            </figcaption>
          </figure>
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   PROGRAM — 12주 동안 하는 일
   ───────────────────────────────────────────────────────────── */
function Program({ onPick }) {
  return (
    <section id="program" aria-labelledby="program-title" className="border-b border-line">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-28`}>
        <div className="max-w-3xl">
          <Eyebrow>12주 프로그램</Eyebrow>
          <h2 id="program-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
            12주 동안 하는 일
          </h2>
          <p className="mt-5 text-[16px] leading-[1.8] text-mute">
            주 1회 온라인 또는 오프라인 교육을 통해, 입점 준비부터 운영까지 담당자가 직접 익히도록 진행합니다.
          </p>
        </div>

        {/* 시작 전: 무료 진단 */}
        <div className="mt-10 grid gap-x-10 gap-y-6 rounded-xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(16,18,20,0.05)] sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div>
            <p className="text-[13px] font-semibold text-deep">시작 전 · 무료</p>
            <h3 className="mt-2 text-[24px] font-semibold leading-snug tracking-[-0.02em]">무료 온라인 진단</h3>
            <p className="mt-3 text-[15px] leading-[1.75] text-mute">
              제품과 입점 준비 상태를 확인하고, 우선 준비할 항목을 안내해 드립니다. 상세 시장조사는 유료 프로그램에 포함됩니다.
            </p>
          </div>
          <div>
            <p className="text-[13px] font-medium text-mute">상담에서 확인하는 두 가지</p>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {CRITERIA.map((c, n) => (
                <li key={c} className="rounded-lg bg-ink p-5 text-[#F5F5F4]">
                  <span className="text-[13px] font-medium tabular-nums text-brand">0{n + 1}</span>
                  <p className="mt-2 text-[18px] font-semibold leading-[1.45]">{c}</p>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[14px] leading-[1.7] text-mute">두 가지가 확인된 기업과 협업을 진행합니다.</p>
          </div>
        </div>

        {/* 12주 전 기간에 걸친 주 1회 교육 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-xl bg-ink px-6 py-4 text-[#F5F5F4] sm:px-7">
          <p className="text-[16px] font-semibold">
            주 1회 교육 · 온라인 또는 오프라인
          </p>
          <p className="text-[14px] font-medium text-[#C9CDD4]">1주 차부터 12주 차까지 전 기간</p>
        </div>

        <ol className="mt-4 grid gap-4 lg:grid-cols-3">
          {PHASES.map(({ weeks, title, items, result }, i) => (
            <li key={weeks} className="flex flex-col rounded-xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(16,18,20,0.05)] sm:p-7">
              {/* 진행 단계 표시 */}
              <div className="flex gap-1" aria-hidden="true">
                {PHASES.map((_, n) => (
                  <span key={n} className={`h-1 flex-1 rounded-full ${n <= i ? 'bg-ink' : 'bg-[#E7E4DC]'}`} />
                ))}
              </div>
              <p className="mt-5 text-[13px] font-semibold text-mute">{i + 1}단계</p>
              <p className="mt-2 text-[36px] font-semibold tabular-nums leading-none tracking-[-0.02em] text-ink sm:text-[40px]">{weeks}</p>
              <h3 className="mt-3 text-[18px] font-semibold">{title}</h3>

              <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-5 text-[15px] leading-[1.6] text-ink">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-lg bg-paper p-4">
                <p className="text-[13px] font-medium text-mute">이 단계가 끝나면</p>
                <p className="mt-2 text-[15px] font-medium leading-[1.6]">{result}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 rounded-xl border border-dashed border-line px-6 py-4 text-[14px] leading-relaxed text-mute sm:px-7">
          계정·브랜드 승인과 스토어 공개는 아마존 심사 일정에 따릅니다. 승인 여부와 매출은 보장해 드리지 않습니다.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <DiagnosisCTA onPick={onPick} />
          <p className="text-[14px] text-mute">{CTA_HINT}</p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   PRICING — 비용 · 첫 달 환불 (#refund)
   ───────────────────────────────────────────────────────────── */
function Pricing({ onPick }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="on-dark bg-ink text-[#F5F5F4]">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-28`}>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">

          <div>
            <Eyebrow dark>비용 · 환불</Eyebrow>
            <h2 id="pricing-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
              월 150만 원은 첫 두 곳까지입니다
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-xl border-2 border-brand p-5 sm:p-6">
                <p className="text-[13px] font-semibold text-brand">이번 모집 · 첫 2곳</p>
                <p className="mt-3 text-[24px] font-semibold tabular-nums leading-none tracking-[-0.02em] sm:text-[36px]">월 150만 원</p>
                <p className="mt-2 text-[13px] leading-snug text-[#C9CDD4] sm:text-[15px]">3개월 총 450만 원(VAT 별도)</p>
              </div>
              <div className="rounded-xl border border-[#2E3238] p-5 sm:p-6">
                <p className="text-[13px] font-semibold text-[#A7ADB8]">이후 정규 프로그램</p>
                <p className="mt-3 text-[24px] font-semibold tabular-nums leading-none tracking-[-0.02em] text-[#A7ADB8] sm:text-[36px]">월 300만 원</p>
                <p className="mt-2 text-[13px] leading-snug text-[#A7ADB8] sm:text-[15px]">3개월 총 900만 원</p>
              </div>
            </div>
            <p className="mt-4 text-[16px] font-semibold">
              지금 시작하면 3개월 기준 450만 원을 아낍니다.
            </p>

            <ul className="mt-6 divide-y divide-[#2E3238] border-y border-[#2E3238] text-[15px] leading-[1.75] text-[#C9CDD4] sm:text-[16px]">
              <li className="py-4">
                해외마케팅 담당자를 따로 채용하지 않아도 됩니다. 2026년 최저임금 월 환산액(약 216만 원)보다 적은 비용으로,
                12주 동안 아마존을 맡는 해외 마케팅팀을 두는 셈입니다.
              </li>
              <li className="py-4">
                두 곳이 정해지면 이 가격의 모집은 끝납니다. 다시 열지 않으며, 이후에는 월 300만 원으로만 받습니다.
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <DiagnosisCTA onPick={onPick} />
              <p className="text-[14px] text-[#A7ADB8]">{CTA_HINT}</p>
            </div>
          </div>

          <div className="space-y-10">
            <div id="refund" className="rounded-xl border border-[#3A3F47] border-t-2 border-t-brand bg-[#23262C] p-6 sm:p-8">
              <h3 className="text-[20px] font-semibold leading-snug sm:text-[24px]">첫 달 환불 조건</h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#C9CDD4]">
                첫 달을 진행해 보신 뒤 계속할지 결정하시면 됩니다.
              </p>
              <p className="mt-3 text-[16px] leading-[1.85] text-[#F5F5F4]">
                첫 달을 마치고 진행 방식이 맞지 않으면, 둘째 달 시작 전에 말씀해 주세요. 첫 달에 결제하신 서비스비는 <strong className="font-semibold text-brand">전액 환불</strong>해 드리고, 남은 두 달 비용은 청구하지 않습니다.
              </p>
              <p className="mt-3 text-[14px] leading-[1.8] text-[#C9CDD4]">
                (사전에 승인하신 광고비·물류비 등 외부 실비는 환불 대상에서 제외됩니다.)
              </p>
            </div>

            <div className="border-t border-[#2E3238] pt-8">
              <h3 className="text-[16px] font-semibold">기본 범위에 들어가지 않는 항목</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#C9CDD4]">
                {NOT_INCLUDED.join(' · ')}
              </p>
            </div>

            <div className="border-t border-[#2E3238] pt-8">
              <h3 className="text-[16px] font-semibold">필요한 항목만 따로 맡기실 수도 있습니다</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#C9CDD4]">
                12주 전체가 아니라 필요한 항목만 별도로 의뢰하실 수 있습니다. 범위를 확인한 뒤 견적을 안내해 드립니다.
              </p>
            </div>

            <p className="border-t border-[#2E3238] pt-6 text-[14px] leading-[1.8] text-[#A7ADB8]">
              계정·브랜드 승인과 스토어 공개는 아마존 심사 일정에 따르며, 승인 여부와 매출은 보장해 드리지 않습니다.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   QUICK APPLY — 가격 바로 아래 간편 신청 (연락처만, 같은 Formspree로 전송)
   ───────────────────────────────────────────────────────────── */
const EMPTY_QUICK = { org: '', name: '', phone: '' }

const QUICK_FIELDS = [
  { name: 'org',   label: '회사명',   type: 'text', placeholder: '회사명',        autoComplete: 'organization' },
  { name: 'name',  label: '담당자명', type: 'text', placeholder: '홍길동',        autoComplete: 'name' },
  { name: 'phone', label: '연락처',   type: 'tel',  placeholder: '010-0000-0000', autoComplete: 'tel' },
]

function QuickApply() {
  const [form, setForm]               = useState(EMPTY_QUICK)
  const [errors, setErrors]           = useState({})
  const [status, setStatus]           = useState('idle')
  const [serverError, setServerError] = useState('')
  const fieldRefs = useRef({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => prev[name] ? { ...prev, [name]: '' } : prev)
    setStatus((s) => s === 'error' ? 'idle' : s)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // 상세 양식과 같은 규칙으로 회사명·담당자명·연락처만 확인한다
    const all = validateForm({ ...EMPTY_FORM, ...form })
    const found = QUICK_FIELDS.filter(({ name }) => all[name])
    if (found.length > 0) {
      setErrors(Object.fromEntries(found.map(({ name }) => [name, all[name]])))
      fieldRefs.current[found[0].name]?.focus()
      return
    }
    setStatus('submitting')
    setServerError('')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `[셀케이드 문의] ${form.org.trim()}`,
          _gotcha:  '',
          회사명:    form.org.trim(),
          담당자명:  form.name.trim(),
          연락처:    form.phone.trim(),
          문의종류:  DIAGNOSIS,
          문의내용:  '가격 안내 아래 간편 신청입니다. 연락처만 남기셨습니다.',
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm(EMPTY_QUICK)
        setErrors({})
      } else {
        const data = await res.json().catch(() => ({}))
        const msg  = data?.errors?.map((err) => err.message).join(' ') || ''
        setServerError(msg || '알 수 없는 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.')
        setStatus('error')
      }
    } catch {
      setServerError('네트워크 오류가 발생했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.')
      setStatus('error')
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <section id="quick-apply" aria-labelledby="quick-title" className="border-b border-line">
      <div className={`${WRAP} py-12 sm:py-16`}>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-center">
          <div>
            <Eyebrow>간편 신청</Eyebrow>
            <h2 id="quick-title" className="mt-4 text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] sm:text-[28px]">
              연락처만 남기셔도 됩니다
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-mute">
              1~2 영업일 이내에 대표가 직접 연락드려, 진단에 필요한 자료를 안내해 드립니다.
            </p>
          </div>

          {status === 'success' ? (
            <div role="status" aria-live="polite" className="rounded-xl border border-ink bg-white p-6 sm:p-8">
              <h3 className="text-[20px] font-semibold">진단 신청이 접수되었습니다</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-mute">
                보내 주셔서 감사합니다. 확인 후 1~2 영업일 이내에 연락드리겠습니다.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              data-cta
              aria-label="무료 온라인 진단 간편 신청 양식"
              className="rounded-xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(16,18,20,0.05)] sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-3">
                {QUICK_FIELDS.map((f) => (
                  <FormField
                    key={f.name} {...f} idPrefix="quick" required
                    value={form[f.name]} onChange={handleChange} error={errors[f.name]}
                    inputRef={(el) => { fieldRefs.current[f.name] = el }}
                  />
                ))}
              </div>

              <div role="alert" aria-live="assertive" aria-atomic="true" className="empty:hidden">
                {status === 'error' && serverError && (
                  <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#F1A9A0] bg-[#FEF3F2] px-4 py-3">
                    <span aria-hidden="true" className="mt-px text-sm font-semibold text-[#B42318]">!</span>
                    <p className="text-[14px] leading-relaxed text-[#912018]">{serverError}</p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] leading-relaxed text-mute">
                  진단은 무료이며, 진단만 받으셔도 됩니다.{' '}
                  <a href="#contact" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                    제품 링크까지 함께 보내기
                  </a>
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                  className="flex-shrink-0 rounded-lg bg-brand px-6 py-3 text-[16px] font-semibold text-ink transition-colors duration-200 hover:bg-[#E08E06] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? '전송 중...' : CTA_LABEL}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   GOVERNMENT — 지자체 · 지원기관용 안내 (별도 화면, #/government)
   ───────────────────────────────────────────────────────────── */
const GOV_HASH = '#/government'

function Government({ onPick }) {
  const inquiry = (
    <a
      href="#contact"
      onClick={() => onPick('지자체·기관 협업')}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-[16px] font-semibold text-ink transition-colors duration-200 hover:bg-[#E08E06]"
    >
      지자체 · 기관 협업 문의하기
      <span aria-hidden="true">→</span>
    </a>
  )
  return (
    <>
      <section aria-labelledby="gov-title" className="border-b border-line">
        <div className={`${WRAP} py-16 sm:py-24`}>
          <div className="max-w-3xl">
            <Eyebrow>지자체 · 지원기관 담당자께</Eyebrow>
            <h1 id="gov-title" className="mt-4 text-[30px] font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[44px]">
              지자체 연계 아마존 12주 프로그램
            </h1>
            <p className="mt-5 text-[16px] leading-[1.8] text-mute sm:text-[18px]">
              지역 기업의 아마존 진출을 지원하는 사업을 준비 중이시라면, 12주 프로그램을 지자체 연계 과정으로 함께 운영할 수 있습니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              {inquiry}
              <a href="#amazon-12-week" className="py-2 text-[15px] font-medium underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
                기업용 프로그램 안내 보기
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="gov-program-title" className="border-b border-line bg-white">
        <div className={`${WRAP} py-16 sm:py-24`}>
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <div>
              <Eyebrow>12주 프로그램</Eyebrow>
              <h2 id="gov-program-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
                참여 기업이 12주 동안 하는 일
              </h2>
              <p className="mt-5 text-[16px] leading-[1.8] text-mute">
                주 1회 온라인 또는 오프라인 교육을 통해, 입점 준비부터 운영까지 담당자가 직접 익히도록 진행합니다.
              </p>
            </div>
            <ol className="border-t border-ink">
              {PHASES.map(({ weeks, title, items, result }) => (
                <li key={weeks} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[7.5rem_1fr]">
                  <p className="text-[18px] font-semibold tabular-nums leading-snug">{weeks}</p>
                  <div>
                    <p className="text-[18px] font-semibold leading-snug">{title}</p>
                    <p className="mt-2 text-[15px] leading-[1.7] text-mute">{items.join(' · ')}</p>
                    <p className="mt-2 text-[15px] font-medium leading-[1.7]">{result}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-8 text-[14px] leading-[1.8] text-mute">
            계정·브랜드 승인과 스토어 공개는 아마존 심사 일정에 따르며, 승인 여부와 매출은 보장해 드리지 않습니다.
          </p>
        </div>
      </section>

      <Lectures />

      <section aria-label="지자체 · 기관 협업 문의" className="bg-white">
        <div className={`${WRAP} flex flex-col gap-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-20`}>
          <p className="text-[16px] leading-[1.8] text-mute">
            사업 일정과 대상 기업 규모를 알려 주시면 운영 방식을 함께 정리해 드립니다.
            <span className="block">
              <a href="mailto:shawn@selcade.com" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">shawn@selcade.com</a>
              {' · '}
              <a href="tel:01048402134" className="font-medium tabular-nums text-ink underline decoration-line underline-offset-4 hover:decoration-ink">010-4840-2134</a>
            </span>
          </p>
          {inquiry}
        </div>
      </section>
    </>
  )
}

/* ─────────────────────────────────────────────────────────────
   LECTURES — 아마존 강의 · 멘토링 이력 (최신순)
   ───────────────────────────────────────────────────────────── */
function Lectures() {
  return (
    <section id="lectures" aria-labelledby="lectures-title" className="border-b border-line bg-white">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-28`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <Eyebrow>컨설팅 · 강의 이력</Eyebrow>
            <h2 id="lectures-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
              아마존 컨설팅 · 강의 이력
            </h2>
            <p className="mt-5 text-[16px] leading-[1.8] text-mute">
              12주 동안의 주 1회 교육은, 기관과 대학에서 아마존 실무를 가르쳐 온 방식과 60곳 이상의 업체를 컨설팅해 온 경험으로 진행합니다.
              탄탄한 기본기를 갖추고, 오래 유지할 수 있는 셀러 계정을 만듭니다.
            </p>

            {/* 강의 현장 사진 — 수강생 얼굴은 흐리게 처리했고, 작은 해상도로 두고 확대 기능을 넣지 않는다 */}
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-1" onContextMenu={(e) => e.preventDefault()}>
              {[
                ['lecture-2.jpg', '한국무역협회 무역아카데미 제8기 아마존활용 글로벌셀러 양성(기초) 교재 표지'],
                ['lecture-1.jpg', '강의실에서 노트북으로 실습 중인 수강생들을 지도하는 모습'],
              ].map(([file, alt]) => (
                <img
                  key={file}
                  src={`${import.meta.env.BASE_URL}lectures/${file}`}
                  alt={alt}
                  width="720" height="396"
                  loading="lazy" decoding="async" draggable={false}
                  className="pointer-events-none w-full select-none rounded-lg border border-line"
                />
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-4 border-t border-ink pt-5">
              <h3 className="text-[18px] font-semibold">컨설팅한 기업</h3>
              <p className="text-[14px] font-medium tabular-nums text-mute">60곳 이상</p>
            </div>
            {/* 같은 목록을 네 번 이어 붙여 절반만큼 이동시키면 이음매 없이 반복된다 */}
            <div className="mt-5 overflow-hidden rounded-lg border border-line bg-paper [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <ul className="marquee-left flex w-max items-center">
                {[0, 1, 2, 3].flatMap((copy) =>
                  CLIENTS.map(({ name, logo, w, h, cls }) => (
                    <li key={`${copy}-${name}`} aria-hidden={copy > 0} className="flex h-16 w-[150px] flex-shrink-0 items-center justify-center px-4">
                      {logo ? (
                        <img
                          src={`${import.meta.env.BASE_URL}clients/${logo}`}
                          alt={copy === 0 ? name : ''} width={w} height={h}
                          decoding="async" draggable={false}
                          className={`${cls} w-auto select-none opacity-80 grayscale`}
                        />
                      ) : (
                        <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink/80">{name}</span>
                      )}
                    </li>
                  ))
                )}
              </ul>
            </div>

            <h3 className="mt-12 border-t border-ink pt-5 text-[18px] font-semibold">강의 · 멘토링</h3>
            <ol className="mt-2">
              {LECTURES.map(({ when, org, course, desc }) => (
                <li key={`${when}-${org}`} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[7.5rem_1fr]">
                  <p className="text-[14px] font-medium tabular-nums leading-[1.9] text-mute">{when}</p>
                  <div>
                    <p className="text-[18px] font-semibold leading-snug">{org}</p>
                    {course && <p className="mt-1 text-[15px] font-medium leading-snug text-ink">{course}</p>}
                    <p className="mt-2 text-[15px] leading-[1.7] text-mute">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   FAQ — 신청 전에 자주 묻는 질문
   ───────────────────────────────────────────────────────────── */
function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-line">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-28`}>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <Eyebrow>자주 묻는 질문</Eyebrow>
            <h2 id="faq-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
              신청 전에 많이 묻는 것들
            </h2>
          </div>
          <div className="border-t border-ink">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[16px] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="mt-0.5 text-[20px] font-medium leading-none text-mute transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 pr-8 text-[15px] leading-[1.8] text-mute sm:text-[16px]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   COMPANY — 회사 소개 · 그 밖의 서비스 (주력 제안 아래)
   ───────────────────────────────────────────────────────────── */
function Company({ onPick }) {
  return (
    <section id="company" aria-labelledby="company-title" className="border-b border-line">
      <div className={`${WRAP} py-16 sm:py-24`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <Eyebrow>셀케이드</Eyebrow>
            <h2 id="company-title" className="mt-4 text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] sm:text-[28px]">
              회사와 그 밖의 서비스
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-mute">
              셀케이드 주식회사는 국내 기업의 제품이 해외 온라인에서 실제로 팔리도록 실행을 함께하는 회사입니다.
              12주 프로그램 외의 운영대행, 콘텐츠, 기관 강의도 계속 진행합니다.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
              <a href="#contact" onClick={() => onPick('기타')} className="py-2 underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
                기타 문의하기
              </a>
              <a href="#contact" onClick={() => onPick('교육')} className="py-2 underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
                강의 · 교육 문의하기
              </a>
            </div>
          </div>

          <div>
            <dl className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
              {SERVICES_LIST.map(({ title, desc }) => (
                <div key={title} className="border-b border-line py-5">
                  <dt className="text-[16px] font-semibold">{title}</dt>
                  <dd className="mt-2 text-[14px] leading-[1.7] text-mute">{desc}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-[15px] leading-[1.75] text-mute">
              지자체 · 지원기관 담당자이신가요?{' '}
              <a href={GOV_HASH} className="font-medium text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
                지자체 연계 프로그램 안내 보기
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   CONTACT FORM — validation
   ───────────────────────────────────────────────────────────── */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(fields) {
  const e = {}
  if (!fields.org.trim())
    e.org = '회사명을 입력해 주세요.'
  if (!fields.name.trim())
    e.name = '담당자명을 입력해 주세요.'
  else if (fields.name.trim().length < 2)
    e.name = '담당자명은 2자 이상 입력해 주세요.'
  if (!fields.phone.trim())
    e.phone = '연락처를 입력해 주세요.'
  if (!fields.email.trim())
    e.email = '이메일 주소를 입력해 주세요.'
  else if (!EMAIL_RE.test(fields.email.trim()))
    e.email = '올바른 이메일 주소 형식으로 입력해 주세요.'
  if (!fields.message.trim())
    e.message = '문의 내용을 입력해 주세요.'
  else if (fields.message.trim().length < 10)
    e.message = '문의 내용은 10자 이상 입력해 주세요.'
  return e
}

/* ─────────────────────────────────────────────────────────────
   CONTACT — 무료 온라인 진단 신청 (기존 Formspree 연동 유지)
   ───────────────────────────────────────────────────────────── */
function Contact({ preset }) {
  const [form, setForm]               = useState({ ...EMPTY_FORM, inquiryType: preset.type })
  const [errors, setErrors]           = useState({})
  const [status, setStatus]           = useState('idle')
  const [serverError, setServerError] = useState('')

  const fieldRefs = useRef({})
  const abortRef  = useRef(null)

  const fieldRefSetters = useRef(
    Object.fromEntries(FIELD_ORDER.map((name) => [
      name,
      (el) => { fieldRefs.current[name] = el },
    ]))
  ).current

  useEffect(() => () => abortRef.current?.abort(), [])

  // CTA를 누를 때마다 해당 문의 종류를 선택된 상태로 맞춘다
  useEffect(() => {
    setForm((prev) => ({ ...prev, inquiryType: preset.type }))
  }, [preset])

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => prev[name] ? { ...prev, [name]: '' } : prev)
    setStatus((s) => s === 'error' ? 'idle' : s)
  }, [])

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target
    if (name === 'email' && value.trim() && !EMAIL_RE.test(value.trim()))
      setErrors((prev) => ({ ...prev, email: '올바른 이메일 주소 형식으로 입력해 주세요.' }))
  }, [])

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      const firstKey = FIELD_ORDER.find((k) => validationErrors[k])
      if (firstKey) fieldRefs.current[firstKey]?.focus()
      return
    }
    abortRef.current?.abort()
    abortRef.current = new AbortController()
    setStatus('submitting')
    setServerError('')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        signal: abortRef.current.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject:       `[셀케이드 문의] ${form.org.trim()}`,
          _gotcha:        '',
          회사명:          form.org.trim(),
          담당자명:        form.name.trim(),
          연락처:          form.phone.trim(),
          이메일:          form.email.trim(),
          문의종류:        form.inquiryType,
          제품명_카테고리: form.product.trim(),
          진출희망국가:    form.country.trim(),
          문의내용:        form.message.trim(),
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ ...EMPTY_FORM, inquiryType: form.inquiryType })
        setErrors({})
      } else {
        const data = await res.json().catch(() => ({}))
        const msg  = data?.errors?.map((err) => err.message).join(' ') || ''
        setServerError(msg || '알 수 없는 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.')
        setStatus('error')
      }
    } catch (err) {
      if (err.name === 'AbortError') return
      setServerError('네트워크 오류가 발생했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.')
      setStatus('error')
    }
  }, [form])

  const isSubmitting = status === 'submitting'
  const isDiagnosis  = form.inquiryType === DIAGNOSIS

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-28`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">

          {/* Left: 안내 */}
          <div>
            <Eyebrow>무료 온라인 진단</Eyebrow>
            <h2 id="contact-title" className="mt-4 text-[28px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[36px]">
              {CTA_LABEL}
            </h2>
            <p className="mt-5 text-[16px] leading-[1.8] text-mute">
              제품소개서나 판매 링크를 공유해 주세요. 제품과 입점 준비 상태를 확인하고, 우선 준비할 항목을 온라인으로 안내해 드립니다.
            </p>

            <ol className="mt-8 border-t border-ink">
              {AFTER_APPLY.map(({ title, desc }, n) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-x-3 border-b border-line py-4">
                  <span className="text-[14px] font-semibold tabular-nums text-deep">{n + 1}</span>
                  <p className="text-[15px] leading-[1.7]">
                    <strong className="font-semibold">{title}</strong>
                    <span className="text-mute"> · {desc}</span>
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[14px] leading-[1.7] text-mute">
              제품명만으로는 진단이 어렵습니다. 제품소개서 파일은 shawn@selcade.com으로 보내 주셔도 됩니다.
              12주 프로그램 외 문의는 문의 종류에서 골라 같은 양식으로 보내 주세요.
            </p>

            <dl className="mt-8 border-t border-ink text-[15px]">
              <div className="grid grid-cols-[4rem_1fr] items-center border-b border-line py-3">
                <dt className="text-[13px] font-medium text-mute">이메일</dt>
                <dd><a href="mailto:shawn@selcade.com" className="font-medium underline decoration-line underline-offset-4 hover:decoration-ink">shawn@selcade.com</a></dd>
              </div>
              <div className="grid grid-cols-[4rem_1fr] items-center border-b border-line py-3">
                <dt className="text-[13px] font-medium text-mute">전화</dt>
                <dd><a href="tel:01048402134" className="font-medium tabular-nums underline decoration-line underline-offset-4 hover:decoration-ink">010-4840-2134</a></dd>
              </div>
            </dl>
          </div>

          {/* Right: form */}
          <div>
            {status === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start gap-4 rounded-xl border border-ink p-8 sm:p-12"
              >
                <div aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-brand">
                  <div className="-mt-0.5 h-4 w-2 rotate-45 border-b-2 border-r-2 border-ink" />
                </div>
                <h3 className="text-[20px] font-semibold">{isDiagnosis ? '진단 신청이 접수되었습니다' : '문의가 접수되었습니다'}</h3>
                <p className="text-[15px] leading-relaxed text-mute">
                  보내 주셔서 감사합니다. 확인 후 1~2 영업일 이내에 연락드리겠습니다.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-[14px] font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink"
                >
                  새 문의 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="무료 온라인 진단 신청 및 문의 양식" className="space-y-5 rounded-xl border border-line bg-paper p-5 sm:p-8">
                <SelectField
                  label="문의 종류" name="inquiryType"
                  value={form.inquiryType} onChange={handleChange}
                  error={errors.inquiryType} inputRef={fieldRefSetters.inquiryType}
                  options={INQUIRY_OPTIONS}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="회사명"   name="org"  type="text"  placeholder="회사명 또는 기관명" autoComplete="organization" value={form.org}  onChange={handleChange} error={errors.org}  inputRef={fieldRefSetters.org}  required />
                  <FormField label="담당자명" name="name" type="text"  placeholder="홍길동"             autoComplete="name"         value={form.name} onChange={handleChange} error={errors.name} inputRef={fieldRefSetters.name} required />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="연락처" name="phone" type="tel"   placeholder="010-0000-0000"      autoComplete="tel"   value={form.phone} onChange={handleChange} error={errors.phone} inputRef={fieldRefSetters.phone} required />
                  <FormField label="이메일" name="email" type="email" placeholder="example@company.com" autoComplete="email" value={form.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} inputRef={fieldRefSetters.email} required />
                </div>
                <div className={isDiagnosis ? '' : 'grid gap-5 sm:grid-cols-2'}>
                  <FormField
                    label={isDiagnosis ? '제품소개서 또는 판매 링크' : '제품명 / 제품 카테고리'}
                    name="product" type="text"
                    placeholder={isDiagnosis ? '예: https://smartstore.naver.com/…' : '예: 주방용품, 생활용품'}
                    autoComplete="off" value={form.product} onChange={handleChange} error={errors.product} inputRef={fieldRefSetters.product}
                  />
                  {!isDiagnosis && (
                    <FormField label="진출 희망 국가" name="country" type="text" placeholder="예: 미국, 일본" autoComplete="off" value={form.country} onChange={handleChange} error={errors.country} inputRef={fieldRefSetters.country} />
                  )}
                </div>

                <div>
                  <label htmlFor="field-message" className="mb-2 block text-[14px] font-semibold text-ink">
                    문의 내용
                    <span className="ml-0.5 text-[#B42318]" aria-hidden="true">*</span>
                    <span className="sr-only">(필수)</span>
                  </label>
                  <textarea
                    id="field-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    ref={fieldRefSetters.message}
                    rows={5}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'field-message-error' : undefined}
                    placeholder={isDiagnosis
                      ? '아마존에서 팔고 싶은 제품과 현재 준비 상태를 간단히 적어 주세요.'
                      : '현재 제품, 목표 시장, 고민 지점을 자유롭게 작성해 주세요.'}
                    className={`${INPUT_BASE} resize-none ${errors.message ? INPUT_ERROR : INPUT_OK}`}
                  />
                  {errors.message && (
                    <p id="field-message-error" role="alert" className="mt-2 text-[13px] font-medium text-[#B42318]">{errors.message}</p>
                  )}
                </div>

                <div role="alert" aria-live="assertive" aria-atomic="true" className="empty:hidden">
                  {status === 'error' && serverError && (
                    <div className="flex items-start gap-3 rounded-lg border border-[#F1A9A0] bg-[#FEF3F2] px-4 py-3">
                      <span aria-hidden="true" className="mt-px text-sm font-semibold text-[#B42318]">!</span>
                      <p className="text-[14px] leading-relaxed text-[#912018]">{serverError}</p>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                  className="w-full rounded-lg bg-brand py-4 text-[16px] font-semibold text-ink transition-colors duration-200 hover:bg-[#E08E06] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? '전송 중...' : (isDiagnosis ? CTA_LABEL : '문의 보내기')}
                </button>

                <p className="text-[13px] leading-relaxed text-mute">
                  {isDiagnosis && '진단은 무료이며, 진단만 받으셔도 됩니다. '}
                  입력하신 정보는 문의 응대 목적으로만 사용됩니다.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────────
   FOOTER
   ───────────────────────────────────────────────────────────── */
function Footer() {
  const rows = [
    ['대표', '김상걸'],
    ['사업자등록번호', '427-86-03147'],
    ['주소', '인천광역시 연수구 센트럴로 313, B611'],
    ['전화', <a key="t" href="tel:01048402134" className="hover:underline">010-4840-2134</a>],
    ['이메일', <a key="m" href="mailto:shawn@selcade.com" className="hover:underline">shawn@selcade.com</a>],
  ]
  return (
    <footer className="on-dark bg-ink pb-28 pt-12 lg:py-16">
      <div className={WRAP}>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div>
            <p className="text-[16px] font-semibold uppercase leading-none tracking-[0.16em] text-[#F5F5F4]">SELCADE</p>
            <p className="mt-3 text-[13px] text-[#A7ADB8]">셀케이드 주식회사</p>
          </div>
          <dl className="grid border-t border-[#2E3238] text-[14px] sm:grid-cols-2 sm:gap-x-10">
            {rows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-[#2E3238] py-3">
                <dt className="text-[#A7ADB8]">{label}</dt>
                <dd className="tabular-nums text-[#F5F5F4]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-8 text-[13px] text-[#A7ADB8]">
          © {new Date().getFullYear()} Selcade Co., Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────────────────────
   FORM FIELDS
   ───────────────────────────────────────────────────────────── */

const INPUT_BASE  = 'w-full rounded-lg border bg-white px-4 py-3 text-[16px] text-ink placeholder:text-[#6B7078] transition-colors focus:outline-none focus-visible:ring-2'
const INPUT_OK    = 'border-[#8E9299] focus-visible:border-ink focus-visible:ring-ink/25'
const INPUT_ERROR = 'border-[#B42318] focus-visible:ring-[#B42318]/25'

function FieldLabel({ fieldId, label, required }) {
  return (
    <label htmlFor={fieldId} className="mb-2 block text-[14px] font-semibold text-ink">
      {label}
      {required && <><span className="ml-0.5 text-[#B42318]" aria-hidden="true">*</span><span className="sr-only">(필수)</span></>}
    </label>
  )
}

function FormField({ label, name, type, placeholder, value, onChange, onBlur, error, required, autoComplete, inputRef, idPrefix = 'field' }) {
  const fieldId = `${idPrefix}-${name}`
  const errorId = `${idPrefix}-${name}-error`
  return (
    <div>
      <FieldLabel fieldId={fieldId} label={label} required={required} />
      <input
        id={fieldId} type={type} name={name} value={value}
        onChange={onChange} onBlur={onBlur}
        placeholder={placeholder} autoComplete={autoComplete}
        required={required} aria-required={required}
        aria-invalid={!!error} aria-describedby={error ? errorId : undefined}
        ref={inputRef}
        className={`${INPUT_BASE} ${error ? INPUT_ERROR : INPUT_OK}`}
      />
      {error && <p id={errorId} role="alert" className="mt-2 text-[13px] font-medium text-[#B42318]">{error}</p>}
    </div>
  )
}

function SelectField({ label, name, value, onChange, error, required, inputRef, options }) {
  const fieldId = `field-${name}`
  const errorId = `field-${name}-error`
  return (
    <div>
      <FieldLabel fieldId={fieldId} label={label} required={required} />
      <select
        id={fieldId} name={name} value={value} onChange={onChange}
        required={required} aria-required={required}
        aria-invalid={!!error} aria-describedby={error ? errorId : undefined}
        ref={inputRef}
        className={`${INPUT_BASE} font-medium ${error ? INPUT_ERROR : INPUT_OK}`}
      >
        {options.map(({ value: v, label: l }) => (
          <option key={v} value={v} disabled={v === ''}>{l}</option>
        ))}
      </select>
      {error && <p id={errorId} role="alert" className="mt-2 text-[13px] font-medium text-[#B42318]">{error}</p>}
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   ROOT APP
   ───────────────────────────────────────────────────────────── */
export default function App() {
  // 문의 종류 사전 선택: 기본은 12주 프로그램 무료 진단
  const [preset, setPreset] = useState({ type: DIAGNOSIS })
  const pickInquiry = useCallback((type) => setPreset({ type }), [])

  // 지자체 안내는 별도 화면(#/government)으로 보여 준다
  const [isGov, setIsGov] = useState(() => window.location.hash === GOV_HASH)
  useEffect(() => {
    const onHash = () => setIsGov(window.location.hash === GOV_HASH)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // 이메일 링크(#amazon-12-week 등)로 바로 들어온 경우 해당 위치를 보여 준다
  useEffect(() => {
    if (isGov) { window.scrollTo(0, 0); return }
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const show = () => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' })
    show()
    document.fonts?.ready.then(show) // 웹폰트 적용으로 높이가 바뀐 뒤 위치를 다시 맞춘다
  }, [isGov])

  return (
    <ErrorBoundary>
      <div className="font-sans antialiased">
        <a
          href="#amazon-12-week"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-[14px] focus:font-semibold focus:text-white"
        >
          본문 바로가기
        </a>
        {isGov ? (
          <>
            <Header onPick={pickInquiry} />
            <main>
              <Government onPick={pickInquiry} />
            </main>
            <Footer />
          </>
        ) : (
          <>
            <p className="on-dark bg-ink px-5 py-2 text-center text-[13px] font-medium text-[#F5F5F4] sm:text-[14px]">
              첫 2곳 한정가 월 150만 원
              <span className="ml-2 text-[#C9CDD4]">· 이후 월 300만 원</span>
              <a href="#pricing" className="ml-3 hidden underline underline-offset-4 hover:text-brand sm:inline">가격 비교 보기</a>
            </p>
            <Header onPick={pickInquiry} />
            <main>
              <Hero onPick={pickInquiry} />
              <StatsBand />
              <Proof />
              <Program onPick={pickInquiry} />
              <Pricing onPick={pickInquiry} />
              <QuickApply />
              <Lectures />
              <Faq />
              <Company onPick={pickInquiry} />
              <Contact preset={preset} />
            </main>
            <Footer />
            <StickyCTA onPick={pickInquiry} />
          </>
        )}
      </div>
    </ErrorBoundary>
  )
}
