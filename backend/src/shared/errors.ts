export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export const errors = {
  badRequest: (message = "Bad request") =>
    new ApiError(400, "BAD_REQUEST", message),
  unauthorized: (message = "Authentication required") =>
    new ApiError(401, "UNAUTHORIZED", message),
  forbidden: (message = "You do not have access to this resource") =>
    new ApiError(403, "FORBIDDEN", message),
  notFound: (message = "Resource not found") =>
    new ApiError(404, "NOT_FOUND", message),
  conflict: (message = "Resource already exists") =>
    new ApiError(409, "CONFLICT", message),
  notImplemented: (message = "This endpoint is not implemented yet") =>
    new ApiError(501, "NOT_IMPLEMENTED", message),
  databaseNotConfigured: () =>
    new ApiError(
      503,
      "DATABASE_NOT_CONFIGURED",
      "DATABASE_URL is not configured",
    ),
}
