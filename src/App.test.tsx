/**
 * App 端到端交互与路由测试 — 主页 6 大区块、类别筛选、SVG 蓝图详情页、上下篇切换与旧链接兼容
 */
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App FDE 作品集交互与路由', () => {
  beforeEach(() => {
    window.location.hash = ''
    vi.mocked(Element.prototype.scrollIntoView).mockClear()
  })

  it('默认渲染 FDE 招聘判断路径全部核心章节', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: '孙炜烁' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '五项生产交付案例' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '核心能力与边界决策模型' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '开源与工程工具' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '工作履历与教育背景' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /把下一个 AI 定制方案/ })).toBeInTheDocument()
  })

  it('首屏展示五项核心交付快捷索引', () => {
    render(<App />)
    const indexNav = screen.getByRole('navigation', { name: '五项核心交付索引' })
    expect(indexNav.querySelectorAll('a')).toHaveLength(5)
  })

  it('交付案例区支持按客户项目与内部项目切换筛选', async () => {
    const user = userEvent.setup()
    render(<App />)
    const worksRegion = screen.getByRole('region', { name: '五项生产交付案例' })

    await user.click(within(worksRegion).getByRole('button', { name: /内部项目 \(2\)/ }))
    expect(within(worksRegion).getByRole('heading', { level: 3, name: '自有诊所私有化知识库问答助手' })).toBeInTheDocument()
    expect(within(worksRegion).getByRole('heading', { level: 3, name: 'ComfyUI 本地视频工作流' })).toBeInTheDocument()
    expect(within(worksRegion).queryByRole('heading', { level: 3, name: '某茶饮 AI 库存管理系统' })).not.toBeInTheDocument()

    await user.click(within(worksRegion).getByRole('button', { name: /客户项目 \(3\)/ }))
    expect(within(worksRegion).getByRole('heading', { level: 3, name: '某茶饮 AI 库存管理系统' })).toBeInTheDocument()
    expect(within(worksRegion).queryByRole('heading', { level: 3, name: 'ComfyUI 本地视频工作流' })).not.toBeInTheDocument()
  })

  it('点击交付卡片进入详情页并渲染 SVG 系统蓝图、边界切分与风控门禁', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: /CASE 01/ }))
    expect(
      await screen.findByRole('heading', { level: 1, name: '某诊所业务系统数据出口与监控层' })
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /某诊所业务系统数据出口与监控层架构蓝图/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /系统边界切分/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /数据安全、风控与验收门禁/ })).toBeInTheDocument()

    // 底部切换至下一交付案例
    await user.click(screen.getByRole('link', { name: /下一个交付案例/ }))
    expect(
      await screen.findByRole('heading', { level: 1, name: '某茶饮 AI 库存管理系统' })
    ).toBeInTheDocument()

    // 返回交付案例列表
    await user.click(screen.getByRole('link', { name: /返回交付案例列表/ }))
    expect(await screen.findByRole('heading', { name: '五项生产交付案例' })).toBeInTheDocument()
  })

  it('预置旧深链 #/cases/enterprise-booking 平滑打开健康中心预约系统及脱敏截图', async () => {
    window.location.hash = '#/cases/enterprise-booking'
    render(<App />)
    expect(
      await screen.findByRole('heading', { level: 1, name: /健康中心预约系统/ })
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '脱敏交付物证截图' })).toBeInTheDocument()
  })

  it('TopBar 移动端菜单可展开并触发章节跳转', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: '打开导航菜单' }))
    await user.click(screen.getByRole('button', { name: '核心能力' }))
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  })
})
