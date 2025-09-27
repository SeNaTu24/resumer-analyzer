import { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'

const Wrap = styled.section`
  display: grid;
  gap: 16px;
`

const Card = styled.div`
  background: var(--surface);
  border: 1px solid #2a2f3d;
  border-radius: 16px;
  padding: 16px;
`

const tasks = [
  { id: 'summary', label: 'Concise professional summary' },
  { id: 'skills', label: 'Clear hard and soft skills' },
  { id: 'metrics', label: 'Quantified achievements' },
  { id: 'keywords', label: 'Role-specific keywords' },
  { id: 'readability', label: 'Readable and skimmable' },
]

export default function Progress() {
  const [state, setState] = useState({})

  useEffect(() => {
    const store = JSON.parse(localStorage.getItem('resumeAnalyzer') || '{}')
    const existing = store.checklist || {}
    setState(existing)
  }, [])

  const toggle = (id) => {
    const next = { ...state, [id]: !state[id] }
    setState(next)
    const store = JSON.parse(localStorage.getItem('resumeAnalyzer') || '{}')
    localStorage.setItem('resumeAnalyzer', JSON.stringify({ ...store, checklist: next }))
  }

  const percent = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter(t => state[t.id]).length
    return Math.round((done / total) * 100)
  }, [state])

  return (
    <Wrap>
      <h2>Your Progress</h2>
      <Card>
        <div aria-label="Progress" style={{ background: '#1d2130', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: `${percent}%`, height: 10, background: 'var(--accent)' }} />
        </div>
        <p style={{ color: 'var(--muted)' }}>{percent}% complete</p>
      </Card>
      <div style={{ display: 'grid', gap: 12 }}>
        {tasks.map(t => (
          <Card key={t.id}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <input type="checkbox" checked={!!state[t.id]} onChange={() => toggle(t.id)} />
              {t.label}
            </label>
          </Card>
        ))}
      </div>
    </Wrap>
  )
}


