import cors from "@fastify/cors"
import Fastify from "fastify"
import { env } from "./config/env"
import { errorHandler } from "./middleware/error-handler"
import { notFound } from "./middleware/not-found"
import { registerRoutes } from "./routes"

export function buildApp() {
  const app = Fastify({
    logger: {
      level: env.isProduction ? "info" : "debug",
    },
  })

  app.register(cors, {
    origin: env.CORS_ORIGIN,
  })

  app.setErrorHandler(errorHandler)
  app.setNotFoundHandler(notFound)

  app.get("/health", async () => ({
    status: "ok",
    service: "apollo-api",
    environment: env.NODE_ENV,
  }))

  app.register(registerRoutes, { prefix: env.API_PREFIX })

  return app
}
