import { useEffect, useState } from 'react'
import { api } from '../api'
import type { PersonResult, Summary } from '../types'
import '../styles/results.css'

const money = (n: number) => `${n.toLocaleString('vi-VN')}đ`

export default function ResultsView() {
  const [results, setResults] = useState<PersonResult[]>([])
  const [summary, setSummary] = useState<Summary>({ totalBill: 0, totalPaid: 0, remaining: 0 })
  const [error, setError] = useState('')

  async function reload() {
    const [nextResults, nextSummary] = await Promise.all([api.getResults(), api.getSummary()])
    setResults(nextResults)
    setSummary(nextSummary)
  }

  useEffect(() => {
    reload().catch((e: Error) => setError(e.message))
  }, [])

  async function handlePaid(personId: string, paid: boolean) {
    try {
      await api.setPaid(personId, paid)
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
    await reload()
  }

  return (
    <section className="results">
      <h2>Kết quả chia tiền</h2>

      {error && <p className="results-error">{error}</p>}

      <div className="results-summary">
        <span>Tổng hóa đơn: {money(summary.totalBill)}</span>
        <span>Tổng đã thu: {money(summary.totalPaid)}</span>
        <span>Còn thiếu: {money(summary.remaining)}</span>
      </div>

      <table className="results-table">
        <thead>
          <tr>
            <th>Người</th>
            <th>Chi tiết món</th>
            <th>Phải trả</th>
            <th>Đã trả</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.person.id}>
              <td>{r.person.name}</td>
              <td>
                <ul>
                  {r.items.map((d) => (
                    <li key={d.itemId}>
                      {d.itemName}: {money(d.amount)}
                    </li>
                  ))}
                </ul>
              </td>
              <td>{money(r.total)}</td>
              <td>
                <input
                  type="checkbox"
                  checked={r.paid}
                  onChange={(e) => handlePaid(r.person.id, e.target.checked)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
