import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import styled, { createGlobalStyle } from 'styled-components'
import Home from './components/Home.jsx'
import ResumeInput from './components/ResumeInput.jsx'
import Analyzer from './components/Analyzer.jsx'
import Trends from './components/Trends.jsx'
import Progress from './components/Progress.jsx'

const Global = createGlobalStyle`
  :root {
    --bg: #0e0f13;
    --surface: #151821;
    --text: #e6e6e6;
    --muted: #a0a3ad;
    --primary: #6ea8fe;
    --accent: #7ee787;
    --danger: #ff6b6b;
  }
  body { background: var(--bg); color: var(--text); margin: 0; }
  * { box-sizing: border-box; }
  a { color: inherit; text-decoration: none; }
  button { background: var(--primary); color: #0b0d12; padding: 10px 14px; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; }
  button:disabled { opacity: .6; cursor: not-allowed; }
`

const Shell = styled.div`
  display: grid;
  min-height: 100dvh;
  grid-template-rows: auto 1fr auto;
`

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(8px);
  background: rgba(14, 15, 19, 0.6);
  border-bottom: 1px solid #262a36;
`

const Nav = styled.nav`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  max-width: 1200px;
  margin: 0 auto;
`

const Tabs = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`

function usePath() {
  const { pathname } = useLocation()
  return pathname
}

const TabLink = ({ to, label }) => {
  const path = usePath()
  const active = useMemo(() => path === to, [path, to])
  return (
    <Link to={to} aria-current={active ? 'page' : undefined}>
      <Tab $active={active}>{label}</Tab>
    </Link>
  )
}

const Tab = styled.span`
  display: inline-flex;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid ${p => (p.$active ? 'var(--primary)' : '#2a2f3d')};
  background: ${p => (p.$active ? 'rgba(110,168,254,0.12)' : 'var(--surface)')};
  color: ${p => (p.$active ? 'var(--primary)' : 'var(--text)')};
  font-weight: 600;
`

const Main = styled.main`
  padding: 16px;
  max-width: 1200px;
  margin: 0 auto;
`

const Footer = styled.footer`
  padding: 24px 16px;
  color: var(--muted);
  border-top: 1px solid #262a36;
  text-align: center;
`

function AppChrome() {
  return (
    <Shell>
      <Header>
        <Nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <img src="/vite.svg" alt="Logo" width={26} height={26} />
            <strong>Resume Analyzer</strong>
          </div>
          <Tabs>
            <TabLink to="/" label="Home" />
            <TabLink to="/input" label="Resume Input" />
            <TabLink to="/analyze" label="Analyze" />
            <TabLink to="/trends" label="Trends" />
            <TabLink to="/progress" label="Progress" />
          </Tabs>
        </Nav>
      </Header>
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/input" element={<ResumeInput />} />
          <Route path="/analyze" element={<Analyzer />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/progress" element={<Progress />} />
        </Routes>
      </Main>
      <Footer>
        Built with React + Vite. & SAMUEL 2025.
      </Footer>
    </Shell>
  )
}

export default function App() {
  // Ensure a default store structure exists
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const existing = localStorage.getItem('resumeAnalyzer')
    if (!existing) {
      localStorage.setItem(
        'resumeAnalyzer',
        JSON.stringify({ resumeText: '', lastAnalyzed: 0, checklist: {}, insights: [] })
      )
    }
    setReady(true)
  }, [])
  if (!ready) return null
  return (
    <BrowserRouter>
      <Global />
      <AppChrome />
    </BrowserRouter>
  )
}


