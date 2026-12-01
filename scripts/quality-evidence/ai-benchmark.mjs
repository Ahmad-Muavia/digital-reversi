import fs from 'node:fs'

const file = process.argv[2]
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node ai-benchmark.mjs <requests.json>')
  process.exit(1)
}

const records = JSON.parse(fs.readFileSync(file, 'utf8'))
const levels = ['Easy', 'Medium', 'Hard']

if (!Array.isArray(records) || records.some(x =>
  !levels.includes(x.difficulty) ||
  !Number.isFinite(x.durationMs) ||
  x.durationMs < 0 ||
  !['success', 'timeout', 'invalid'].includes(x.status)
)) {
  console.error('Invalid AI benchmark data.')
  process.exit(1)
}

let failed = false

for (const difficulty of levels) {
  const rows = records.filter(x => x.difficulty === difficulty)
  const times = rows.map(x => x.durationMs)
  const within = rows.filter(
    x => x.status === 'success' && x.durationMs <= 3000
  ).length

  const average = times.length
    ? times.reduce((a, b) => a + b, 0) / times.length
    : null

  const passed = rows.length === 100 && within >= 95
  if (!passed) failed = true

  console.log(JSON.stringify({
    difficulty,
    totalRequests: rows.length,
    averageMs: average === null ? null : Number(average.toFixed(2)),
    maximumMs: times.length ? Math.max(...times) : null,
    within3000Ms: within,
    timeouts: rows.filter(x => x.status === 'timeout').length,
    invalidResponses: rows.filter(x => x.status === 'invalid').length,
    passed
  }, null, 2))
}

process.exitCode = failed ? 1 : 0
