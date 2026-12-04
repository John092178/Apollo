import type { FastifyReply, FastifyRequest } from "fastify"

export function notFound(request: FastifyRequest, reply: FastifyReply) {
  return reply.code(404).send({
    error: {
      code: "ROUTE_NOT_FOUND",
      message: `Cannot ${request.method} ${request.url}`,
    },
  })
}
