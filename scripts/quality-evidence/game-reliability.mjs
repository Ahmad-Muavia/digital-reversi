import fs from 'node:fs'

const file = process.argv[2]
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node game-reliability.mjs <games.json>')
  process.exit(1)
}

const games = JSON.parse(fs.readFileSync(file, 'utf8'))

if (!Array.isArray(games) || games.some(x =>
  !Number.isInteger(x.gameNumber) ||
  !['completed', 'incomplete'].includes(x.status) ||
  !Number.isInteger(x.errors) || x.errors < 0 ||
  !Number.isInteger(x.duplicateResults) || x.duplicateResults < 0
)) {
  console.error('Invalid game reliability data.')
  process.exit(1)
}

const ids = games.map(x => x.gameNumber)
const uniqueIds = new Set(ids)

const completed = games.filter(x => x.status === 'completed').length
const incomplete = games.filter(x => x.status === 'incomplete').length
const errors = games.reduce((sum, x) => sum + x.errors, 0)
const duplicates = games.reduce((sum, x) => sum + x.duplicateResults, 0)
const repeatedIds = ids.length - uniqueIds.size

const report = {
  recordedGames: games.length,
  completedGames: completed,
  incompleteGames: incomplete,
  unexpectedErrors: errors,
  duplicateResults: duplicates + repeatedIds,
  passed: games.length === 20 &&
    completed === 20 &&
    incomplete === 0 &&
    errors === 0 &&
    duplicates === 0 &&
    repeatedIds === 0
}

console.log(JSON.stringify(report, null, 2))
process.exitCode = report.passed ? 0 : 1
