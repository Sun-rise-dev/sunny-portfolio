/**
 * 共享工程 UI 基础组件 — Counter 计数、语义标签、页面过渡与一键复制邮箱按钮
 */
import { useState, useEffect, useRef, type ReactNode } from 'react'

/** 进入视口后从 0 平滑计数到目标值（减少动效偏好下直达终值） */
export function Counter({
  target,
  suffix = '',
  prefix = '',
}: {
  target: number
  suffix?: string
  prefix?: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true)
      },
      { threshold: 0.25 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let frameId: number | null = null
    const startTime = performance.now()
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 900

    const animate = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(target * eased))
      if (p < 1) frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)
    return () => {
      if (frameId != null) cancelAnimationFrame(frameId)
    }
  }, [started, target])

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}

/** 语义化工程徽章标签 */
export function Tag({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'cyan' | 'amber' | 'ok'
}) {
  const toneClass =
    tone === 'cyan'
      ? 'badge-cyan'
      : tone === 'amber'
        ? 'badge-amber'
        : tone === 'ok'
          ? 'badge-ok'
          : 'chip-tech !py-0.5 !text-[11px]'

  return <span className={toneClass}>{children}</span>
}

/** 页面切换轻淡入容器 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div style={{ animation: 'fadeIn 0.3s ease-out both' }}>{children}</div>
}

/** 一键复制邮箱按钮，带无障碍状态播报（aria-live） */
export function CopyEmailButton({
  email,
  className = '',
}: {
  email: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // 剪贴板 API 不可用时降级触发 mailto，保证按钮始终有可用响应
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn-ghost ${className}`}
      aria-label={copied ? '邮箱已复制到剪贴板' : `复制邮箱 ${email}`}
    >
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        {copied ? (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        )}
      </svg>
      <span aria-live="polite">{copied ? '已复制邮箱' : `复制 ${email}`}</span>
    </button>
  )
}
