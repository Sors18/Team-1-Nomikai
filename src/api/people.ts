import type { Person, PeopleApi } from '../types'

const people: Person[] = [
  { id: 'p1', name: 'An', drinksAlcohol: true, paid: false },
  { id: 'p2', name: 'Bình', drinksAlcohol: false, paid: true },
]

export const listPeople: PeopleApi['listPeople'] = async () => people
export const addPerson: PeopleApi['addPerson'] = async (input) => ({ id: 'p3', paid: false, ...input })
export const removePerson: PeopleApi['removePerson'] = async () => {}
export const setDrinksAlcohol: PeopleApi['setDrinksAlcohol'] = async () => {}
