export function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-gold/80">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-semibold text-gold-soft md:text-[28px]">{title}</h2>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-mist">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Stat({ label, value, hint }) {
  return (
    <div className="rounded-lg border border-white/8 bg-ink-2/60 px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.18em] text-mist/80">{label}</p>
      <p className="mt-1 font-display text-xl font-semibold text-gold-soft">{value}</p>
      {hint && <p className="text-[11px] text-mist/70">{hint}</p>}
    </div>
  )
}

export function Alert({ tone = 'error', children }) {
  if (!children) return null
  const tones = {
    error: 'border-crimson/50 bg-crimson/15 text-[#ffc9c9]',
    success: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
  }
  return (
    <div className={`rounded-lg border px-3.5 py-2.5 text-sm ${tones[tone]}`} role="status">
      {children}
    </div>
  )
}

export function Loading({ label = 'กำลังโหลดข้อมูล…' }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/8 bg-ink-2/50 px-4 py-6 text-sm text-mist">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
      {label}
    </div>
  )
}

export function EmptyState({ children }) {
  return (
    <div className="rounded-lg border border-dashed border-white/12 px-4 py-10 text-center text-sm text-mist">
      {children}
    </div>
  )
}
