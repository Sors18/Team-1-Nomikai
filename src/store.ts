import type { Item, Party, Person } from './types'

const KEYS = {
  people: 'nomikai.people',
  items: 'nomikai.items',
  party: 'nomikai.party',
}

const DEFAULT_PARTY: Party = { serviceFeePercent: 5, vatPercent: 10, status: 'draft' }

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export const loadPeople = (): Person[] => read<Person[]>(KEYS.people, [])
export const savePeople = (people: Person[]): void => write(KEYS.people, people)

export const loadItems = (): Item[] => read<Item[]>(KEYS.items, [])
export const saveItems = (items: Item[]): void => write(KEYS.items, items)

export const loadParty = (): Party => ({ ...DEFAULT_PARTY, ...read<Partial<Party>>(KEYS.party, {}) })
export const saveParty = (party: Party): void => write(KEYS.party, party)
