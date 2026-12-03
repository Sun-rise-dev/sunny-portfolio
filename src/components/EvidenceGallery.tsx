/**
 * EvidenceGallery — 脱敏物证图集 + 点击放大灯箱（Lightbox）
 * 无公开截图时仅展示客观验证说明，严禁伪造占位图
 */
import { useState, useEffect } from 'react'
import type { WorkImage } from '../types'

interface EvidenceGalleryProps {
  images?: WorkImage[]
  /** 无截图时的可验证说明 */
  proofHint: string
}

export default function EvidenceGallery({ images, proofHint }: EvidenceGalleryProps) {
  const [zoomed, setZoomed] = useState<WorkImage | null>(null)

  // Esc 键快速关闭灯箱大图
  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  if (!images || images.length === 0) {
    return (
      <section aria-labelledby="evidence-title">
        <h2 id="evidence-title" className="section-block-title">
          可验证物证
        </h2>
        <div className="rounded-2xl border border-dashed border-hairline bg-paper-deep/50 px-5 py-6 text-sm text-ink-soft leading-relaxed">
          {proofHint}
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="evidence-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <h2 id="evidence-title" className="section-block-title mb-0">
          交付物证（脱敏）
        </h2>
        <span className="font-mono text-[11px] text-ink-faint">点击任意实拍图可放大查看</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {images.map((item) => (
          <figure
            key={item.src}
            className="group rounded-2xl border border-hairline bg-paper-card overflow-hidden hover:border-vermilion/50 transition-colors"
          >
            <button
              type="button"
              onClick={() => setZoomed(item)}
              aria-label={`放大查看：${item.caption}`}
              className="block w-full text-left overflow-hidden bg-paper-deep/40 cursor-zoom-in"
            >
              <img
                src={item.src}
                alt={item.caption}
                width={item.width ?? 1280}
                height={item.height ?? 800}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ aspectRatio: `${item.width ?? 1280} / ${item.height ?? 800}` }}
                loading="lazy"
                decoding="async"
              />
            </button>
            <figcaption className="px-4 py-2.5 text-ink-faint text-xs font-mono border-t border-hairline/70">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* 曜石灯箱大图弹窗 */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.caption}
          onClick={() => setZoomed(null)}
          className="fixed inset-0 z-skip bg-obsidian/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full rounded-2xl overflow-hidden bg-obsidian-elevated border border-obsidian-line shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-obsidian-line">
              <span className="font-mono text-xs text-bone-soft truncate">{zoomed.caption}</span>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="关闭大图预览"
                className="px-3 py-1 rounded-full text-xs font-mono bg-obsidian border border-obsidian-line text-bone hover:border-vermilion transition-colors shrink-0"
              >
                关闭 ESC
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto bg-obsidian p-2 flex justify-center">
              <img
                src={zoomed.src}
                alt={zoomed.caption}
                className="max-w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
