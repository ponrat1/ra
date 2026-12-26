import { Router } from 'express'
import { query } from '../db.js'
import { requireAuth } from '../lib/auth.js'
import { JOB_CLASSES } from '../lib/classes.js'

const router = Router()

const CHARACTER_NAME_RE = /^[A-Za-z0-9]{4,24}$/

router.get('/status', async (req, res, next) => {
  try {
    const result = await query(
      'SELECT online_players, channels, uptime_since FROM server_status WHERE id = 1',
    )
    const status = result.rows[0] || { online_players: 0, channels: 1, uptime_since: null }
    const rates = { base: 50, job: 50, drop: 3, card: 1.5 }
    res.json({
      onlinePlayers: status.online_players,
      channels: status.channels,
      uptimeSince: status.uptime_since,
      rates,
      episode: 'Episode 18 — Renewal',
    })
  } catch (error) {
    next(error)
  }
})

router.get('/news', async (req, res, next) => {
  try {
    const result = await query(
      `SELECT id, title, category, excerpt, body, published_at
         FROM news
        ORDER BY published_at DESC
        LIMIT 10`,
    )
    res.json({ news: result.rows })
  } catch (error) {
    next(error)
  }
})

router.get('/rankings', async (req, res, next) => {
  try {
    const search = String(req.query.q || '').trim()
    const job = String(req.query.job || '').trim()

    const params = []
    const filters = []
    if (search) {
      params.push(`%${search}%`)
      filters.push(`(name ILIKE $${params.length} OR guild ILIKE $${params.length})`)
    }
    if (job) {
      params.push(job)
      filters.push(`job_class = $${params.length}`)
    }

    const result = await query(
      `SELECT name, job_class, base_level, job_level, guild, zeny
         FROM characters
        ${filters.length ? `WHERE ${filters.join(' AND ')}` : ''}
        ORDER BY base_level DESC, job_level DESC, name ASC
        LIMIT 50`,
      params,
    )

    res.json({ characters: result.rows, jobs: JOB_CLASSES })
  } catch (error) {
    next(error)
  }
})

router.get('/items', async (req, res, next) => {
  try {
    const search = String(req.query.q || '').trim()
    const type = String(req.query.type || '').trim()

    const params = []
    const filters = []
    if (search) {
      params.push(`%${search}%`)
      filters.push(`(name ILIKE $${params.length} OR description ILIKE $${params.length})`)
    }
    if (type) {
      params.push(type)
      filters.push(`type = $${params.length}`)
    }

    const result = await query(
      `SELECT item_id, name, type, subtype, description, price, weight
         FROM items
        ${filters.length ? `WHERE ${filters.join(' AND ')}` : ''}
        ORDER BY name ASC`,
      params,
    )
    const types = await query('SELECT DISTINCT type FROM items ORDER BY type')

    res.json({ items: result.rows, types: types.rows.map((row) => row.type) })
  } catch (error) {
    next(error)
  }
})

router.get('/monsters', async (req, res, next) => {
  try {
    const search = String(req.query.q || '').trim()
    const params = []
    const filters = []
    if (search) {
      params.push(`%${search}%`)
      filters.push(`name ILIKE $${params.length}`)
    }

    const result = await query(
      `SELECT monster_id, name, level, hp, race, element, exp, job_exp, is_boss
         FROM monsters
        ${filters.length ? `WHERE ${filters.join(' AND ')}` : ''}
        ORDER BY level ASC, name ASC`,
      params,
    )
    res.json({ monsters: result.rows })
  } catch (error) {
    next(error)
  }
})

router.get('/classes', (req, res) => {
  res.json({ classes: JOB_CLASSES })
})

router.post('/characters', requireAuth, async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim()
    const jobClass = String(req.body?.job_class || '').trim()

    if (!CHARACTER_NAME_RE.test(name)) {
      return res.status(400).json({ error: 'ชื่อตัวละครต้องเป็นตัวอักษรอังกฤษหรือตัวเลข 4-24 ตัว' })
    }
    if (!JOB_CLASSES.includes(jobClass)) {
      return res.status(400).json({ error: 'กรุณาเลือกอาชีพจากรายการที่กำหนด' })
    }

    const inserted = await query(
      `INSERT INTO characters (account_id, name, job_class)
       VALUES ($1, $2, $3)
       RETURNING id, name, job_class, base_level, job_level, guild, zeny`,
      [req.account.id, name, jobClass],
    )
    return res.status(201).json({ character: inserted.rows[0] })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'ชื่อตัวละครนี้ถูกใช้งานแล้ว' })
    }
    return next(error)
  }
})

export default router
