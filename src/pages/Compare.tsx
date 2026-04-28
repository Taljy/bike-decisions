import { storageGet } from '../storage/localStorage'
import type { Bike, Session } from '../types'

interface BikeStats {
  bike: Bike
  count: number
  avgFun: number
  avgCondition: number
  avgComfort: number
  avgOverall: number
  totalMin: number
  totalKm: number
}

function avg(nums: number[]): number {
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}

function fmt(n: number): string {
  return n.toFixed(1)
}

export function Compare() {
  const bikes = storageGet<Bike>('bikes')
  const sessions = storageGet<Session>('sessions')

  const stats: BikeStats[] = bikes.map((bike) => {
    const bikeSessions = sessions.filter((s) => s.bikeId === bike.id)
    return {
      bike,
      count: bikeSessions.length,
      avgFun: avg(bikeSessions.map((s) => s.ratingFun)),
      avgCondition: avg(bikeSessions.map((s) => s.ratingCondition)),
      avgComfort: avg(bikeSessions.map((s) => s.ratingComfort)),
      avgOverall: avg(bikeSessions.map((s) => s.ratingOverall)),
      totalMin: bikeSessions.reduce((a, s) => a + s.durationMin, 0),
      totalKm: bikeSessions.reduce((a, s) => a + s.distanceKm, 0),
    }
  })

  const sorted = [...stats].sort((a, b) => b.avgOverall - a.avgOverall)

  function StarBar({ value }: { value: number }) {
    const pct = (value / 5) * 100
    return (
      <div className="flex items-center gap-2">
        <div className="h-2 w-20 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div className="h-full rounded-full bg-blue-500" style={{ width: `${pct}%` }} />
        </div>
        <span className="w-8 text-right text-xs tabular-nums">{value > 0 ? fmt(value) : '–'}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Bike-Vergleich</h1>

      {bikes.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">Noch keine Bikes erfasst.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                {['Bike', 'Sessions', 'Spaß', 'Zustand', 'Komfort', 'Gesamt', 'Zeit (h)', 'km'].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white dark:divide-gray-700 dark:bg-gray-900">
              {sorted.map((s) => (
                <tr key={s.bike.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {s.bike.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {s.bike.brand} {s.bike.model} · {s.bike.type}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{s.count}</td>
                  <td className="px-4 py-3">
                    <StarBar value={s.avgFun} />
                  </td>
                  <td className="px-4 py-3">
                    <StarBar value={s.avgCondition} />
                  </td>
                  <td className="px-4 py-3">
                    <StarBar value={s.avgComfort} />
                  </td>
                  <td className="px-4 py-3">
                    <StarBar value={s.avgOverall} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                    {s.count > 0 ? fmt(s.totalMin / 60) : '–'}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                    {s.count > 0 ? fmt(s.totalKm) : '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
