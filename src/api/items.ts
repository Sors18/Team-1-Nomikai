import type { ItemsApi, NewItem } from '../types'
import { loadItems, loadParty, loadPeople, saveItems } from '../store'

function assertEditable() {
  if (loadParty().status === 'finalized') throw new Error('Hóa đơn đã chốt')
}

function validate(input: NewItem) {
  const name = (input.name ?? '').trim()
  if (!name) throw new Error('Tên món không hợp lệ')
  if (!Number.isInteger(input.unitPrice) || input.unitPrice <= 0) {
    throw new Error('Đơn giá phải là số nguyên lớn hơn 0')
  }
  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 99) {
    throw new Error('Số lượng phải là số nguyên từ 1 đến 99')
  }
  if (input.kind !== 'alcohol' && input.kind !== 'normal') throw new Error('Loại món không hợp lệ')
  return { name, unitPrice: input.unitPrice, quantity: input.quantity, kind: input.kind }
}

function assertAlcoholAllowed(personIds: string[]) {
  const people = loadPeople()
  const nonDrinkerExists = personIds.some((id) => !people.find((p) => p.id === id)?.drinksAlcohol)
  if (nonDrinkerExists) throw new Error('Người này không uống rượu bia')
}

export const listItems: ItemsApi['listItems'] = async () => loadItems()

export const addItem: ItemsApi['addItem'] = async (input) => {
  assertEditable()
  const fields = validate(input)
  const item = { id: crypto.randomUUID(), ...fields, assigneeIds: [] as string[] }
  saveItems([...loadItems(), item])
  return item
}

export const updateItem: ItemsApi['updateItem'] = async (id, input) => {
  assertEditable()
  const fields = validate(input)
  const items = loadItems()
  const current = items.find((i) => i.id === id)
  if (!current) throw new Error('Không tìm thấy món')
  if (fields.kind === 'alcohol') assertAlcoholAllowed(current.assigneeIds)
  const updated = { ...current, ...fields }
  saveItems(items.map((i) => (i.id === id ? updated : i)))
  return updated
}

export const removeItem: ItemsApi['removeItem'] = async (id) => {
  assertEditable()
  saveItems(loadItems().filter((i) => i.id !== id))
}

export const setItemAssignees: ItemsApi['setItemAssignees'] = async (id, personIds) => {
  assertEditable()
  const items = loadItems()
  const current = items.find((i) => i.id === id)
  if (!current) throw new Error('Không tìm thấy món')
  const people = loadPeople()
  if (personIds.some((pid) => !people.some((p) => p.id === pid))) {
    throw new Error('Không tìm thấy người')
  }
  if (current.kind === 'alcohol') assertAlcoholAllowed(personIds)
  const unique = [...new Set(personIds)]
  saveItems(items.map((i) => (i.id === id ? { ...i, assigneeIds: unique } : i)))
}
