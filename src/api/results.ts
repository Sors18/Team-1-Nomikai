import type { ResultsApi } from '../types'

export const getResults: ResultsApi['getResults'] = async () => [
  {
    person: { id: 'p1', name: 'An', drinksAlcohol: true, paid: false },
    items: [
      { itemId: 'i1', itemName: 'Bia', amount: 100000 },
      { itemId: 'i2', itemName: 'Lẩu', amount: 50000 },
    ],
    total: 173000,
    paid: false,
  },
  {
    person: { id: 'p2', name: 'Bình', drinksAlcohol: false, paid: true },
    items: [{ itemId: 'i2', itemName: 'Lẩu', amount: 50000 }],
    total: 58000,
    paid: true,
  },
]

export const getSummary: ResultsApi['getSummary'] = async () => ({
  totalBill: 231000,
  totalPaid: 58000,
  remaining: 173000,
})
