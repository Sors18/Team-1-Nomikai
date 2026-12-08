import type { PartyApi } from '../types'
import { loadItems, loadParty, loadPeople, saveParty, savePeople } from '../store'

function validPercent(value: number) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
}

export const getParty: PartyApi['getParty'] = async () => loadParty()

export const setFees: PartyApi['setFees'] = async (serviceFeePercent, vatPercent) => {
  if (loadParty().status === 'finalized') throw new Error('Hóa đơn đã chốt')
  if (!validPercent(serviceFeePercent) || !validPercent(vatPercent)) {
    throw new Error('Phí dịch vụ và VAT phải là số từ 0 đến 100')
  }
  const updated = { ...loadParty(), serviceFeePercent, vatPercent }
  saveParty(updated)
  return updated
}

export const setPaid: PartyApi['setPaid'] = async (personId, paid) => {
  const people = loadPeople()
  if (!people.some((p) => p.id === personId)) throw new Error('Không tìm thấy người')
  savePeople(people.map((p) => (p.id === personId ? { ...p, paid: !!paid } : p)))
}

export const finalizeParty: PartyApi['finalizeParty'] = async () => {
  const items = loadItems()
  if (items.length === 0) throw new Error('Chưa có món nào để chốt hóa đơn')
  if (items.some((i) => i.assigneeIds.length === 0)) throw new Error('Còn món chưa gán cho ai')
  const updated = { ...loadParty(), status: 'finalized' as const }
  saveParty(updated)
  return updated
}

export const reopenParty: PartyApi['reopenParty'] = async () => {
  const updated = { ...loadParty(), status: 'draft' as const }
  saveParty(updated)
  return updated
}
