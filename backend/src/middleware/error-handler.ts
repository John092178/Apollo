import type { FastifyError, FastifyReply, FastifyRequest } from "fastify"
import { ZodError } from "zod"
import { ApiError } from "../shared/errors"

export function errorHandler(
  error: FastifyError | ZodError | Error,
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (error instanceof ApiError) {
    return reply.code(error.statusCode).send({
      error: {
        code: error.code,
        message: error.message,
      },
    })
  }

  if (error instanceof ZodError) {
    return reply.code(400).send({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid request",
        details: error.flatten(),
      },
    })
  }

  if (
    "statusCode" in error &&
    typeof error.statusCode === "number" &&
    error.statusCode >= 400 &&
    error.statusCode < 500
  ) {
    return reply.code(error.statusCode).send({
      error: {
        code:
          "code" in error && typeof error.code === "string"
            ? error.code
            : "REQUEST_ERROR",
        message: error.message,
      },
    })
  }

  request.log.error(error)
  return reply.code(500).send({
    error: {
      code: "INTERNAL_ERROR",
      message: "Internal server error",
    },
  })
}
