export type ItemKind = 'alcohol' | 'normal'
export type PartyStatus = 'draft' | 'finalized'

export type Person = {
  id: string
  name: string
  drinksAlcohol: boolean
  paid: boolean
}

export type Item = {
  id: string
  name: string
  unitPrice: number
  quantity: number
  kind: ItemKind
  assigneeIds: string[]
}

export type Party = {
  serviceFeePercent: number
  vatPercent: number
  status: PartyStatus
}

export type PersonItemDetail = {
  itemId: string
  itemName: string
  amount: number
}

export type PersonResult = {
  person: Person
  items: PersonItemDetail[]
  total: number
  paid: boolean
}

export type Summary = {
  totalBill: number
  totalPaid: number
  remaining: number
}

export type NewPerson = { name: string; drinksAlcohol: boolean }
export type NewItem = { name: string; unitPrice: number; quantity: number; kind: ItemKind }

export type PeopleApi = {
  listPeople: () => Promise<Person[]>
  addPerson: (input: NewPerson) => Promise<Person>
  removePerson: (id: string) => Promise<void>
  setDrinksAlcohol: (id: string, drinksAlcohol: boolean) => Promise<void>
}

export type ItemsApi = {
  listItems: () => Promise<Item[]>
  addItem: (input: NewItem) => Promise<Item>
  updateItem: (id: string, input: NewItem) => Promise<Item>
  removeItem: (id: string) => Promise<void>
  setItemAssignees: (id: string, personIds: string[]) => Promise<void>
}

export type ResultsApi = {
  getResults: () => Promise<PersonResult[]>
  getSummary: () => Promise<Summary>
}

export type PartyApi = {
  getParty: () => Promise<Party>
  setFees: (serviceFeePercent: number, vatPercent: number) => Promise<Party>
  setPaid: (personId: string, paid: boolean) => Promise<void>
  finalizeParty: () => Promise<Party>
  reopenParty: () => Promise<Party>
}

export type Api = PeopleApi & ItemsApi & ResultsApi & PartyApi
