export type ShopStatus = 'active' | 'paused' | 'archived'

export interface Shop {
  id: string
  slug: string
  name: string
  logoUrl: string | null
  brandColor: string
  ownerEmail: string
  status: ShopStatus
  createdAt: string
  updatedAt: string
}
