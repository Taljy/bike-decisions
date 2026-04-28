import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Bike, BikeType } from '../types'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

const BIKE_TYPES: BikeType[] = ['MTB', 'Road', 'Gravel', 'E-Bike', 'Other']

interface BikeFormProps {
  initial?: Bike
  onSave: (bike: Bike) => void
  onCancel: () => void
}

export function BikeForm({ initial, onSave, onCancel }: BikeFormProps) {
  const [form, setForm] = useState<Omit<Bike, 'id' | 'createdAt'>>({
    name: initial?.name ?? '',
    brand: initial?.brand ?? '',
    model: initial?.model ?? '',
    year: initial?.year ?? new Date().getFullYear(),
    type: initial?.type ?? 'MTB',
    notes: initial?.notes ?? '',
  })

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [k]: v }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave({
      id: initial?.id ?? uuidv4(),
      createdAt: initial?.createdAt ?? new Date().toISOString(),
      ...form,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name *</Label>
          <Input id="name" required value={form.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="brand">Marke *</Label>
          <Input id="brand" required value={form.brand} onChange={(e) => set('brand', e.target.value)} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="model">Modell *</Label>
          <Input id="model" required value={form.model} onChange={(e) => set('model', e.target.value)} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="year">Jahr *</Label>
          <Input
            id="year"
            type="number"
            required
            min={1990}
            max={2100}
            value={form.year}
            onChange={(e) => set('year', Number(e.target.value))}
          />
        </div>
        <div className="col-span-2 flex flex-col gap-1.5">
          <Label>Typ *</Label>
          <Select value={form.type} onValueChange={(v) => set('type', v as BikeType)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BIKE_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2 flex flex-col gap-1.5">
          <Label htmlFor="notes">Notizen</Label>
          <Input id="notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Abbrechen
        </Button>
        <Button type="submit">{initial ? 'Speichern' : 'Bike anlegen'}</Button>
      </div>
    </form>
  )
}
