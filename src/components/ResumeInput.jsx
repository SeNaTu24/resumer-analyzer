import { useCallback, useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

const Grid = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
`

const Panel = styled.div`
  background: var(--surface);
  border: 1px solid #2a2f3d;
  border-radius: 16px;
  padding: 16px;
`

const Textarea = styled.textarea`
  width: 100%;
  min-height: 280px;
  background: #0f1117;
  color: var(--text);
  border-radius: 10px;
  border: 1px solid #2a2f3d;
  padding: 12px;
  resize: vertical;
`

export default function ResumeInput() {
  const [text, setText] = useState('')
  const [fileName, setFileName] = useState('')
  const fileRef = useRef(null)

  useEffect(() => {
    const store = JSON.parse(localStorage.getItem('resumeAnalyzer') || '{}')
    if (store.resumeText) setText(store.resumeText)
  }, [])

  const save = useCallback((value) => {
    setText(value)
    const store = JSON.parse(localStorage.getItem('resumeAnalyzer') || '{}')
    localStorage.setItem('resumeAnalyzer', JSON.stringify({ ...store, resumeText: value }))
  }, [])

  const onFile = async (file) => {
    if (!file) return
    setFileName(file.name)
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist')
      const PdfWorker = (await import('pdfjs-dist/build/pdf.worker.mjs?worker')).default
      GlobalWorkerOptions.workerPort = new PdfWorker()
      const arrayBuffer = await file.arrayBuffer()
      const loadingTask = getDocument({ data: arrayBuffer })
      const pdf = await loadingTask.promise
      let fullText = ''
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        const strings = content.items.map((it) => it.str)
        fullText += strings.join(' ') + '\n'
      }
      save(fullText.trim())
      return
    }
    // Fallback for .txt
    const textContent = await file.text()
    save(textContent)
  }

  return (
    <Grid>
      <Panel>
        <h2>Paste Resume Text</h2>
        <Textarea
          aria-label="Resume text"
          placeholder="Paste your resume here..."
          value={text}
          onChange={(e) => save(e.target.value)}
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={() => save('')}>Clear</button>
          <button onClick={() => (window.location.href = '/analyze')} disabled={!text.trim()}>
            Analyze
          </button>
        </div>
      </Panel>
      <Panel>
        <h2>Or Upload PDF/TXT</h2>
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.txt,application/pdf,text/plain"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <p style={{ color: 'var(--muted)' }}>{fileName || 'No file selected'}</p>
        <p style={{ color: 'var(--muted)' }}>
          Files are parsed entirely in-browser using a PDF worker. Nothing is uploaded.
        </p>
      </Panel>
    </Grid>
  )
}


