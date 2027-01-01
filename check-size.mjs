import {readdirSync, statSync} from 'node:fs'
import {join} from 'node:path'

const limit = 100_000
const bytes = readdirSync('dist', {recursive: true, withFileTypes: true})
  .filter(entry => entry.isFile())
  .reduce((sum, entry) => sum + statSync(join(entry.parentPath, entry.name)).size, 0)
console.log(`dist: ${bytes} bytes / ${limit} bytes`)
if (bytes > limit) process.exitCode = 1
