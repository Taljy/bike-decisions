import { storageGet, storageSet } from './localStorage'
import type { BackupData, Bike, Spot, Session, Trip } from '../types'

export function exportBackup(): void {
  const data: BackupData = {
    bikes: storageGet<Bike>('bikes'),
    spots: storageGet<Spot>('spots'),
    sessions: storageGet<Session>('sessions'),
    trips: storageGet<Trip>('trips'),
    exportedAt: new Date().toISOString(),
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `bike-decisions-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importBackup(file: File): Promise<void> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as BackupData
        storageSet<Bike>('bikes', data.bikes ?? [])
        storageSet<Spot>('spots', data.spots ?? [])
        storageSet<Session>('sessions', data.sessions ?? [])
        storageSet<Trip>('trips', data.trips ?? [])
        resolve()
      } catch {
        reject(new Error('Ungültige Backup-Datei'))
      }
    }
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden'))
    reader.readAsText(file)
  })
}
