import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { errors } from "../../shared/errors"
import { getUserFromToken } from "./auth.service"

export const authRoutes: FastifyPluginAsync = async (app) => {
  app.get("/me", async (request) => {
    const token = request.headers.authorization?.replace(/^Bearer\s+/i, "")
    const user = getUserFromToken(token)

    if (!user) throw errors.unauthorized()

    return { data: user }
  })

  app.post("/register", async () => {
    throw errors.notImplemented(
      "Registration will be implemented with PostgreSQL + password hashing",
    )
  })

  app.post("/login", async (request) => {
    z.object({
      email: z.string().email(),
      password: z.string().min(8),
    }).parse(request.body)

    throw errors.notImplemented(
      "Login will be implemented with signed JWTs",
    )
  })
}
