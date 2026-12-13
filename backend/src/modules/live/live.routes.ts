import type { FastifyPluginAsync } from "fastify"
import { getLiveTracks } from "./live.service"

export const liveRoutes: FastifyPluginAsync = async (app) => {
  app.get("/tracks", async () => {
    return { data: await getLiveTracks() }
  })
}
