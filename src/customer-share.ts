export interface CustomerShare {
  id: string
  shopId: string
  token: string
  customerName: string | null
  customerPhone: string | null
  customerEmail: string | null
  expiresAt: string | null
  viewedAt: string | null
  createdAt: string
}
