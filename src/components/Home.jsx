import styled from 'styled-components'
import { Link } from 'react-router-dom'

const Wrap = styled.section`
  display: grid;
  gap: 16px;
`

const Card = styled.div`
  background: var(--surface);
  border: 1px solid #2a2f3d;
  border-radius: 16px;
  padding: 20px;
`

export default function Home() {
  return (
    <Wrap>
      <h1>Resume Analyzer Platform</h1>
      <p style={{ color: 'var(--muted)' }}>
        Track progress, highlight improvement areas, and get updates based on industry trends.
      </p>
      <div style={{ display: 'grid', gap: 12 }}>
        <Card>
          <h3>1) Add your resume</h3>
          <p>Paste text or upload a PDF. Everything happens locally in your browser.</p>
          <Link to="/input"><button>Go to Resume Input</button></Link>
        </Card>
        <Card>
          <h3>2) Run analysis</h3>
          <p>We identify keyword gaps, readability, skills coverage, and suggestions.</p>
          <Link to="/analyze"><button>Analyze Resume</button></Link>
        </Card>
        <Card>
          <h3>3) Explore trends</h3>
          <p>See industry trend feeds to tailor your resume to demand.</p>
          <Link to="/trends"><button>See Trends</button></Link>
        </Card>
      </div>
    </Wrap>
  )
}


