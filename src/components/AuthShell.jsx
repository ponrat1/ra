import { Link } from 'react-router-dom'
import { Swords } from 'lucide-react'

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16">
      <div className="card p-7">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-gold/40 bg-gold/10 text-gold">
            <Swords size={18} />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-gold-soft">{title}</h1>
            <p className="text-xs text-mist">{subtitle}</p>
          </div>
        </div>
        <div className="gold-rule my-5" />
        {children}
      </div>
      {footer && <div className="mt-4 text-center text-sm text-mist">{footer}</div>}
    </div>
  )
}

export function AuthFooterLink({ text, to, label }) {
  return (
    <p>
      {text}{' '}
      <Link to={to} className="font-medium text-gold-soft underline-offset-4 hover:underline">
        {label}
      </Link>
    </p>
  )
}
