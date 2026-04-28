import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { format } from 'date-fns'
import type { Session, Bike, Spot } from '../types'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

interface SessionFormProps {
  initial?: Session
  bikes: Bike[]
  spots: Spot[]
  onSave: (session: Session) => void
  onCancel: () => void
}

function RatingInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label} (1–5) *</Label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`h-9 w-9 rounded-md border text-sm font-medium transition-colors ${
              value === n
                ? 'border-blue-500 bg-blue-500 text-white'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}

export function SessionForm({ initial, bikes, spots, onSave, onCancel }: SessionFormProps) {
  const today = format(new Date(), 'yyyy-MM-dd')
  const [form, setForm] = useState<Omit<Session, 'id' | 'createdAt'>>({
    date: initial?.date ?? today,
    bikeId: initial?.bikeId ?? '',
    spotId: initial?.spotId ?? '',
    durationMin: initial?.durationMin ?? 60,
    distanceKm: initial?.distanceKm ?? 0,
    ratingFun: initial?.ratingFun ?? 3,
    ratingCondition: initial?.ratingCondition ?? 3,
    ratingComfort: initial?.ratingComfort ?? 3,
    ratingOverall: initial?.ratingOverall ?? 3,
    notes: initial?.notes ?? '',
  })

  function set<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [k]: v }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.bikeId || !form.spotId) return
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
          <Label htmlFor="date">Datum *</Label>
          <Input
            id="date"
            type="date"
            required
            value={form.date}
            onChange={(e) => set('date', e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Bike *</Label>
          <Select value={form.bikeId} onValueChange={(v) => set('bikeId', v)}>
            <SelectTrigger>
              <SelectValue placeholder="Bike wählen" />
            </SelectTrigger>
            <SelectContent>
              {bikes.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2 flex flex-col gap-1.5">
          <Label>Spot *</Label>
          <Select value={form.spotId} onValueChange={(v) => set('spotId', v)}>
            <SelectTrigger>
              <SelectValue placeholder="Spot wählen" />
            </SelectTrigger>
            <SelectContent>
              {spots.map((s) => (
                <SelectItem key={s.id} value={s.id}>
                  {s.name} – {s.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="duration">Dauer (min) *</Label>
          <Input
            id="duration"
            type="number"
            required
            min={1}
            value={form.durationMin}
            onChange={(e) => set('durationMin', Number(e.target.value))}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="distance">Distanz (km)</Label>
          <Input
            id="distance"
            type="number"
            min={0}
            step={0.1}
            value={form.distanceKm}
            onChange={(e) => set('distanceKm', Number(e.target.value))}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <RatingInput label="Spaß" value={form.ratingFun} onChange={(v) => set('ratingFun', v)} />
        <RatingInput
          label="Bike-Zustand"
          value={form.ratingCondition}
          onChange={(v) => set('ratingCondition', v)}
        />
        <RatingInput
          label="Komfort"
          value={form.ratingComfort}
          onChange={(v) => set('ratingComfort', v)}
        />
        <RatingInput
          label="Gesamt"
          value={form.ratingOverall}
          onChange={(v) => set('ratingOverall', v)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="notes">Notizen</Label>
        <Input id="notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Abbrechen
        </Button>
        <Button type="submit" disabled={!form.bikeId || !form.spotId}>
          {initial ? 'Speichern' : 'Session anlegen'}
        </Button>
      </div>
    </form>
  )
}
