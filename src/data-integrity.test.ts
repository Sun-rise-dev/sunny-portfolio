/**
 * 内容数据完整性与脱敏校验测试 — 五项真实作品、滚动叙事节拍、方法论与职责边界
 */
import { describe, expect, it } from 'vitest'
import { works, WORK_IDS, getWork } from './works'
import { methodology } from './content'
import config from './config'
import { parseHash } from './hooks'

/** 严禁出现的夸大措辞与敏感客户真名 */
const FORBIDDEN_CLAIMS = [/已落地连锁/, /主导/, /GMV\s*\+/, /负责获客/]
const REAL_COMPANY_FRAGMENTS = ['尼克', '铭顺', '中邮']

describe('五项核心真实交付作品', () => {
  it('恰好 5 项且 id 与 WORK_IDS 顺序一致', () => {
    expect(works).toHaveLength(5)
    expect([...WORK_IDS]).toEqual(works.map((w) => w.id))
    expect(WORK_IDS).toEqual([
      'clinic-data-layer',
      'tea-ai-inventory',
      'private-rag-kb',
      'booking-fork',
      'multi-store-workflow',
    ])
  })

  it('每项均包含滚动叙事三拍与六段详情必填字段', () => {
    works.forEach((w) => {
      expect(w.kind).toMatch(/^(system|agent|tool)$/)
      expect(w.title).toBeTruthy()
      expect(w.summary).toBeTruthy()
      expect(w.deliverables.length).toBeGreaterThan(0)
      expect(w.proofHint).toBeTruthy()
      // 滚动叙事字段校验
      expect(w.story.chapterLabel).toBeTruthy()
      expect(w.story.conflict).toBeTruthy()
      expect(w.story.decision).toBeTruthy()
      expect(w.story.outcome).toBeTruthy()
      expect(w.story.stageStatus).toBeTruthy()
      // 六段详情字段校验
      expect(w.background.painPoints.length).toBeGreaterThan(0)
      expect(w.responsibilities.length).toBeGreaterThan(0)
      expect(w.architecture.length).toBeGreaterThan(0)
      expect(w.actions.length).toBeGreaterThan(0)
      expect(w.metrics.length).toBeGreaterThanOrEqual(4)
      expect(w.review.lessons.length).toBeGreaterThan(0)
      expect(w.review.reusable.length).toBeGreaterThan(0)
      expect(w.review.scaleOut.length).toBeGreaterThanOrEqual(3)
    })
  })

  it('分类覆盖 system / agent / tool', () => {
    expect(works.filter((w) => w.kind === 'system')).toHaveLength(2)
    expect(works.filter((w) => w.kind === 'agent')).toHaveLength(2)
    expect(works.filter((w) => w.kind === 'tool')).toHaveLength(1)
  })

  it('有真实物证的项目挂载脱敏图集；无图项目具备清晰核验说明', () => {
    const clinic = getWork('clinic-data-layer')
    expect(clinic?.images?.length).toBeGreaterThanOrEqual(4)

    const booking = getWork('booking-fork')
    expect(booking?.deliveryFlow?.src).toContain('delivery-flow')
    expect(booking?.images?.length).toBeGreaterThanOrEqual(5)

    const tea = getWork('tea-ai-inventory')
    expect(tea?.images).toBeUndefined()
    expect(tea?.proofHint).toMatch(/核验|脱敏/)

    const rag = getWork('private-rag-kb')
    expect(rag?.images).toBeUndefined()
    expect(rag?.proofHint).toMatch(/不开放公网|可详述/)

    const multiStore = getWork('multi-store-workflow')
    expect(multiStore?.images).toBeUndefined()
    expect(multiStore?.proofHint).toMatch(/演示|脱敏/)
  })

  it('涉及开源项目定制时显式标注 Career-Ops 上游署名', () => {
    const multiStore = getWork('multi-store-workflow')
    expect(multiStore?.attribution?.name).toBe('Career-Ops')
    expect(multiStore?.attribution?.url).toMatch(/^https:\/\/github\.com\/career-ops-hq\/career-ops/)
    expect(multiStore?.attribution?.note).toMatch(/不宣称从零原创/)
  })

  it('全站数据严格脱敏，不包含真实公司名与夸大表述', () => {
    const worksBlob = works
      .map((w) =>
        [
          w.title,
          w.summary,
          w.role,
          w.story.conflict,
          w.story.decision,
          w.story.outcome,
          ...w.actions.map((a) => `${a.title}${a.desc}`),
        ].join('\n')
      )
      .join('\n')
    const configBlob = [
      config.description,
      config.tagline,
      config.boundaryStatement,
      ...config.experiences.map((e) => `${e.organization}${e.summary}${e.highlights.join('')}`),
    ].join('\n')
    const allBlob = `${worksBlob}\n${configBlob}`

    REAL_COMPANY_FRAGMENTS.forEach((name) => {
      expect(allBlob.includes(name)).toBe(false)
    })
    FORBIDDEN_CLAIMS.forEach((re) => {
      expect(re.test(allBlob)).toBe(false)
    })
  })

  it('全部现行作品 ID 均可直接解析为详情路由', () => {
    WORK_IDS.forEach((id) => {
      expect(parseHash(`#/cases/${id}`)).toEqual({ page: 'case', caseId: id })
    })
  })
})

describe('交付方法论与站点配置', () => {
  it('methodology 共六步且全部关联合法作品与工程原则', () => {
    expect(methodology).toHaveLength(6)
    methodology.forEach((step) => {
      expect(step.title).toBeTruthy()
      expect(step.principle).toBeTruthy()
      expect(step.definition).toBeTruthy()
      expect(step.points.length).toBeGreaterThan(0)
      if (step.relatedCase) {
        expect(getWork(step.relatedCase)).toBeTruthy()
      }
    })
  })

  it('config 包含完整四象限能力、真实时间线与职责边界', () => {
    expect(config.realName).toBe('孙炜烁')
    expect(config.emailAddress).toBe('sunfree2001@outlook.com')
    expect(config.heroMetrics).toHaveLength(4)
    expect(config.capabilityGroups).toHaveLength(4)
    expect(config.experiences).toHaveLength(3)
    expect(config.boundaryStatement).toMatch(/不夸大/)
    expect(config.jobIntent).toEqual([
      config.title,
      config.level,
      config.city,
      config.availability,
    ])
  })
})

describe('静态资源路径一致性', () => {
  it('所有截图 src 落在 public/cases 约定路径', () => {
    works.forEach((w) => {
      w.images?.forEach((img) => {
        expect(img.src).toMatch(/cases\//)
        expect(img.caption).toBeTruthy()
      })
      if (w.deliveryFlow) {
        expect(w.deliveryFlow.src).toMatch(/delivery-flow/)
      }
    })
  })
})
