import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import { Download, Upload } from 'lucide-react'
import { storageGet } from '../storage/localStorage'
import { exportBackup, importBackup } from '../storage/backup'
import type { Bike, Spot, Session } from '../types'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

export function Dashboard() {
  const bikes = storageGet<Bike>('bikes')
  const spots = storageGet<Spot>('spots')
  const sessions = storageGet<Session>('sessions')

  const recent = [...sessions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)

  const bikeMap = Object.fromEntries(bikes.map((b) => [b.id, b.name]))
  const spotMap = Object.fromEntries(spots.map((s) => [s.id, s.name]))

  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      await importBackup(file)
      alert('Import erfolgreich! Seite wird neu geladen.')
      window.location.reload()
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Fehler beim Import')
    }
  }

  const counts = [
    { label: 'Bikes', count: bikes.length, to: '/bikes' },
    { label: 'Spots', count: spots.length, to: '/spots' },
    { label: 'Sessions', count: sessions.length, to: '/sessions' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportBackup}>
            <Download className="h-4 w-4" />
            Backup exportieren
          </Button>
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4" />
            Backup importieren
          </Button>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {counts.map(({ label, count, to }) => (
          <Link key={label} to={to}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle>{label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">{count}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Letzte 5 Sessions
        </h2>
        {recent.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400">Noch keine Sessions erfasst.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  {['Datum', 'Bike', 'Spot', 'Gesamt'].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white dark:divide-gray-700 dark:bg-gray-900">
                {recent.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                      {format(new Date(s.date), 'd. MMM yyyy', { locale: de })}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                      {bikeMap[s.bikeId] ?? '–'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                      {spotMap[s.spotId] ?? '–'}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                      {s.ratingOverall}/5
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
