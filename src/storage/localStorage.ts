const PREFIX = 'bike-decisions:'

export function storageGet<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as T[]) : []
  } catch {
    return []
  }
}

export function storageSet<T>(key: string, items: T[]): void {
  localStorage.setItem(PREFIX + key, JSON.stringify(items))
}

export function storageAdd<T extends { id: string }>(key: string, item: T): void {
  const items = storageGet<T>(key)
  storageSet(key, [...items, item])
}

export function storageUpdate<T extends { id: string }>(key: string, updated: T): void {
  const items = storageGet<T>(key)
  storageSet(
    key,
    items.map((i) => (i.id === updated.id ? updated : i)),
  )
}

export function storageDelete<T extends { id: string }>(key: string, id: string): void {
  const items = storageGet<T>(key)
  storageSet(
    key,
    items.filter((i) => i.id !== id),
  )
}
