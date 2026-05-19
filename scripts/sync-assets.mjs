import { cp, mkdir, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const src = path.join(root, 'assets')
const dest = path.join(root, 'public', 'assets')

if (!existsSync(src)) {
  // Nothing to mirror yet — make sure the source folder exists so future
  // `emprint` writes have a home.
  await mkdir(src, { recursive: true })
}

if (existsSync(dest)) {
  await rm(dest, { recursive: true, force: true })
}
await mkdir(path.dirname(dest), { recursive: true })
await cp(src, dest, { recursive: true })

const rel = path.relative(root, src)
const relDest = path.relative(root, dest)
console.log(`[emprint] synced assets: ${rel} → ${relDest}`)
