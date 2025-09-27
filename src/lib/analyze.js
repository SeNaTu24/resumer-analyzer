const COMMON_SKILLS = [
  'javascript','typescript','react','node','express','python','django','flask','java','spring',
  'c++','c#','go','kotlin','swift','sql','nosql','mongodb','postgresql','mysql','redis','docker',
  'kubernetes','aws','gcp','azure','ci/cd','git','html','css','sass','tailwind','jest','pytest',
  'graphql','rest','microservices','agile','scrum','jira','terraform','ansible','linux','bash'
]

export function extractSkills(text) {
  const lc = text.toLowerCase()
  const found = new Set()
  for (const skill of COMMON_SKILLS) {
    const re = new RegExp(`(^|[^a-z])${escapeRegex(skill)}([^a-z]|$)`, 'i')
    if (re.test(lc)) found.add(skill)
  }
  // naive capitalized technology detection
  const techish = Array.from(new Set((text.match(/[A-Z][a-zA-Z+.#]{2,}/g) || []))).slice(0, 50)
  return Array.from(new Set([...Array.from(found), ...techish])).slice(0, 100)
}

export function computeReadability(text) {
  const sentences = splitSentences(text)
  const words = text.trim().split(/\s+/).filter(Boolean)
  const syllables = words.reduce((acc, w) => acc + countSyllables(w), 0)
  const wordsCount = words.length || 1
  const sentencesCount = sentences.length || 1
  const syllablesPerWord = syllables / wordsCount
  const wordsPerSentence = wordsCount / sentencesCount
  const fleschReadingEase = 206.835 - 1.015 * wordsPerSentence - 84.6 * syllablesPerWord
  
  // Convert to user-friendly readability level
  const getReadabilityLevel = (score) => {
    if (score >= 90) return { level: 'Very Easy', grade: '5th grade', color: '#22c55e', message: 'Great! Easy to read.' }
    if (score >= 80) return { level: 'Easy', grade: '6th grade', color: '#84cc16', message: 'Good readability.' }
    if (score >= 70) return { level: 'Fairly Easy', grade: '7th grade', color: '#eab308', message: 'Pretty clear.' }
    if (score >= 60) return { level: 'Standard', grade: '8th-9th grade', color: '#f97316', message: 'Decent readability.' }
    if (score >= 50) return { level: 'Fairly Difficult', grade: '10th-12th grade', color: '#ef4444', message: 'Could be clearer.' }
    if (score >= 30) return { level: 'Difficult', grade: 'College level', color: '#dc2626', message: 'Too complex - simplify!' }
    if (score >= 0) return { level: 'Very Difficult', grade: 'Graduate level', color: '#991b1b', message: 'Very hard to read!' }
    return { level: 'Extremely Difficult', grade: 'Expert level', color: '#7f1d1d', message: 'Nearly impossible to read!' }
  }
  
  return { 
    fleschReadingEase, 
    wordsPerSentence, 
    syllablesPerWord,
    readability: getReadabilityLevel(fleschReadingEase)
  }
}

export function findKeywordGaps(text, haveSkills) {
  const baseline = new Set(COMMON_SKILLS)
  for (const s of haveSkills) baseline.delete(s.toLowerCase())
  return Array.from(baseline).slice(0, 10)
}

function splitSentences(text) {
  return text.replace(/\n+/g, ' ').split(/[.!?]+\s/).filter(Boolean)
}

function countSyllables(word) {
  const w = word.toLowerCase()
  if (w.length <= 3) return 1
  const cleaned = w.replace(/e$/i, '')
  const groups = cleaned.match(/[aeiouy]{1,2}/g)
  return Math.max(1, groups ? groups.length : 1)
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}


