export const CarStatus = {
  AVAILABLE: 'available',
  SOLD: 'sold',
  IN_TRANSIT: 'in_transit',
} as const

export type CarStatus = (typeof CarStatus)[keyof typeof CarStatus]
