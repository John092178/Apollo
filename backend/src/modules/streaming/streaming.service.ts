import { env } from "../../config/env"
import { getTrack } from "../catalog/catalog.service"

export type StreamResult = {
  trackId: string
  url: string | null
  expiresIn: number
  note?: string
}

export function getStreamUrl(trackId: string): StreamResult | null {
  const track = getTrack(trackId)
  if (!track) return null

  if (!env.S3_BUCKET) {
    return {
      trackId,
      url: null,
      expiresIn: 0,
      note: "Set S3_BUCKET to generate object-storage stream URLs",
    }
  }

  const key = track.storageKey ?? `tracks/${track.id}.m4a`

  return {
    trackId,
    url: `https://${env.S3_BUCKET}.s3.${env.S3_REGION}.amazonaws.com/${key}`,
    expiresIn: 3600,
  }
}
