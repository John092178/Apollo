import { buildApp } from "./app"
import { env } from "./config/env"
import { closePool } from "./db/client"

async function start() {
  const app = buildApp()

  await app.listen({
    host: env.HOST,
    port: env.PORT,
  })

  const shutdown = async (signal: string) => {
    app.log.info({ signal }, "shutting down")
    await app.close()
    await closePool()
    process.exit(0)
  }

  process.on("SIGINT", () => void shutdown("SIGINT"))
  process.on("SIGTERM", () => void shutdown("SIGTERM"))
}

start().catch((error) => {
  console.error(error)
  process.exit(1)
})
