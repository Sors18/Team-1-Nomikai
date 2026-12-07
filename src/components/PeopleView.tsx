import { useEffect, useState } from 'react'
import { api } from '../api'
import type { Party, Person } from '../types'
import '../styles/people.css'

const MAX_PEOPLE = 12

export default function PeopleView() {
  const [people, setPeople] = useState<Person[]>([])
  const [party, setParty] = useState<Party | null>(null)
  const [name, setName] = useState('')
  const [drinksAlcohol, setDrinksAlcohol] = useState(true)
  const [error, setError] = useState('')

  const locked = party?.status === 'finalized'

  async function reload() {
    setPeople(await api.listPeople())
    setParty(await api.getParty())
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

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (locked) return
    await run(async () => {
      await api.addPerson({ name, drinksAlcohol })
      setName('')
      setDrinksAlcohol(true)
    })
  }

  return (
    <section className="people">
      <h2>
        Người tham gia{' '}
        <span className="people-count">
          {people.length}/{MAX_PEOPLE}
        </span>
      </h2>

      <form className="people-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={locked}
        />
        <label>
          <input
            type="checkbox"
            checked={drinksAlcohol}
            onChange={(e) => setDrinksAlcohol(e.target.checked)}
            disabled={locked}
          />
          Uống rượu bia
        </label>
        <button type="submit" disabled={locked}>
          Thêm
        </button>
      </form>

      {error && <p className="people-error">{error}</p>}

      <ul className="people-list">
        {people.map((p) => (
          <li key={p.id}>
            <span className="people-name">{p.name}</span>
            <label>
              <input
                type="checkbox"
                checked={p.drinksAlcohol}
                disabled={locked}
                onChange={(e) => run(() => api.setDrinksAlcohol(p.id, e.target.checked))}
              />
              Uống rượu bia
            </label>
            <button type="button" disabled={locked} onClick={() => run(() => api.removePerson(p.id))}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
