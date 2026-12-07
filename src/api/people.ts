import type { PeopleApi } from '../types'
import { loadItems, loadParty, loadPeople, savePeople } from '../store'

const MAX_PEOPLE = 12

function assertEditable() {
  if (loadParty().status === 'finalized') throw new Error('Hóa đơn đã chốt')
}

export const listPeople: PeopleApi['listPeople'] = async () => loadPeople()

export const addPerson: PeopleApi['addPerson'] = async (input) => {
  assertEditable()
  const people = loadPeople()
  const name = (input.name ?? '').trim()
  if (!name || people.some((p) => p.name.trim().toLowerCase() === name.toLowerCase())) {
    throw new Error('Tên không hợp lệ hoặc đã tồn tại')
  }
  if (people.length >= MAX_PEOPLE) throw new Error('Tối đa 12 người')
  const person = { id: crypto.randomUUID(), name, drinksAlcohol: !!input.drinksAlcohol, paid: false }
  savePeople([...people, person])
  return person
}

export const removePerson: PeopleApi['removePerson'] = async (id) => {
  assertEditable()
  if (loadItems().some((i) => i.assigneeIds.includes(id))) {
    throw new Error('Không thể xóa người đang được gán vào món')
  }
  savePeople(loadPeople().filter((p) => p.id !== id))
}

export const setDrinksAlcohol: PeopleApi['setDrinksAlcohol'] = async (id, drinksAlcohol) => {
  assertEditable()
  const people = loadPeople()
  const person = people.find((p) => p.id === id)
  if (!person) throw new Error('Không tìm thấy người')
  if (
    !drinksAlcohol &&
    loadItems().some((i) => i.kind === 'alcohol' && i.assigneeIds.includes(id))
  ) {
    throw new Error('Người này đang được gán vào món rượu bia')
  }
  savePeople(people.map((p) => (p.id === id ? { ...p, drinksAlcohol } : p)))
}
