import dotenv from "dotenv"
import { z } from "zod"

dotenv.config()

const schema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().int().positive().default(4000),
  API_PREFIX: z.string().startsWith("/").default("/api"),
  CORS_ORIGIN: z.string().default("http://localhost:8443"),
  JWT_SECRET: z.string().min(1).default("dev-only-secret"),
  DATABASE_URL: z.string().optional(),
  S3_BUCKET: z.string().optional(),
  S3_REGION: z.string().default("us-east-1"),
})

const parsed = schema.parse(process.env)

export const env = {
  ...parsed,
  isProduction: parsed.NODE_ENV === "production",
}
