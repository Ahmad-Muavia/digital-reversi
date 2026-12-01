import fs from 'node:fs'

const file = process.argv[2]

if (!file || !fs.existsSync(file)) {
  console.error('Usage: node human-performance.mjs <actions.json>')
  process.exit(1)
}

const actions = JSON.parse(fs.readFileSync(file, 'utf8'))

if (!Array.isArray(actions) || actions.some(
  x => !Number.isFinite(x.durationMs) || x.durationMs < 0
)) {
  console.error('Invalid action data.')
  process.exit(1)
}

const times = actions.map(x => x.durationMs).sort((a, b) => a - b)

const average = times.length
  ? times.reduce((a, b) => a + b, 0) / times.length
  : null

const within = times.filter(x => x <= 500).length

const percentile95 = times.length
  ? times[Math.ceil(times.length * 0.95) - 1]
  : null

const report = {
  totalActions: times.length,
  averageMs: average === null ? null : Number(average.toFixed(2)),
  minimumMs: times[0] ?? null,
  maximumMs: times.at(-1) ?? null,
  percentile95Ms: percentile95,
  within500Ms: within,
  target: 'At least 95 of 100 actions within 500 ms',
  passed: times.length === 100 && within >= 95
}

console.log(JSON.stringify(report, null, 2))

process.exitCode = report.passed ? 0 : 1
