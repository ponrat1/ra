import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'
import { Alert } from '../components/ui.jsx'
import AuthShell, { AuthFooterLink } from '../components/AuthShell.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')

    if (!/^[A-Za-z0-9_]{4,16}$/.test(form.username.trim())) {
      setError('ชื่อผู้ใช้ต้องเป็นตัวอักษรอังกฤษ ตัวเลข หรือ _ ความยาว 4-16 ตัว')
      return
    }
    if (form.password.length < 8) {
      setError('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร')
      return
    }
    if (form.password !== form.confirm) {
      setError('รหัสผ่านทั้งสองช่องไม่ตรงกัน')
      return
    }

    setBusy(true)
    try {
      await register({
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      navigate('/account')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title="สมัครสมาชิก"
      subtitle="บัญชีเดียวใช้ได้ทั้งเว็บและในเกม"
      footer={<AuthFooterLink text="มีบัญชีอยู่แล้ว?" to="/login" label="เข้าสู่ระบบ" />}
    >
      <form className="space-y-4" onSubmit={submit}>
        <div>
          <label className="mb-1.5 block text-xs text-mist" htmlFor="username">
            ชื่อผู้ใช้
          </label>
          <input
            id="username"
            className="field"
            autoComplete="username"
            value={form.username}
            onChange={update('username')}
            placeholder="4-16 ตัวอักษร a-z 0-9 _"
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-mist" htmlFor="email">
            อีเมล
          </label>
          <input
            id="email"
            type="email"
            className="field"
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-mist" htmlFor="password">
              รหัสผ่าน
            </label>
            <input
              id="password"
              type="password"
              className="field"
              autoComplete="new-password"
              value={form.password}
              onChange={update('password')}
              placeholder="อย่างน้อย 8 ตัวอักษร"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-mist" htmlFor="confirm">
              ยืนยันรหัสผ่าน
            </label>
            <input
              id="confirm"
              type="password"
              className="field"
              autoComplete="new-password"
              value={form.confirm}
              onChange={update('confirm')}
              placeholder="พิมพ์อีกครั้ง"
              required
            />
          </div>
        </div>
        <Alert>{error}</Alert>
        <button type="submit" className="btn btn-gold w-full" disabled={busy}>
          <UserPlus size={16} />
          {busy ? 'กำลังสร้างบัญชี…' : 'สร้างบัญชี'}
        </button>
        <p className="text-center text-[11px] leading-relaxed text-mist/70">
          การสมัครถือว่ายอมรับกฎของเซิร์ฟเวอร์ ห้ามใช้โปรแกรมช่วยเล่นทุกชนิด
        </p>
      </form>
    </AuthShell>
  )
}
