import { useState } from 'react'
import type { Bike } from '../types'
import { storageGet, storageAdd, storageUpdate, storageDelete } from '../storage/localStorage'
import { DataTable } from '../components/DataTable'
import { BikeForm } from '../components/BikeForm'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog'

export function Bikes() {
  const [bikes, setBikes] = useState<Bike[]>(() => storageGet<Bike>('bikes'))
  const [editing, setEditing] = useState<Bike | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  function refresh() {
    setBikes(storageGet<Bike>('bikes'))
  }

  function handleSave(bike: Bike) {
    if (editing) {
      storageUpdate<Bike>('bikes', bike)
    } else {
      storageAdd<Bike>('bikes', bike)
    }
    refresh()
    setDialogOpen(false)
    setEditing(null)
  }

  function handleEdit(bike: Bike) {
    setEditing(bike)
    setDialogOpen(true)
  }

  function handleDelete(bike: Bike) {
    storageDelete<Bike>('bikes', bike.id)
    refresh()
  }

  function handleOpenChange(open: boolean) {
    setDialogOpen(open)
    if (!open) setEditing(null)
  }

  const columns = [
    { header: 'Name', accessor: (b: Bike) => <span className="font-medium">{b.name}</span> },
    { header: 'Marke', accessor: (b: Bike) => b.brand },
    { header: 'Modell', accessor: (b: Bike) => b.model },
    { header: 'Jahr', accessor: (b: Bike) => b.year },
    { header: 'Typ', accessor: (b: Bike) => <Badge variant="secondary">{b.type}</Badge> },
    { header: 'Notizen', accessor: (b: Bike) => b.notes || '–' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Bikes</h1>
        <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditing(null)}>Neues Bike</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? 'Bike bearbeiten' : 'Neues Bike'}</DialogTitle>
            </DialogHeader>
            <BikeForm
              initial={editing ?? undefined}
              onSave={handleSave}
              onCancel={() => handleOpenChange(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
      <DataTable columns={columns} data={bikes} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  )
}
