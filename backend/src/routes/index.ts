import type { FastifyInstance } from "fastify"
import { authRoutes } from "../modules/auth/auth.routes"
import { catalogRoutes } from "../modules/catalog/catalog.routes"
import { libraryRoutes } from "../modules/library/library.routes"
import { liveRoutes } from "../modules/live/live.routes"
import { playlistRoutes } from "../modules/playlists/playlists.routes"
import { searchRoutes } from "../modules/search/search.routes"
import { streamingRoutes } from "../modules/streaming/streaming.routes"

export async function registerRoutes(app: FastifyInstance) {
  await app.register(authRoutes, { prefix: "/auth" })
  await app.register(catalogRoutes, { prefix: "/catalog" })
  await app.register(libraryRoutes, { prefix: "/library" })
  await app.register(liveRoutes, { prefix: "/live" })
  await app.register(playlistRoutes, { prefix: "/playlists" })
  await app.register(searchRoutes, { prefix: "/search" })
  await app.register(streamingRoutes, { prefix: "/stream" })
}
