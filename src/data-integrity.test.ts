/**
 * 数据完整性与隐私脱敏门禁测试 — 守卫 5 项新简历交付、真实指标口径、脱敏红线与路由派生
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { works, WORK_IDS, getWork } from './works'
import {
  capabilityPillars,
  decisionMatrix,
  education,
  experiences,
  openSourceProjects,
  techStackLayers,
} from './content'
import config from './config'
import { parseHash } from './hooks'

/** 严禁出现在公开网站中的真实公司简称与个人手机号 */
const SENSITIVE_BLACKLIST = ['尼克', '铭顺', '中邮', '17325302654']

describe('五项核心生产交付案例', () => {
  it('恰好 5 项且 ID 顺序与 WORK_IDS 完全一致', () => {
    expect(works).toHaveLength(5)
    expect([...WORK_IDS]).toEqual(works.map((w) => w.id))
    expect(WORK_IDS).toEqual([
      'clinic-data-monitor',
      'tea-ai-inventory',
      'wellness-booking',
      'clinic-private-rag',
      'comfyui-video-workflow',
    ])
  })

  it('分类严格覆盖 3 项客户项目与 2 项内部项目', () => {
    expect(works.filter((w) => w.category === 'client')).toHaveLength(3)
    expect(works.filter((w) => w.category === 'internal')).toHaveLength(2)
  })

  it('每项交付档案包含完整的 FDE 叙事与边界切分字段', () => {
    works.forEach((w) => {
      expect(w.title).toBeTruthy()
      expect(w.shortTitle).toBeTruthy()
      expect(w.summary).toBeTruthy()
      expect(w.stack.length).toBeGreaterThanOrEqual(4)
      expect(w.deliverables.length).toBeGreaterThanOrEqual(3)
      expect(w.proofHint).toBeTruthy()
      expect(w.background.judgment).toBeTruthy()
      expect(w.background.painPoints.length).toBeGreaterThanOrEqual(3)
      expect(w.boundarySplit.length).toBeGreaterThanOrEqual(3)
      expect(w.architecture.length).toBeGreaterThanOrEqual(4)
      expect(w.actions.length).toBeGreaterThanOrEqual(3)
      expect(w.safeguards.length).toBeGreaterThanOrEqual(3)
      expect(w.metrics.length).toBeGreaterThanOrEqual(4)
      expect(w.review.lessons.length).toBeGreaterThanOrEqual(2)
      expect(w.review.reusable.length).toBeGreaterThanOrEqual(3)
      expect(w.review.scaleOut.length).toBeGreaterThanOrEqual(3)
    })
  })

  it('关键真实生产指标与 2026-11 新简历 100% 一致', () => {
    const tea = JSON.stringify(getWork('tea-ai-inventory'))
    expect(tea).toContain('93')
    expect(tea).toContain('179')
    expect(tea).toContain('8h → 1h')
    expect(tea).toContain('6')

    const rag = JSON.stringify(getWork('clinic-private-rag'))
    expect(rag).toContain('32/32')
    expect(rag).toContain('10/10')
    expect(rag).toContain('80')
    expect(rag).toContain('RTX 5090')

    const clinic = JSON.stringify(getWork('clinic-data-monitor'))
    expect(clinic).toContain('LiteLLM')
    expect(clinic).toContain('Dify')
    expect(clinic).toContain('2h')

    const comfy = JSON.stringify(getWork('comfyui-video-workflow'))
    expect(comfy).toContain('MiniMax-H3')
    expect(comfy).toContain('qwen-image-2.1')
  })

  it('健康中心预约项目引用脱敏后的本地截图路径且文件真实存在', () => {
    const booking = getWork('wellness-booking')
    expect(booking?.images?.length).toBe(5)
    booking?.images?.forEach((img) => {
      expect(img.src).toMatch(/cases\/wellness-[ab]\//)
      const rel = img.src.replace(/^\/|^\.\//, '')
      const fullPath = path.resolve(process.cwd(), 'public', rel)
      expect(fs.existsSync(fullPath)).toBe(true)
    })
  })

  it('全部作品路由均能由数据源正确解析', () => {
    WORK_IDS.forEach((id) => {
      expect(parseHash(`#/cases/${id}`)).toEqual({ page: 'case', caseId: id })
    })
  })
})

describe('FDE 能力模型、开源项目与履历背景', () => {
  it('核心能力、决策矩阵、技术分层与履历完整齐全', () => {
    expect(decisionMatrix).toHaveLength(4)
    expect(capabilityPillars).toHaveLength(5)
    capabilityPillars.forEach((p) => {
      expect(getWork(p.relatedWork)).toBeTruthy()
    })
    expect(techStackLayers).toHaveLength(4)
    expect(experiences).toHaveLength(2)
    expect(JSON.stringify(experiences)).toContain('2 → 7')
    expect(education.gpa).toContain('3.82')
  })

  it('开源板块包含 skill-guard 与明确上游署名的 Career-Ops', () => {
    const sg = openSourceProjects.find((p) => p.id === 'skill-guard')
    expect(sg?.repoUrl).toBe('https://github.com/Sun-rise-dev/skill-guard')

    const co = openSourceProjects.find((p) => p.id === 'career-ops-cn')
    expect(co?.attribution?.url).toBe('https://github.com/career-ops-hq/career-ops')
  })
})

describe('全站隐私脱敏红线门禁', () => {
  it('config、works、content 与 index.html 均不得泄露真实公司简称或手机号', () => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8')
    const fullText = [
      JSON.stringify(config),
      JSON.stringify(works),
      JSON.stringify({ capabilityPillars, decisionMatrix, techStackLayers, openSourceProjects, experiences, education }),
      html,
    ].join('\n')

    SENSITIVE_BLACKLIST.forEach((secret) => {
      expect(fullText.includes(secret)).toBe(false)
    })
  })
})
