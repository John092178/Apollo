import type { FastifyPluginAsync } from "fastify"
import { z } from "zod"
import { errors } from "../../shared/errors"
import {
  addTracksToPlaylist,
  createPlaylist,
  getPlaylist,
  getPlaylistWithTracks,
  listPlaylists,
  removeTrackFromPlaylist,
} from "./playlists.service"

const idParams = z.object({ id: z.string().min(1) })

const createBody = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
  ownerId: z.string().optional(),
  trackIds: z.array(z.string().min(1)).max(100).optional(),
})

const tracksBody = z.object({
  trackIds: z.array(z.string().min(1)).min(1).max(100),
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

  app.post("/:id/tracks", async (request) => {
    const { id } = idParams.parse(request.params)
    const { trackIds } = tracksBody.parse(request.body)
    const playlist = addTracksToPlaylist(id, trackIds)

    if (!playlist) throw errors.notFound("Playlist not found")

    return { data: getPlaylistWithTracks(id) }
  })

  app.delete("/:id/tracks/:trackId", async (request) => {
    const { id, trackId } = z
      .object({ id: z.string().min(1), trackId: z.string().min(1) })
      .parse(request.params)
    const playlist = removeTrackFromPlaylist(id, trackId)

    if (!playlist) throw errors.notFound("Playlist not found")

    return { data: getPlaylistWithTracks(id) }
  })

  app.get("/:id/exists", async (request) => {
    const { id } = idParams.parse(request.params)
    return { data: { id, exists: Boolean(getPlaylist(id)) } }
  })
}
