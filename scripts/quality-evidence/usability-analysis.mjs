import fs from 'node:fs'

const file = process.argv[2]
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node usability-analysis.mjs <users.json>')
  process.exit(1)
}

const users = JSON.parse(fs.readFileSync(file, 'utf8'))

if (!Array.isArray(users) || users.some(x =>
  typeof x.participantId !== 'string' ||
  typeof x.completed !== 'boolean' ||
  !Number.isFinite(x.completionSeconds) ||
  x.completionSeconds < 0
)) {
  console.error('Invalid usability data.')
  process.exit(1)
}

const successful = users.filter(
  x => x.completed && x.completionSeconds <= 180
).length

const average = users.length
  ? users.reduce((sum, x) => sum + x.completionSeconds, 0) / users.length
  : null

const report = {
  participants: users.length,
  completedWithinThreeMinutes: successful,
  averageCompletionSeconds: average === null
    ? null : Number(average.toFixed(2)),
  target: 'At least 4 of 5 users complete within 180 seconds',
  passed: users.length === 5 && successful >= 4
}

console.log(JSON.stringify(report, null, 2))
process.exitCode = report.passed ? 0 : 1
