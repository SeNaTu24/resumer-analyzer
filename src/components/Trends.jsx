import { useEffect, useState } from 'react'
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

async function fetchRSS(url) {
  const proxied = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`
  const res = await fetch(proxied)
  const data = await res.json()
  const parser = new DOMParser()
  const xml = parser.parseFromString(data.contents, 'text/xml')
  const items = Array.from(xml.querySelectorAll('item')).slice(0, 8)
  return items.map((item) => ({
    title: item.querySelector('title')?.textContent || 'Untitled',
    link: item.querySelector('link')?.textContent || '#',
  }))
}

export default function Trends() {
  const [loading, setLoading] = useState(true)
  const [feeds, setFeeds] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    const sources = [
      'https://stackoverflow.blog/feed/',
      'https://hnrss.org/frontpage',
      'https://www.reddit.com/r/cscareerquestions/.rss',
    ]
    Promise.all(sources.map(fetchRSS))
      .then((lists) => {
        if (!mounted) return
        const merged = lists.flat()
        setFeeds(merged)
      })
      .catch((e) => setError(e?.message || 'Failed to load feeds'))
      .finally(() => setLoading(false))
    return () => (mounted = false)
  }, [])

  return (
    <Wrap>
      <h2>Industry Trends</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
      {!loading && !error && (
        <div style={{ display: 'grid', gap: 12 }}>
          {feeds.map((f, i) => (
            <Card key={i}>
              <a href={f.link} target="_blank" rel="noreferrer">
                {f.title}
              </a>
            </Card>
          ))}
        </div>
      )}
    </Wrap>
  )
}


