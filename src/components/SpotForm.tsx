import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Spot, Difficulty, Surface } from '../types'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard', 'Expert']
const SURFACES: Surface[] = ['Asphalt', 'Gravel', 'Trail', 'Mixed']

interface SpotFormProps {
  initial?: Spot
  onSave: (spot: Spot) => void
  onCancel: () => void
}

export function SpotForm({ initial, onSave, onCancel }: SpotFormProps) {
  const [form, setForm] = useState<Omit<Spot, 'id' | 'createdAt'>>({
    name: initial?.name ?? '',
    location: initial?.location ?? '',
    difficulty: initial?.difficulty ?? 'Medium',
    surface: initial?.surface ?? 'Trail',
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
          <Label htmlFor="location">Ort *</Label>
          <Input id="location" required value={form.location} onChange={(e) => set('location', e.target.value)} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Schwierigkeit *</Label>
          <Select value={form.difficulty} onValueChange={(v) => set('difficulty', v as Difficulty)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DIFFICULTIES.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Untergrund *</Label>
          <Select value={form.surface} onValueChange={(v) => set('surface', v as Surface)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SURFACES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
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
        <Button type="submit">{initial ? 'Speichern' : 'Spot anlegen'}</Button>
      </div>
    </form>
  )
}
