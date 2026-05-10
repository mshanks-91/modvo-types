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
