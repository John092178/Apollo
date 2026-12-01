import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { errors } from "../../shared/errors"
import { getStreamUrl } from "./streaming.service"

const idParams = z.object({ id: z.string().min(1) })

export const streamingRoutes: FastifyPluginAsync = async (app) => {
  app.get("/:id", async (request) => {
    const { id } = idParams.parse(request.params)
    const stream = getStreamUrl(id)

    if (!stream) throw errors.notFound("Track not found")

    return { data: stream }
  })
}
