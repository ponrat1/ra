import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'
import { Alert } from '../components/ui.jsx'
import AuthShell, { AuthFooterLink } from '../components/AuthShell.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form.username.trim(), form.password)
      navigate('/account')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title="เข้าสู่ระบบ"
      subtitle="ใช้บัญชีเดียวกับเกม Midgard RO"
      footer={<AuthFooterLink text="ยังไม่มีบัญชี?" to="/register" label="สมัครสมาชิกฟรี" />}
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
            placeholder="username"
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-mist" htmlFor="password">
            รหัสผ่าน
          </label>
          <input
            id="password"
            type="password"
            className="field"
            autoComplete="current-password"
            value={form.password}
            onChange={update('password')}
            placeholder="••••••••"
            required
          />
        </div>
        <Alert>{error}</Alert>
        <button type="submit" className="btn btn-gold w-full" disabled={busy}>
          <LogIn size={16} />
          {busy ? 'กำลังเข้าสู่ระบบ…' : 'เข้าสู่ระบบ'}
        </button>
      </form>
    </AuthShell>
  )
}
