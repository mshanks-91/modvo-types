export type RenderStatus = 'pending' | 'processing' | 'completed' | 'failed'
export type RenderWipStatus = 'draft' | 'review-needed' | 'approved' | 'archived' | null

export interface Render {
  id: string
  shopId: string
  vehicleId: string
  baseImageUrl: string
  status: RenderStatus
  wipStatus: RenderWipStatus
  processingTimeMs: number | null
  error: string | null
  createdAt: string
  completedAt: string | null
}

export type RenderOutputFormat = 'jpeg' | 'png' | 'webp'

export interface RenderOutput {
  id: string
  renderId: string
  outputUrl: string
  format: RenderOutputFormat
  sequence: number
  createdAt: string
}

export interface CreateRenderRequest {
  shopSlug: string
  vehicleId: string
  wheelSkuIds: string[]
  baseImageUrl?: string
}

export interface CreateRenderResponse {
  render: Render
  outputs: RenderOutput[]
}

/** Used by the Phase 0 smoke-test endpoint */
export interface TestRenderRequest {
  shopSlug: string
}

export interface TestRenderResponse {
  renderId: string
  outputUrl: string
  processingTimeMs: number
}

/** Phase 2 customer render request — single vehicle + single wheel, idempotent on the pair. */
export interface PublicRenderRequest {
  shopSlug: string
  vehicleId: string
  wheelSkuId: string
}

export interface PublicRenderResponse {
  renderId: string
  outputUrl: string
  vehicleId: string
  wheelSkuId: string
  processingTimeMs: number
  cached: boolean
}

/** GET /renders/:id — used by the share permalink page */
export interface RenderDetailResponse {
  renderId: string
  outputUrl: string
  vehicle: {
    id: string
    make: string
    modelName: string
    year: number
    baseImageUrl: string
  }
  wheel: {
    id: string
    brand: string
    modelName: string
    finish: string
    imageUrl: string
  }
  shop: {
    slug: string
    name: string
    brandColor: string
    logoUrl: string | null
  }
  createdAt: string
}
