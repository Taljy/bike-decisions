import { useState } from 'react'
import type { Spot } from '../types'
import { storageGet, storageAdd, storageUpdate, storageDelete } from '../storage/localStorage'
import { DataTable } from '../components/DataTable'
import { SpotForm } from '../components/SpotForm'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog'

const DIFFICULTY_COLOR: Record<string, 'default' | 'secondary' | 'outline'> = {
  Easy: 'default',
  Medium: 'secondary',
  Hard: 'outline',
  Expert: 'outline',
}

export function Spots() {
  const [spots, setSpots] = useState<Spot[]>(() => storageGet<Spot>('spots'))
  const [editing, setEditing] = useState<Spot | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  function refresh() {
    setSpots(storageGet<Spot>('spots'))
  }

  function handleSave(spot: Spot) {
    if (editing) {
      storageUpdate<Spot>('spots', spot)
    } else {
      storageAdd<Spot>('spots', spot)
    }
    refresh()
    setDialogOpen(false)
    setEditing(null)
  }

  function handleEdit(spot: Spot) {
    setEditing(spot)
    setDialogOpen(true)
  }

  function handleDelete(spot: Spot) {
    storageDelete<Spot>('spots', spot.id)
    refresh()
  }

  function handleOpenChange(open: boolean) {
    setDialogOpen(open)
    if (!open) setEditing(null)
  }

  const columns = [
    { header: 'Name', accessor: (s: Spot) => <span className="font-medium">{s.name}</span> },
    { header: 'Ort', accessor: (s: Spot) => s.location },
    {
      header: 'Schwierigkeit',
      accessor: (s: Spot) => (
        <Badge variant={DIFFICULTY_COLOR[s.difficulty] ?? 'secondary'}>{s.difficulty}</Badge>
      ),
    },
    { header: 'Untergrund', accessor: (s: Spot) => <Badge variant="secondary">{s.surface}</Badge> },
    { header: 'Notizen', accessor: (s: Spot) => s.notes || '–' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Spots</h1>
        <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(null)}>Neuer Spot</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? 'Spot bearbeiten' : 'Neuer Spot'}</DialogTitle>
            </DialogHeader>
            <SpotForm
              initial={editing ?? undefined}
              onSave={handleSave}
              onCancel={() => handleOpenChange(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
      <DataTable columns={columns} data={spots} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}
