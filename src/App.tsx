/**
 * 应用根组件 — Hash 路由（主页 / 交付档案详情）+ ErrorBoundary + 详情页分包懒加载
 */
import React, { Suspense, lazy } from 'react'
import './index.css'
import config from './config'
import { getWork } from './works'
import type { PageId, CaseId, SectionId } from './types'
import { useHashRoute, scrollToSection } from './hooks'
import TopBar from './components/TopBar'
import HomePage from './HomePage'
import { PageTransition } from './components/ui'

/** 详情页与 SVG 架构蓝图按需分包，保持首屏主 JS gzip 远低于 CI 100KB 门禁 */
const CaseDetailPage = lazy(() => import('./components/CaseDetailPage'))

/** 根据当前路由动态更新浏览器标题 */
function useDocumentTitle(page: PageId, caseId: CaseId | null) {
  React.useEffect(() => {
    if (page === 'case' && caseId) {
      const work = getWork(caseId)
      document.title = work ? `${work.title} | ${config.siteTitle}` : config.siteTitle
      return
    }
    document.title = config.siteTitle
  }, [page, caseId])
}

/** 顶层异常边界，避免单组件报错造成整页白屏 */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMsg: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, errorMsg: '' }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMsg: error.message }
  }

  componentDidCatch(error: Error) {
    if (import.meta.env.DEV) console.error('[ErrorBoundary]', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-canvas flex items-center justify-center">
          <div className="text-center space-y-4 px-6">
            <h2 className="text-amberx text-xl font-bold font-mono">SYSTEM FALLBACK</h2>
            <p className="text-ink-soft text-sm">{this.state.errorMsg || '页面渲染出现异常'}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMsg: '' })
                window.location.reload()
              }}
              className="btn-primary"
            >
              重新加载页面
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const [route, nav] = useHashRoute()
  const { page, caseId: activeCaseId } = route

  const [pendingSection, setPendingSection] = React.useState<SectionId | null>(null)
  const [activeSection, setActiveSection] = React.useState<SectionId>('hero')
  const homeScrollY = React.useRef(0)

  useDocumentTitle(page, activeCaseId)

  // 从主页打开详情时记录滚动位置，方便返回恢复；在详情页内切换上下篇时直接置顶
  const openCase = React.useCallback(
    (id: CaseId) => {
      if (page === 'home') {
        homeScrollY.current = window.scrollY
      }
      nav('case', id)
    },
    [nav, page]
  )

  const handleNavSection = React.useCallback(
    (id: SectionId) => {
      if (page === 'case') {
        setPendingSection(id)
        nav('home')
      } else {
        scrollToSection(id)
      }
    },
    [page, nav]
  )

  const activeCase = page === 'case' && activeCaseId ? getWork(activeCaseId) ?? null : null

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-canvas text-ink overflow-x-hidden">
        <a href="#main-content" className="skip-link">
          跳转到主内容
        </a>
        <TopBar mode={page} activeSection={activeSection} onNavSection={handleNavSection} />
        <main id="main-content" tabIndex={-1}>
          {activeCase ? (
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center font-mono text-ink-muted text-sm">
                  LOADING BLUEPRINT ARCHIVE...
                </div>
              }
            >
              <CaseDetailPage
                data={activeCase}
                onBack={() => handleNavSection('works')}
                onSelectCase={openCase}
              />
            </Suspense>
          ) : (
            <PageTransition>
              <HomePage
                openCase={openCase}
                initialSection={pendingSection ?? route.section ?? null}
                consumeInitialSection={() => setPendingSection(null)}
                restoreScrollRef={homeScrollY}
                onActiveSectionChange={setActiveSection}
              />
            </PageTransition>
          )}
        </main>
      </div>
    </ErrorBoundary>
  )
}
