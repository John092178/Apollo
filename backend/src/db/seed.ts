import { readFileSync } from "node:fs"
import path from "node:path"
import { closePool, getPool } from "./client"

async function seed() {
  const sqlPath = path.resolve(process.cwd(), "db", "seed.sql")
  const sql = readFileSync(sqlPath, "utf8")
  const pool = getPool()

  await pool.query(sql)
  console.log("Apollo seed complete")
}

seed()
  .then(async () => {
    await closePool()
  })
  .catch(async (error) => {
    console.error(error)
    await closePool()
    process.exit(1)
  })
