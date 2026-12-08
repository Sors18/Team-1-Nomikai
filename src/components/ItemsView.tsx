import { useEffect, useState } from 'react'
import { api } from '../api'
import type { Item, ItemKind, Party, Person } from '../types'
import '../styles/items.css'

type Draft = { name: string; unitPrice: string; quantity: string; kind: ItemKind }

const EMPTY_DRAFT: Draft = { name: '', unitPrice: '', quantity: '1', kind: 'normal' }

export default function ItemsView() {
  const [items, setItems] = useState<Item[]>([])
  const [people, setPeople] = useState<Person[]>([])
  const [party, setParty] = useState<Party | null>(null)
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [serviceFee, setServiceFee] = useState('')
  const [vat, setVat] = useState('')
  const [error, setError] = useState('')

  const locked = party?.status === 'finalized'

  async function reload() {
    const [nextItems, nextPeople, nextParty] = await Promise.all([
      api.listItems(),
      api.listPeople(),
      api.getParty(),
    ])
    setItems(nextItems)
    setPeople(nextPeople)
    setParty(nextParty)
    setServiceFee(String(nextParty.serviceFeePercent))
    setVat(String(nextParty.vatPercent))
  }

  useEffect(() => {
    reload().catch((e: Error) => setError(e.message))
  }, [])

  async function run(action: () => Promise<unknown>) {
    try {
      await action()
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
    await reload()
  }

  function toInput() {
    return {
      name: draft.name,
      unitPrice: Number(draft.unitPrice),
      quantity: Number(draft.quantity),
      kind: draft.kind,
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (locked) return
    await run(async () => {
      if (editingId) await api.updateItem(editingId, toInput())
      else await api.addItem(toInput())
      setDraft(EMPTY_DRAFT)
      setEditingId(null)
    })
  }

  function startEdit(item: Item) {
    setEditingId(item.id)
    setDraft({
      name: item.name,
      unitPrice: String(item.unitPrice),
      quantity: String(item.quantity),
      kind: item.kind,
    })
  }

  function cancelEdit() {
    setEditingId(null)
    setDraft(EMPTY_DRAFT)
  }

  function toggleAssignee(item: Item, personId: string, checked: boolean) {
    const ids = checked
      ? [...item.assigneeIds, personId]
      : item.assigneeIds.filter((id) => id !== personId)
    return run(() => api.setItemAssignees(item.id, ids))
  }

  return (
    <section className="items">
      <h2>Món & gán người</h2>

      <form className="items-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tên món"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          disabled={locked}
        />
        <input
          type="number"
          placeholder="Đơn giá"
          value={draft.unitPrice}
          onChange={(e) => setDraft({ ...draft, unitPrice: e.target.value })}
          disabled={locked}
        />
        <input
          type="number"
          placeholder="Số lượng"
          value={draft.quantity}
          onChange={(e) => setDraft({ ...draft, quantity: e.target.value })}
          disabled={locked}
        />
        <select
          value={draft.kind}
          onChange={(e) => setDraft({ ...draft, kind: e.target.value as ItemKind })}
          disabled={locked}
        >
          <option value="normal">Món thường</option>
          <option value="alcohol">Rượu bia</option>
        </select>
        <button type="submit" disabled={locked}>
          {editingId ? 'Lưu' : 'Thêm món'}
        </button>
        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Hủy
          </button>
        )}
      </form>

      {error && <p className="items-error">{error}</p>}

      <ul className="items-list">
        {items.map((item) => (
          <li key={item.id}>
            <div className="items-row">
              <span className="items-name">{item.name}</span>
              <span>
                {item.unitPrice.toLocaleString('vi-VN')}đ × {item.quantity}
              </span>
              <span>{item.kind === 'alcohol' ? 'Rượu bia' : 'Món thường'}</span>
              <button type="button" disabled={locked} onClick={() => startEdit(item)}>
                Sửa
              </button>
              <button type="button" disabled={locked} onClick={() => run(() => api.removeItem(item.id))}>
                Xóa
              </button>
            </div>
            <div className="items-assignees">
              {people.map((p) => (
                <label key={p.id}>
                  <input
                    type="checkbox"
                    checked={item.assigneeIds.includes(p.id)}
                    disabled={locked}
                    onChange={(e) => toggleAssignee(item, p.id, e.target.checked)}
                  />
                  {p.name}
                </label>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="items-fees">
        <label>
          Phí phục vụ (%)
          <input
            type="number"
            value={serviceFee}
            onChange={(e) => setServiceFee(e.target.value)}
            disabled={locked}
          />
        </label>
        <label>
          VAT (%)
          <input type="number" value={vat} onChange={(e) => setVat(e.target.value)} disabled={locked} />
        </label>
        <button
          type="button"
          disabled={locked}
          onClick={() => run(() => api.setFees(Number(serviceFee), Number(vat)))}
        >
          Lưu phí
        </button>
      </div>

      <div className="items-finalize">
        {locked ? (
          <button type="button" onClick={() => run(() => api.reopenParty())}>
            Mở lại hóa đơn
          </button>
        ) : (
          <button type="button" onClick={() => run(() => api.finalizeParty())}>
            Chốt hóa đơn
          </button>
        )}
      </div>
    </section>
  )
}
