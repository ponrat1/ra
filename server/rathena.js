import mysql from 'mysql2/promise'

/**
 * Connection to the rAthena game database (MariaDB, Compose service `ro-db`).
 *
 * The defaults are the local credentials the Compose file creates for `ro-db`
 * (the same ones in `ragnarok/conf/import/inter_conf.txt`); each value can be
 * overridden with an environment variable.
 */
const config = {
  host: process.env.RATHENA_DB_HOST || 'ro-db',
  port: Number(process.env.RATHENA_DB_PORT || 3306),
  user: process.env.RATHENA_DB_USER || 'ragnarok',
  password: process.env.RATHENA_DB_PASSWORD || 'ragnarok_pw',
  database: process.env.RATHENA_DB_NAME || 'ragnarok',
  connectionLimit: 4,
  connectTimeout: 5000,
}

let pool = null

function gameDb() {
  if (!pool) pool = mysql.createPool(config)
  return pool
}

/**
 * rAthena keeps the game password in plain text (`use_MD5_passwords: no`) and the
 * login packet carries at most 24 characters, so longer web passwords are cut here.
 */
export const GAME_PASSWORD_LENGTH = 24

/**
 * Create the matching rAthena account so a website signup can enter the game with
 * the same username and password.
 *
 * An existing game account with the same userid is never modified: the row is left
 * untouched and `created` is false, so a website signup cannot take over an account.
 */
export async function createGameAccount({ username, password, email }) {
  const [existing] = await gameDb().execute(
    'SELECT account_id FROM login WHERE userid = ? LIMIT 1',
    [username],
  )
  if (existing.length > 0) {
    return { created: false, accountId: existing[0].account_id }
  }

  const [result] = await gameDb().execute(
    'INSERT INTO login (userid, user_pass, sex, email, state) VALUES (?, ?, ?, ?, 0)',
    [username, password.slice(0, GAME_PASSWORD_LENGTH), 'M', email.slice(0, 39)],
  )
  return { created: true, accountId: result.insertId }
}
