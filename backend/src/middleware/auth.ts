import type { FastifyRequest } from "fastify"
import { getUserFromToken } from "../modules/auth/auth.service"
import { errors } from "../shared/errors"

/**
 * Attach this to private routes once real auth is implemented:
 *
 *   app.get("/me", { preHandler: requireAuth }, handler)
 */
export async function requireAuth(request: FastifyRequest) {
  const token = request.headers.authorization?.replace(/^Bearer\s+/i, "")
  const user = getUserFromToken(token)

  if (!user) throw errors.unauthorized()

  return user
}
