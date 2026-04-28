import { useState } from 'react'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import type { Session, Bike, Spot } from '../types'
import { storageGet, storageAdd, storageUpdate, storageDelete } from '../storage/localStorage'
import { DataTable } from '../components/DataTable'
import { SessionForm } from '../components/SessionForm'
import { Button } from '../components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog'

export function Sessions() {
  const [sessions, setSessions] = useState<Session[]>(() =>
    storageGet<Session>('sessions').sort((a, b) => b.date.localeCompare(a.date)),
  )
  const [editing, setEditing] = useState<Session | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const bikes = storageGet<Bike>('bikes')
  const spots = storageGet<Spot>('spots')
  const bikeMap = Object.fromEntries(bikes.map((b) => [b.id, b.name]))
  const spotMap = Object.fromEntries(spots.map((s) => [s.id, s.name]))

  function refresh() {
    setSessions(
      storageGet<Session>('sessions').sort((a, b) => b.date.localeCompare(a.date)),
    )
  }

  function handleSave(session: Session) {
    if (editing) {
      storageUpdate<Session>('sessions', session)
    } else {
      storageAdd<Session>('sessions', session)
    }
    refresh()
    setDialogOpen(false)
    setEditing(null)
  }

  function handleEdit(session: Session) {
    setEditing(session)
    setDialogOpen(true)
  }

  function handleDelete(session: Session) {
    storageDelete<Session>('sessions', session.id)
    refresh()
  }

  function handleOpenChange(open: boolean) {
    setDialogOpen(open)
    if (!open) setEditing(null)
  }

  const columns = [
    {
      header: 'Datum',
      accessor: (s: Session) =>
        format(new Date(s.date), 'd. MMM yyyy', { locale: de }),
    },
    { header: 'Bike', accessor: (s: Session) => bikeMap[s.bikeId] ?? '–' },
    { header: 'Spot', accessor: (s: Session) => spotMap[s.spotId] ?? '–' },
    { header: 'Dauer', accessor: (s: Session) => `${s.durationMin} min` },
    { header: 'Distanz', accessor: (s: Session) => s.distanceKm ? `${s.distanceKm} km` : '–' },
    {
      header: 'Ratings',
      accessor: (s: Session) => (
        <span className="text-xs text-gray-500 dark:text-gray-400">
          F:{s.ratingFun} Z:{s.ratingCondition} K:{s.ratingComfort} G:{s.ratingOverall}
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Sessions</h1>
        <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(null)} disabled={bikes.length === 0 || spots.length === 0}>
              Neue Session
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle>{editing ? 'Session bearbeiten' : 'Neue Session'}</DialogTitle>
            </DialogHeader>
            <SessionForm
              initial={editing ?? undefined}
              bikes={bikes}
              spots={spots}
              onSave={handleSave}
              onCancel={() => handleOpenChange(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
      {bikes.length === 0 || spots.length === 0 ? (
        <p className="text-sm text-amber-600 dark:text-amber-400">
          Du brauchst mindestens 1 Bike und 1 Spot um Sessions zu erfassen.
        </p>
      ) : null}
      <DataTable columns={columns} data={sessions} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}
