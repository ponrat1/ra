import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Sparkles, UserRound } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'
import { api, formatDate, formatNumber } from '../lib/api.js'
import { Alert, EmptyState, Loading, SectionHeading } from '../components/ui.jsx'

export default function Account() {
  const { me, loading, refresh, logout } = useAuth()
  const [classes, setClasses] = useState([])
  const [form, setForm] = useState({ name: '', job_class: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api('/classes')
      .then((data) => {
        setClasses(data.classes || [])
        setForm((prev) => ({ ...prev, job_class: prev.job_class || data.classes?.[0] || '' }))
      })
      .catch(() => setClasses([]))
  }, [])

  const createCharacter = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setBusy(true)
    try {
      const data = await api('/characters', {
        method: 'POST',
        body: JSON.stringify({ name: form.name.trim(), job_class: form.job_class }),
      })
      await refresh()
      setSuccess(`สร้างตัวละคร ${data.character.name} สำเร็จ เลเวล 1 พร้อมออกผจญภัย`)
      setForm((prev) => ({ ...prev, name: '' }))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Loading label="กำลังโหลดบัญชี…" />
      </div>
    )
  }

  if (!me) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
          <UserRound size={24} />
        </span>
        <h1 className="mt-5 text-2xl font-semibold text-gold-soft">ยังไม่ได้เข้าสู่ระบบ</h1>
        <p className="mt-2 text-sm text-mist">
          เข้าสู่ระบบเพื่อดูตัวละคร สร้างตัวละครใหม่ และจัดการบัญชีของคุณ
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/login" className="btn btn-gold">
            เข้าสู่ระบบ
          </Link>
          <Link to="/register" className="btn btn-ghost">
            สมัครสมาชิก
          </Link>
        </div>
      </div>
    )
  }

  const characters = me.characters || []

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading
        eyebrow="My Account"
        title="บัญชีของฉัน"
        description="จัดการข้อมูลบัญชีและตัวละครในเซิร์ฟเวอร์ Midgard"
        action={
          <button type="button" onClick={logout} className="btn btn-ghost !py-2 text-sm">
            ออกจากระบบ
          </button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="card h-fit p-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold/80">ข้อมูลบัญชี</p>
          <p className="mt-3 font-display text-2xl font-semibold text-gold-soft">{me.username}</p>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-mist">อีเมล</dt>
              <dd className="truncate text-[#efe8da]">{me.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">สมัครเมื่อ</dt>
              <dd className="text-[#efe8da]">{formatDate(me.createdAt)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-mist">จำนวนตัวละคร</dt>
              <dd className="text-[#efe8da]">{characters.length} / 9</dd>
            </div>
          </dl>
          <div className="gold-rule my-5" />
          <p className="flex items-start gap-2 text-xs leading-relaxed text-mist">
            <Sparkles size={14} className="mt-0.5 shrink-0 text-gold/80" />
            ใช้ชื่อผู้ใช้และรหัสผ่านชุดนี้เข้าสู่เกมผ่านตัวไคลเอนต์ Midgard RO ได้ทันที
          </p>
        </section>

        <section className="space-y-5">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gold-soft">ตัวละครของฉัน</h2>
            {characters.length === 0 ? (
              <div className="mt-4">
                <EmptyState>ยังไม่มีตัวละคร สร้างตัวละครแรกด้านล่างได้เลย</EmptyState>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ชื่อ</th>
                      <th>อาชีพ</th>
                      <th>Base Lv</th>
                      <th>Job Lv</th>
                      <th>กิลด์</th>
                      <th className="text-right">Zeny</th>
                    </tr>
                  </thead>
                  <tbody>
                    {characters.map((character) => (
                      <tr key={character.id}>
                        <td className="font-medium text-gold-soft">{character.name}</td>
                        <td className="text-mist">{character.job_class}</td>
                        <td className="text-mist">{character.base_level}</td>
                        <td className="text-mist">{character.job_level}</td>
                        <td className="text-mist">{character.guild || '—'}</td>
                        <td className="text-right tabular-nums text-mist">
                          {formatNumber(character.zeny)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <form className="card p-6" onSubmit={createCharacter}>
            <h2 className="text-lg font-semibold text-gold-soft">สร้างตัวละครใหม่</h2>
            <p className="mt-1 text-sm text-mist">
              ชื่อตัวละครต้องไม่ซ้ำกับผู้เล่นคนอื่น และใช้ได้เฉพาะตัวอักษรอังกฤษหรือตัวเลข 4-24 ตัว
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-mist" htmlFor="character-name">
                  ชื่อตัวละคร
                </label>
                <input
                  id="character-name"
                  className="field"
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  placeholder="เช่น Thor"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-mist" htmlFor="character-class">
                  อาชีพเริ่มต้น
                </label>
                <select
                  id="character-class"
                  className="field"
                  value={form.job_class}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, job_class: event.target.value }))
                  }
                  required
                >
                  {classes.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <Alert>{error}</Alert>
              <Alert tone="success">{success}</Alert>
              <button type="submit" className="btn btn-gold" disabled={busy}>
                <Plus size={16} />
                {busy ? 'กำลังสร้าง…' : 'สร้างตัวละคร'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}
