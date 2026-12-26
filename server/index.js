import express from 'express'
import cookieParser from 'cookie-parser'
import { waitForDb } from './db.js'
import { ensureSchema } from './schema.js'
import authRoutes from './routes/auth.js'
import gameRoutes from './routes/game.js'

const PORT = Number(process.env.PORT || 4000)

const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '64kb' }))
app.use(cookieParser())

app.use('/api/auth', authRoutes)
app.use('/api', gameRoutes)
app.use('/api', (req, res) => res.status(404).json({ error: 'ไม่พบเส้นทาง API นี้' }))

app.use((error, req, res, next) => {
  console.error('[api] unhandled error:', error)
  if (res.headersSent) return next(error)
  return res.status(500).json({ error: 'เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์' })
})

async function start() {
  await waitForDb()
  await ensureSchema()
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[api] Midgard API listening on 0.0.0.0:${PORT}`)
  })
}

start().catch((error) => {
  console.error('[api] failed to start:', error)
  process.exit(1)
})
