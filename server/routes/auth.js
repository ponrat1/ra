import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { query } from '../db.js'
import { signToken, setSessionCookie, clearSessionCookie, requireAuth } from '../lib/auth.js'
import { createGameAccount } from '../rathena.js'

const router = Router()

const USERNAME_RE = /^[A-Za-z0-9_]{4,16}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function publicAccount(row) {
  return { id: row.id, username: row.username, email: row.email, createdAt: row.created_at }
}

export async function accountWithCharacters(accountId) {
  const accountResult = await query(
    'SELECT id, username, email, created_at FROM accounts WHERE id = $1',
    [accountId],
  )
  const account = accountResult.rows[0]
  if (!account) return null

  const characterResult = await query(
    `SELECT id, name, job_class, base_level, job_level, guild, zeny
       FROM characters
      WHERE account_id = $1
      ORDER BY base_level DESC, id ASC`,
    [accountId],
  )

  return { ...publicAccount(account), characters: characterResult.rows }
}

router.post('/register', async (req, res, next) => {
  try {
    const username = String(req.body?.username || '').trim()
    const email = String(req.body?.email || '').trim().toLowerCase()
    const password = String(req.body?.password || '')

    if (!USERNAME_RE.test(username)) {
      return res.status(400).json({ error: 'ชื่อผู้ใช้ต้องเป็นตัวอักษรอังกฤษ ตัวเลข หรือ _ ความยาว 4-16 ตัว' })
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'รูปแบบอีเมลไม่ถูกต้อง' })
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const inserted = await query(
      `INSERT INTO accounts (username, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, email, created_at`,
      [username, email, passwordHash],
    )

    const account = inserted.rows[0]

    // Mirror the account into the rAthena database so the player can enter the game
    // with the same credentials right after signing up. A game-side problem must not
    // break the website signup, so it is logged instead of thrown.
    try {
      const gameAccount = await createGameAccount({ username, password, email })
      if (gameAccount.created) {
        console.log(`[api] rAthena account ${gameAccount.accountId} created for "${username}"`)
      } else {
        console.warn(`[api] rAthena userid "${username}" already exists (account ${gameAccount.accountId}), left untouched`)
      }
    } catch (error) {
      console.error(`[api] could not create the rAthena account for "${username}":`, error.message)
    }

    setSessionCookie(res, signToken(account))
    return res.status(201).json({
      account: { ...publicAccount(account), characters: [] },
    })
  } catch (error) {
    if (error.code === '23505') {
      const field = String(error.constraint || '').includes('email') ? 'อีเมล' : 'ชื่อผู้ใช้'
      return res.status(409).json({ error: `${field}นี้ถูกใช้งานแล้ว` })
    }
    return next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const username = String(req.body?.username || '').trim()
    const password = String(req.body?.password || '')

    const result = await query(
      'SELECT id, username, email, password_hash, created_at FROM accounts WHERE lower(username) = lower($1)',
      [username],
    )
    const account = result.rows[0]

    if (!account || !(await bcrypt.compare(password, account.password_hash))) {
      return res.status(401).json({ error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' })
    }

    setSessionCookie(res, signToken(account))
    return res.json({ account: await accountWithCharacters(account.id) })
  } catch (error) {
    return next(error)
  }
})

router.post('/logout', (req, res) => {
  clearSessionCookie(res)
  res.json({ ok: true })
})

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const account = await accountWithCharacters(req.account.id)
    if (!account) {
      clearSessionCookie(res)
      return res.status(401).json({ error: 'ไม่พบบัญชีนี้ในระบบ' })
    }
    return res.json({ account })
  } catch (error) {
    return next(error)
  }
})

export default router
