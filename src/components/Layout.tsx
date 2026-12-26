import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'ภาพรวม' },
  { to: '/rules', label: 'กติกาเซิร์ฟเวอร์' },
  { to: '/events', label: 'กิจกรรม' },
  { to: '/maps', label: 'แผนที่ EP 5.0' },
  { to: '/cards', label: 'การ์ดสะสม' },
  { to: '/dungeon', label: 'ดัน 100 ชั้น' },
  { to: '/gacha', label: 'ตู้สุ่ม' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">Z</span>
            <span className="brand-text">
              <b>ZAHARRA</b>
              <span>RO · 5.0</span>
            </span>
          </NavLink>

          <nav className={`nav ${open ? 'open' : ''}`}>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <button
            className="burger"
            aria-label="เปิดเมนู"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <main className="main">
        <div className="wrap">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>ZAHARRA RO 5.0 — ข้อมูลเซิร์ฟเวอร์และกิจกรรม</span>
          <span>รายละเอียดอาจปรับได้ตามผลทดสอบและจำนวนผู้เล่น</span>
        </div>
      </footer>
    </>
  )
}
