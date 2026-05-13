export interface WheelSku {
  id: string
  slug: string
  brand: string
  modelName: string
  size: string
  finish: string
  imageUrl: string
  msrpCents: number
  descriptionText: string
}

export interface WheelSkuListItem {
  id: string
  slug: string
  brand: string
  modelName: string
  finish: string
  imageUrl: string
}

export interface WheelListResponse {
  wheels: WheelSkuListItem[]
  brands: string[]
}
