import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { searchEverything } from "./search.service"

const querySchema = z.object({
  q: z.string().default(""),
})

export const searchRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async (request) => {
    const { q } = querySchema.parse(request.query)

    return {
      data: searchEverything(q),
      meta: { query: q },
    }
  })
}
