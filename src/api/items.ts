import type { Item, ItemsApi } from '../types'

const items: Item[] = [
  { id: 'i1', name: 'Bia', unitPrice: 20000, quantity: 5, kind: 'alcohol', assigneeIds: ['p1'] },
  { id: 'i2', name: 'Lẩu', unitPrice: 100000, quantity: 1, kind: 'normal', assigneeIds: ['p1', 'p2'] },
]

export const listItems: ItemsApi['listItems'] = async () => items
export const addItem: ItemsApi['addItem'] = async (input) => ({ id: 'i3', assigneeIds: [], ...input })
export const updateItem: ItemsApi['updateItem'] = async (id, input) => ({ id, assigneeIds: [], ...input })
export const removeItem: ItemsApi['removeItem'] = async () => {}
export const setItemAssignees: ItemsApi['setItemAssignees'] = async () => {}
