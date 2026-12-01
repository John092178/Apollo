import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { errors } from "../../shared/errors"
import {
  getLikedTracks,
  getRecentlyPlayed,
  likeTrack,
  recordPlay,
  unlikeTrack,
} from "./library.service"

const idParams = z.object({ id: z.string().min(1) })

export const libraryRoutes: FastifyPluginAsync = async (app) => {
  app.get("/liked", async () => {
    return { data: getLikedTracks() }
  })

  app.put("/liked/:id", async (request) => {
    const { id } = idParams.parse(request.params)

    if (!likeTrack(id)) throw errors.notFound("Track not found")

    return { data: { id, liked: true } }
  })

  app.delete("/liked/:id", async (request) => {
    const { id } = idParams.parse(request.params)

    if (!unlikeTrack(id)) throw errors.notFound("Liked track not found")

    return { data: { id, liked: false } }
  })

  app.get("/recent", async () => {
    return { data: getRecentlyPlayed() }
  })

  app.post("/recent/:id", async (request) => {
    const { id } = idParams.parse(request.params)

    if (!recordPlay(id)) throw errors.notFound("Track not found")

    return { data: { id, recorded: true } }
  })
}
