import type { Item, Party, Person, PersonResult, Summary } from './types'

const ROUND_STEP = 1000

// Làm tròn 6 chữ số thập phân trước khi làm tròn lên để tránh sai số số thực
// (ví dụ 115500.00000000001 bị đẩy lên 116000).
export function roundUpToStep(amount: number, step = ROUND_STEP): number {
  const cleaned = Math.round(amount * 1e6) / 1e6
  return Math.ceil(cleaned / step) * step
}

export function itemShare(item: Item): number {
  if (item.assigneeIds.length === 0) return 0
  return (item.unitPrice * item.quantity) / item.assigneeIds.length
}

export function computePersonTotal(subtotal: number, party: Party): number {
  const serviceFee = (subtotal * party.serviceFeePercent) / 100
  const vat = ((subtotal + serviceFee) * party.vatPercent) / 100
  return roundUpToStep(subtotal + serviceFee + vat)
}

export function computeResults(people: Person[], items: Item[], party: Party): PersonResult[] {
  return people.map((person) => {
    const details = items
      .filter((item) => item.assigneeIds.includes(person.id))
      .map((item) => ({ itemId: item.id, itemName: item.name, amount: itemShare(item) }))
    const subtotal = details.reduce((sum, d) => sum + d.amount, 0)
    return {
      person,
      items: details,
      total: subtotal === 0 ? 0 : computePersonTotal(subtotal, party),
      paid: person.paid,
    }
  })
}

export function computeSummary(results: PersonResult[]): Summary {
  const totalBill = results.reduce((sum, r) => sum + r.total, 0)
  const totalPaid = results.filter((r) => r.paid).reduce((sum, r) => sum + r.total, 0)
  return { totalBill, totalPaid, remaining: totalBill - totalPaid }
}
