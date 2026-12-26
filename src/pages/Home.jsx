import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Coins,
  Crown,
  Gauge,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { api, formatDate, formatNumber } from '../lib/api.js'
import { Loading, SectionHeading, Stat } from '../components/ui.jsx'

const FEATURES = [
  {
    icon: Gauge,
    title: 'บาลานซ์คลาสสิก',
    text: 'ปรับค่าสกิลตาม Renewal โดยไม่แตะระบบเดิมของผู้เล่น พร้อมรีเซ็ตสถิติฟรีเดือนละครั้ง',
  },
  {
    icon: Coins,
    title: 'ตลาดเสรี',
    text: 'ซื้อขายผ่านตลาดในเกมได้ทุกเมือง ภาษี 1% หมุนกลับเข้ากิจกรรมของเซิร์ฟเวอร์',
  },
  {
    icon: ShieldCheck,
    title: 'กันโกงอัตโนมัติ',
    text: 'ระบบตรวจสอบพฤติกรรมและบันทึกทุกการแลกเปลี่ยน รองรับการอุทธรณ์ผ่านทีมงาน',
  },
  {
    icon: Crown,
    title: 'กิลด์วอร์ทุกสัปดาห์',
    text: 'ชิงปราสาท 3 แห่งทุกวันเสาร์ 20:00 น. ผู้ชนะได้สิทธิ์เก็บภาษีและหีบสมบัติ',
  },
]

export default function Home() {
  const [status, setStatus] = useState(null)
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    Promise.all([api('/status').catch(() => null), api('/news').catch(() => ({ news: [] }))]).then(
      ([statusData, newsData]) => {
        if (!active) return
        setStatus(statusData)
        setNews(newsData.news || [])
        setLoading(false)
      },
    )
    return () => {
      active = false
    }
  }, [])

  const rates = status?.rates || { base: 50, job: 50, drop: 3, card: 1.5 }

  return (
    <div>
      <section className="relative overflow-hidden border-b border-gold/12">
        <div className="rune-glow pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full border border-gold/10" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full border border-crimson/30" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[1.08fr_0.92fr] md:items-center md:py-24">
          <div>
            <span className="chip">
              <Sparkles size={12} />
              {status?.episode || 'Episode 18 — Renewal'}
            </span>

            <h1 className="mt-5 font-display text-5xl font-bold leading-none text-gold-soft md:text-[64px]">
              MIDGARD
            </h1>
            <p className="mt-3 font-display text-lg tracking-[0.34em] text-mist md:text-xl">
              RAGNAROK ONLINE
            </p>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-mist">
              เซิร์ฟเวอร์ไทยอัตรา 50x ที่คงกลิ่นอาย RO ต้นฉบับไว้ครบ เปิดตลาดเสรี
              บาลานซ์คลาสให้ทุกสายมีที่ยืน และมีกิลด์วอร์ให้ชิงปราสาททุกสัปดาห์
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn btn-gold">
                สมัครสมาชิกฟรี
                <ArrowRight size={16} />
              </Link>
              <Link to="/downloads" className="btn btn-ghost">
                ดาวน์โหลดเกม
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-mist">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                ผู้เล่นออนไลน์{' '}
                <strong className="font-display text-base text-gold-soft">
                  {formatNumber(status?.onlinePlayers)}
                </strong>
              </span>
              <span className="flex items-center gap-2">
                <Radio size={14} className="text-gold/80" />
                {status?.channels ?? '—'} แชนเนล
              </span>
              <span className="flex items-center gap-2">
                <Users size={14} className="text-gold/80" />
                เปิดให้บริการตั้งแต่ {formatDate(status?.uptimeSince)}
              </span>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold/80">อัตราเซิร์ฟเวอร์</p>
              <span className="chip">TH · Permanent</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stat label="Base EXP" value={`${rates.base}x`} hint="เลเวลฐาน" />
              <Stat label="Job EXP" value={`${rates.job}x`} hint="เลเวลอาชีพ" />
              <Stat label="Drop Rate" value={`${rates.drop}x`} hint="ไอเทมทั่วไป" />
              <Stat label="Card Rate" value={`${rates.card}x`} hint="การ์ดมอนสเตอร์" />
            </div>
            <div className="gold-rule my-5" />
            <ul className="space-y-2.5 text-sm text-mist">
              <li className="flex items-center gap-2">
                <BookOpen size={14} className="text-gold/80" /> เปิดทุก Episode ถึง Renewal
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-gold/80" /> ไม่มี cash shop แบบ pay-to-win
              </li>
              <li className="flex items-center gap-2">
                <Users size={14} className="text-gold/80" /> รองรับผู้เล่นพร้อมกัน 3,000 คน
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading
          eyebrow="จุดเด่น"
          title="สิ่งที่ทำให้ Midgard ต่าง"
          description="ทุกฟีเจอร์ออกแบบให้ผู้เล่นใหม่เล่นได้ทันที และไม่ทิ้งผู้เล่นระยะยาว"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="card card-hover p-5">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                <feature.icon size={18} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-gold-soft">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <SectionHeading
          eyebrow="ประกาศ"
          title="ข่าวสารล่าสุด"
          description="อัปเดตแพตช์ กิจกรรม และประกาศจากทีมงาน"
          action={
            <Link to="/downloads" className="btn btn-ghost !py-2 text-sm">
              ดูแพตโน้ต
            </Link>
          }
        />

        {loading ? (
          <Loading label="กำลังโหลดข่าวสาร…" />
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {news.slice(0, 3).map((entry) => (
              <article key={entry.id} className="card card-hover flex flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="chip">{entry.category}</span>
                  <span className="text-[11px] text-mist/80">{formatDate(entry.published_at)}</span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold leading-snug text-gold-soft">
                  {entry.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{entry.excerpt}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card relative overflow-hidden p-8 md:p-10">
          <div className="rune-glow pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-gold-soft">พร้อมออกเดินทางแล้วหรือยัง</h2>
              <p className="mt-2 max-w-xl text-sm text-mist">
                สมัครบัญชีฟรี สร้างตัวละคร แล้วรับ Angel Wing สำหรับผู้เล่นใหม่ภายใน 5 นาที
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register" className="btn btn-gold">
                เริ่มเล่นเลย
              </Link>
              <Link to="/rankings" className="btn btn-ghost">
                ดูอันดับผู้เล่น
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
