export type BikeType = 'MTB' | 'Road' | 'Gravel' | 'E-Bike' | 'Other'
export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Expert'
export type Surface = 'Asphalt' | 'Gravel' | 'Trail' | 'Mixed'

export interface Bike {
  id: string
  createdAt: string
  name: string
  brand: string
  model: string
  year: number
  type: BikeType
  notes: string
}

export interface Spot {
  id: string
  createdAt: string
  name: string
  location: string
  difficulty: Difficulty
  surface: Surface
  notes: string
}

export interface Session {
  id: string
  createdAt: string
  date: string
  bikeId: string
  spotId: string
  durationMin: number
  distanceKm: number
  ratingFun: number
  ratingCondition: number
  ratingComfort: number
  ratingOverall: number
  notes: string
}

export interface Trip {
  id: string
  createdAt: string
  name: string
  startDate: string
  endDate: string
  notes: string
}

export interface BackupData {
  bikes: Bike[]
  spots: Spot[]
  sessions: Session[]
  trips: Trip[]
  exportedAt: string
}
