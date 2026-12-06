import type { User } from "../../shared/types"

// Demo user only. Replace with database lookup + password hashing/JWT signing.
export const demoUser: User = {
  id: "demo-user",
  name: "Alex Morgan",
  email: "alex@example.com",
}

/**
 * Placeholder token check.
 * A real implementation should verify a signed JWT using env.JWT_SECRET,
 * load the user from PostgreSQL, and return null when the token is invalid.
 */
export function getUserFromToken(token: string | undefined): User | null {
  if (!token) return null
  return demoUser
}
