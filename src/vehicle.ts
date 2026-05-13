export type VehicleSegment =
  | 'overlanding'
  | 'jdm-tuner'
  | 'lifted-truck'
  | 'lowrider'
  | 'euro-luxury'
  | 'electric-suv'

export interface Vehicle {
  id: string
  slug: string
  make: string
  modelName: string
  year: number
  segment: VehicleSegment
  baseImageUrl: string
}

export interface VehicleListResponse {
  vehicles: Vehicle[]
}
