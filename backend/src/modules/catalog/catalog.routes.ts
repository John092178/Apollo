import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { paginationQuerySchema, paginate } from "../../shared/pagination"
import { errors } from "../../shared/errors"
import { getTrack, listAlbums, listGenres, listMixes, listTracks } from "./catalog.service"

export const catalogRoutes: FastifyPluginAsync = async (app) => {
  app.get("/tracks", async (request) => {
    const query = paginationQuerySchema.parse(request.query)
    return paginate(listTracks(), query)
  })

  app.get("/tracks/:id", async (request) => {
    const { id } = z.object({ id: z.string().min(1) }).parse(request.params)
    const track = getTrack(id)

    if (!track) throw errors.notFound("Track not found")

    return { data: track }
  })

  app.get("/genres", async () => {
    return { data: listGenres() }
  })

  app.get("/mixes", async () => {
    return { data: listMixes() }
  })

  app.get("/albums", async () => {
    return { data: listAlbums() }
  })
}
