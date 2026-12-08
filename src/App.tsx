import { useState } from 'react'
import { api } from './api'

if (import.meta.env.DEV) (window as any).api = api

const TABS = [
  { id: 'people', label: 'Người tham gia' },
  { id: 'items', label: 'Món & gán người' },
  { id: 'results', label: 'Kết quả chia tiền' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function App() {
  const [tab, setTab] = useState<TabId>('people')

  return (
    <main>
      <h1>Chia hóa đơn tiệc nhậu</h1>
      <nav>
        {TABS.map((t) => (
          <button key={t.id} type="button" disabled={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      {tab === 'people' && <p>Màn hình Người tham gia (placeholder)</p>}
      {tab === 'items' && <p>Màn hình Món & gán người (placeholder)</p>}
      {tab === 'results' && <p>Màn hình Kết quả chia tiền (placeholder)</p>}
    </main>
  )
}
