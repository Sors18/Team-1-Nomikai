import { useState } from 'react'
import { api } from './api'
import PeopleView from './components/PeopleView'
import ItemsView from './components/ItemsView'
import ResultsView from './components/ResultsView'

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
      {tab === 'people' && <PeopleView />}
      {tab === 'items' && <ItemsView />}
      {tab === 'results' && <ResultsView />}
    </main>
  )
}
