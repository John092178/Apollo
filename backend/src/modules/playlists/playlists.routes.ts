import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { errors } from "../../shared/errors"
import {
  createPlaylist,
  getPlaylist,
  getPlaylistWithTracks,
  listPlaylists,
} from "./playlists.service"

const idParams = z.object({ id: z.string().min(1) })

const createBody = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
  ownerId: z.string().optional(),
})

export const playlistRoutes: FastifyPluginAsync = async (app) => {
  app.get("/", async () => {
    return { data: listPlaylists() }
  })

  app.get("/:id", async (request) => {
    const { id } = idParams.parse(request.params)
    const playlist = getPlaylistWithTracks(id)

    if (!playlist) throw errors.notFound("Playlist not found")

    return { data: playlist }
  })

  app.post("/", async (request, reply) => {
    const input = createBody.parse(request.body)
    const playlist = createPlaylist(input)

    return reply.code(201).send({ data: playlist })
  })

  app.patch("/:id", async () => {
    throw errors.notImplemented(
      "Playlist updates will persist to PostgreSQL in the next phase",
    )
  })

  app.get("/:id/exists", async (request) => {
    const { id } = idParams.parse(request.params)
    return { data: { id, exists: Boolean(getPlaylist(id)) } }
  })
}
