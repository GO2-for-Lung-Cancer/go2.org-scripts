// Runs every tests/*.test.cjs file in turn. Exits non-zero if any fail.
// Build first (npm run build): the tests load dist/main.js.
const { spawnSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const files = fs
  .readdirSync(__dirname)
  .filter((f) => f.endsWith('.test.cjs'))
  .sort()
let failed = 0
for (const f of files) {
  console.log(`\n== ${f}`)
  const r = spawnSync(process.execPath, [path.join(__dirname, f)], { stdio: 'inherit' })
  if (r.status !== 0) failed++
}
console.log(failed ? `\n${failed} test file(s) failed` : '\nAll test files passed')
process.exit(failed ? 1 : 0)
