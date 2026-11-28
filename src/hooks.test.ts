/**
 * hooks 单元测试 — Hash 路由解析、旧链接平滑兼容与活跃章节追踪
 */
import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { parseHash, toHash, useActiveSection, SECTION_IDS } from './hooks'
import type { SectionId } from './types'

describe('parseHash', () => {
  it('空 hash 与 #/ 解析为主页', () => {
    expect(parseHash('')).toEqual({ page: 'home', caseId: null })
    expect(parseHash('#/')).toEqual({ page: 'home', caseId: null })
  })

  it('#/cases/:id 解析为新简历 5 项交付详情', () => {
    expect(parseHash('#/cases/clinic-data-monitor')).toEqual({
      page: 'case',
      caseId: 'clinic-data-monitor',
    })
    expect(parseHash('#/cases/tea-ai-inventory')).toEqual({
      page: 'case',
      caseId: 'tea-ai-inventory',
    })
    expect(parseHash('#/cases/clinic-private-rag')).toEqual({
      page: 'case',
      caseId: 'clinic-private-rag',
    })
  })

  it('旧版作品深链平滑兼容至现行详情或对应章节', () => {
    expect(parseHash('#/cases/enterprise-booking')).toEqual({
      page: 'case',
      caseId: 'wellness-booking',
    })
    expect(parseHash('#/cases/clinic-agent')).toEqual({
      page: 'case',
      caseId: 'clinic-data-monitor',
    })
    expect(parseHash('#/cases/car-shop')).toEqual({
      page: 'home',
      caseId: null,
      section: 'experience',
    })
    expect(parseHash('#/cases/job-workbench')).toEqual({
      page: 'home',
      caseId: null,
      section: 'opensource',
    })
  })

  it('非法作品 ID 回退主页交付案例区', () => {
    expect(parseHash('#/cases/not-exist')).toEqual({
      page: 'home',
      caseId: null,
      section: 'works',
    })
  })

  it('旧章节链接重定向为主页对应现行章节', () => {
    expect(parseHash('#/agents')).toEqual({ page: 'home', caseId: null, section: 'works' })
    expect(parseHash('#/methodology')).toEqual({
      page: 'home',
      caseId: null,
      section: 'capabilities',
    })
    expect(parseHash('#/tools')).toEqual({ page: 'home', caseId: null, section: 'opensource' })
    expect(parseHash('#/about')).toEqual({ page: 'home', caseId: null, section: 'experience' })
  })

  it('原型键名不被误判为旧链接，非 #/ 锚点返回 null', () => {
    expect(parseHash('#/constructor')).toEqual({ page: 'home', caseId: null })
    expect(parseHash('#main-content')).toBeNull()
  })
})

describe('toHash', () => {
  it('主页与详情页 Hash 编码正确', () => {
    expect(toHash('home')).toBe('#/')
    expect(toHash('case', 'tea-ai-inventory')).toBe('#/cases/tea-ai-inventory')
    expect(toHash('case', null)).toBe('#/')
  })
})

describe('SECTION_IDS', () => {
  it('FDE 招聘判断路径章节顺序固定', () => {
    expect([...SECTION_IDS]).toEqual([
      'hero',
      'works',
      'capabilities',
      'opensource',
      'experience',
      'contact',
    ])
  })
})

describe('useActiveSection', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('多个章节同时可见时取文档序最靠上者', async () => {
    document.body.innerHTML = '<div id="s1"></div><div id="s2"></div>'
    const ids = ['s1', 's2'] as unknown as readonly SectionId[]
    const { result } = renderHook(() => useActiveSection(ids))
    await waitFor(() => {
      expect(result.current).toBe('s1')
    })
  })
})
