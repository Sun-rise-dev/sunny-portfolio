/**
 * EvidenceGallery — 脱敏交付截图图集；私有客户/内网无图项目展示清晰可验证说明，绝不伪造截图
 */
import type { WorkImage } from '../types'

interface EvidenceGalleryProps {
  images?: WorkImage[]
  proofHint: string
}

export default function EvidenceGallery({ images, proofHint }: EvidenceGalleryProps) {
  if (!images || images.length === 0) {
    return (
      <section aria-labelledby="evidence-title">
        <h2 id="evidence-title" className="section-block-title">
          可验证说明与保密边界
        </h2>
        <div className="rounded-md border border-dashed border-line-strong bg-surface-muted px-5 py-5 flex items-start gap-3">
          <span className="font-mono text-xs text-amberx shrink-0 mt-0.5">[NDA]</span>
          <p className="text-sm text-ink-soft leading-relaxed">{proofHint}</p>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="evidence-title">
      <h2 id="evidence-title" className="section-block-title">
        脱敏交付物证截图
      </h2>
      <p className="text-xs text-ink-muted mb-4">{proofHint}</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {images.map((item) => (
          <figure key={item.src} className="bp-card overflow-hidden bg-surface-muted">
            <img
              src={item.src}
              alt={item.caption}
              width={item.width ?? 1280}
              height={item.height ?? 800}
              className="w-full h-auto object-cover border-b border-line"
              style={{ aspectRatio: `${item.width ?? 1280} / ${item.height ?? 800}` }}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="px-3.5 py-2.5 text-ink-soft text-xs font-mono">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
