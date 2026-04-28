import { Map } from 'lucide-react'

export function Trips() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <Map className="h-12 w-12 text-gray-300 dark:text-gray-600" />
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Trips</h1>
      <p className="text-gray-500 dark:text-gray-400">Coming soon — mehrtägige Touren planen.</p>
    </div>
  )
}
