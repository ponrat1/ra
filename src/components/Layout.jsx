import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Swords, UserRound, X } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'

const NAV = [
  { to: '/', label: 'หน้าแรก' },
  { to: '/rankings', label: 'อันดับผู้เล่น' },
  { to: '/database', label: 'ฐานข้อมูล' },
  { to: '/downloads', label: 'ดาวน์โหลด' },
]

const navClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm transition ${
    isActive ? 'bg-gold/12 text-gold-soft' : 'text-mist hover:bg-white/5 hover:text-gold-soft'
  }`

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { me, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-gold/15 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-gold/40 bg-gold/10 text-gold">
              <Swords size={18} />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[17px] font-bold tracking-[0.18em] text-gold-soft">
                MIDGARD
              </span>
              <span className="mt-1 block text-[9px] tracking-[0.28em] text-mist">
                RAGNAROK ONLINE
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-3">
            {me ? (
              <>
                <Link
                  to="/account"
                  className="hidden items-center gap-1.5 rounded-lg border border-gold/30 px-3 py-2 text-sm text-gold-soft transition hover:bg-gold/10 sm:flex"
                >
                  <UserRound size={15} />
                  {me.username}
                </Link>
                <button type="button" onClick={handleLogout} className="btn btn-ghost !px-3 !py-2">
                  <LogOut size={15} />
                  <span className="hidden sm:inline">ออกจากระบบ</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost !px-3 !py-2 text-sm">
                  เข้าสู่ระบบ
                </Link>
                <Link to="/register" className="btn btn-gold !px-3.5 !py-2 text-sm">
                  สมัครสมาชิก
                </Link>
              </>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label="เปิดเมนู"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/12 text-mist md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-white/8 bg-ink-2 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={navClass}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink to="/account" className={navClass} onClick={() => setOpen(false)}>
                บัญชีของฉัน
              </NavLink>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-gold/12 bg-ink-2/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.18em] text-gold-soft">MIDGARD</p>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              เซิร์ฟเวอร์ Ragnarok Online ภาษาไทย อัตรา 50x เปิดตลาดเสรี
              บาลานซ์คลาสสิกและกิลด์วอร์ทุกสัปดาห์
            </p>
          </div>
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-gold/80">เมนู</p>
            <ul className="space-y-2 text-sm text-mist">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition hover:text-gold-soft">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-gold/80">บัญชี</p>
            <ul className="space-y-2 text-sm text-mist">
              <li>
                <Link to="/register" className="transition hover:text-gold-soft">
                  สมัครสมาชิก
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-gold-soft">
                  เข้าสู่ระบบ
                </Link>
              </li>
              <li>
                <Link to="/account" className="transition hover:text-gold-soft">
                  ตัวละครของฉัน
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-gold/80">เซิร์ฟเวอร์</p>
            <ul className="space-y-2 text-sm text-mist">
              <li>Episode 18 — Renewal</li>
              <li>Base / Job 50x · Drop 3x</li>
              <li>กิลด์วอร์ทุกวันเสาร์ 20:00</li>
            </ul>
          </div>
        </div>
        <div className="gold-rule" />
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-mist/70">
          © {new Date().getFullYear()} Midgard RO — โครงการแฟนเมด ไม่ได้เกี่ยวข้องกับ Gravity Co., Ltd.
        </p>
      </footer>
    </div>
  )
}
