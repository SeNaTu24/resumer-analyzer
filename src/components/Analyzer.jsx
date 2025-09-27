import { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { computeReadability, extractSkills, findKeywordGaps } from '../lib/analyze.js'

const Grid = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  @media (min-width: 1000px) {
    grid-template-columns: 1.2fr 1fr;
  }
`

const Panel = styled.div`
  background: var(--surface);
  border: 1px solid #2a2f3d;
  border-radius: 16px;
  padding: 16px;
`

const List = styled.ul`
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
`

export default function Analyzer() {
  const [resumeText, setResumeText] = useState('')
  const [results, setResults] = useState(null)

  useEffect(() => {
    const store = JSON.parse(localStorage.getItem('resumeAnalyzer') || '{}')
    setResumeText(store.resumeText || '')
  }, [])

  useEffect(() => {
    if (!resumeText.trim()) return
    const skills = extractSkills(resumeText)
    const readability = computeReadability(resumeText)
    const gaps = findKeywordGaps(resumeText, skills)
    const insights = [
      ...gaps.map(g => ({ type: 'gap', text: `Consider adding keyword: ${g}` })),
      readability.fleschReadingEase < 50 ? { type: 'readability', text: readability.readability.message } : null,
    ].filter(Boolean)

    setResults({ skills, readability, gaps, insights })
    const store = JSON.parse(localStorage.getItem('resumeAnalyzer') || '{}')
    localStorage.setItem('resumeAnalyzer', JSON.stringify({ ...store, insights, lastAnalyzed: Date.now() }))
  }, [resumeText])

  const hasText = useMemo(() => resumeText.trim().length > 0, [resumeText])

  if (!hasText) {
    return (
      <Panel>
        <p>Please add your resume in the Resume Input page first.</p>
      </Panel>
    )
  }

  return (
    <Grid>
      <Panel>
        <h2>Insights</h2>
        {results?.insights?.length ? (
          <List>
            {results.insights.map((i, idx) => (
              <li key={idx}>{i.text}</li>
            ))}
          </List>
        ) : (
          <p>No issues found. Great job!</p>
        )}
      </Panel>
      <Panel>
        <h2>At-a-glance</h2>
        {results && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ 
              padding: '12px', 
              borderRadius: '8px', 
              background: '#1a1d29',
              border: `2px solid ${results.readability.readability.color}`
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                Readability: {results.readability.readability.level}
              </div>
              <div style={{ fontSize: '14px', color: 'var(--muted)' }}>
                {results.readability.readability.grade} level
              </div>
              <div style={{ fontSize: '14px', marginTop: '4px', color: results.readability.readability.color }}>
                {results.readability.readability.message}
              </div>
            </div>
            
            <div>
              <strong>Skills detected:</strong><br/>
              <span style={{ fontSize: '14px', color: 'var(--muted)' }}>
                {results.skills.slice(0, 15).join(', ') || 'none detected'}
              </span>
            </div>
            
            <div>
              <strong>Missing keywords:</strong><br/>
              <span style={{ fontSize: '14px', color: 'var(--muted)' }}>
                {results.gaps.slice(0, 8).join(', ') || 'none'}
              </span>
            </div>
          </div>
        )}
      </Panel>
    </Grid>
  )
}


