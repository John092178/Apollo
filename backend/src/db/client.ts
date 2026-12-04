import { Pool } from "pg"
import { env } from "../config/env"
import { errors } from "../shared/errors"

let pool: Pool | null = null

export function getPool(): Pool {
  if (!env.DATABASE_URL) throw errors.databaseNotConfigured()

  if (!pool) {
    pool = new Pool({
      connectionString: env.DATABASE_URL,
      max: 10,
    })
  }

  return pool
}

export async function closePool(): Promise<void> {
  if (!pool) return

  await pool.end()
  pool = null
}
