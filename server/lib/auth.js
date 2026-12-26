import jwt from 'jsonwebtoken'

export const COOKIE_NAME = 'midgard_token'

const SECRET = process.env.JWT_SECRET

if (!SECRET) {
  console.error('[auth] JWT_SECRET is missing — refusing to sign sessions with a guessable secret.')
  process.exit(1)
}

export function signToken(account) {
  return jwt.sign({ id: account.id, username: account.username }, SECRET, { expiresIn: '7d' })
}

export function setSessionCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
}

export function clearSessionCookie(res) {
  res.clearCookie(COOKIE_NAME, { path: '/' })
}

export function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME]
  if (!token) return res.status(401).json({ error: 'กรุณาเข้าสู่ระบบก่อน' })
  try {
    req.account = jwt.verify(token, SECRET)
    return next()
  } catch {
    return res.status(401).json({ error: 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่' })
  }
}
