import pg from 'pg'

const { Pool } = pg

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://midgard:midgard_dev_pw@localhost:5432/midgard',
  max: 10,
})

export const query = (text, params) => pool.query(text, params)

/** Postgres is often a few seconds behind the app container on a cold boot. */
export async function waitForDb(retries = 40, delayMs = 1000) {
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      await pool.query('SELECT 1')
      return
    } catch (error) {
      if (attempt === retries) throw error
      await new Promise((resolve) => setTimeout(resolve, delayMs))
    }
  }
}
