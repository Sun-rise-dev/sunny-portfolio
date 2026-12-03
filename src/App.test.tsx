/**
 * App 路由、顶部悬停导航与滚动叙事集成测试 — 五项作品、深链兼容、详情页与开源署名
 */
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App 单页路由与滚动叙事', () => {
  beforeEach(() => {
    window.location.hash = ''
    vi.mocked(Element.prototype.scrollIntoView).mockClear()
  })

  it('默认渲染招聘阅读路径全部章节', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: '孙炜烁' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '五项核心作品' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '交付方法论' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '能力边界' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '联系' })).toBeInTheDocument()
  })

  it('首屏可见五项作品速览索引', () => {
    render(<App />)
    const index = screen.getByRole('navigation', { name: '五项核心作品索引' })
    expect(index.querySelectorAll('a')).toHaveLength(5)
  })

  it('点击叙事作品入口进入六段详情页', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /WORK 01/ }))
    expect(
      await screen.findByRole('heading', { level: 1, name: /某医疗诊所 · 旁路 AI 数据出口与监控层/ })
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '项目背景' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '我的职责' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '解决方案架构' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '核心动作' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '复盘与边界' })).toBeInTheDocument()
  })

  it('详情页返回后主页章节恢复显示', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /WORK 01/ }))
    const back = await screen.findByRole('link', { name: /返回作品列表/ })
    await user.click(back)
    expect(await screen.findByRole('heading', { name: '五项核心作品' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '能力边界' })).toBeInTheDocument()
  })

  it('历史链接 #/cases/clinic-agent 兼容映射到医疗旁路案例', async () => {
    window.location.hash = '#/cases/clinic-agent'
    render(<App />)
    expect(
      await screen.findByRole('heading', { level: 1, name: /某医疗诊所 · 旁路 AI 数据出口与监控层/ })
    ).toBeInTheDocument()
  })

  it('历史链接 #/cases/enterprise-booking 兼容映射到多实体预约 Fork 案例', async () => {
    window.location.hash = '#/cases/enterprise-booking'
    render(<App />)
    expect(
      await screen.findByRole('heading', { level: 1, name: /多实体健康中心 · 预约系统 0→1 与隔离 Fork 复用/ })
    ).toBeInTheDocument()
  })

  it('历史链接 #/cases/car-shop 兼容映射到 19+ 门店推广与工具案例', async () => {
    window.location.hash = '#/cases/car-shop'
    render(<App />)
    expect(
      await screen.findByRole('heading', { level: 1, name: /19\+ 门店 AI 工作流推广/ })
    ).toBeInTheDocument()
  })

  it('旧路径 #/agents 重定向到作品区', async () => {
    window.location.hash = '#/agents'
    render(<App />)
    expect(await screen.findByRole('heading', { name: '五项核心作品' })).toBeInTheDocument()
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  })

  it('顶部悬停导航移动菜单点击后触发锚点滚动', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: '打开导航菜单' }))
    const mobileMenu = screen.getByRole('navigation', { name: '移动端导航' })
    const methodBtn = mobileMenu.querySelector('button:nth-of-type(2)') as HTMLButtonElement
    await user.click(methodBtn)
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  })

  it('多门店推广与求职工具案例诚实署名 Career-Ops 且不伪造位图物证', async () => {
    window.location.hash = '#/cases/job-workbench'
    render(<App />)
    expect(
      await screen.findByRole('heading', { level: 1, name: /19\+ 门店 AI 工作流推广/ })
    ).toBeInTheDocument()
    expect(
      screen.getAllByText(/支持面试现场演示架构与配置/).length
    ).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole('link', { name: /上游开源项目：Career-Ops/ })).toHaveAttribute(
      'href',
      'https://github.com/career-ops-hq/career-ops'
    )
    // 无真实截图时绝不渲染虚假 <img> 占位图（矢量架构图采用 <svg>）
    expect(document.querySelectorAll('img')).toHaveLength(0)
  })
})
