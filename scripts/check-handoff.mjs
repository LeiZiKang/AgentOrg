import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const filled = s => typeof s === 'string' && s.trim().length > 0
export function check(packet) {
  const issues = []
  if (!filled(packet?.revision)) issues.push('Missing revision')
  for (const key of ['product', 'engineering']) {
    const review = packet?.[key]
    if (review?.revision !== packet?.revision) issues.push(key + ' review is stale')
    if (review?.verdict !== 'pass') issues.push(key + ' has not passed')
    if (!filled(review?.evidence)) issues.push(key + ' evidence is missing')
  }
  if (!Array.isArray(packet?.workers) || !packet.workers.length) return [...issues, 'No workers']
  const ids = new Set()
  const paths = []
  for (const worker of packet.workers) {
    if (!filled(worker?.id) || ids.has(worker.id)) issues.push('Missing or duplicate worker ID')
    ids.add(worker?.id)
    if (!Array.isArray(worker?.writes) || !worker.writes.length) {
      issues.push('Missing write set')
      continue
    }
    for (const raw of worker.writes) {
      if (!filled(raw) || /[\\:*?[\]{}\x00-\x1f]/.test(raw) || raw.split('/').some(p => !p.trim() || p === '.' || p === '..' || p !== p.trim())) {
        issues.push('Use literal relative paths without trailing slashes')
        continue
      }
      const path = raw.normalize('NFC').toLowerCase() + '/'
      for (const prior of paths) {
        if (prior.id !== worker.id && (path.startsWith(prior.path) || prior.path.startsWith(path))) {
          issues.push('Overlapping paths for ' + prior.id + ' and ' + worker.id + ' at ' + raw)
        }
      }
      paths.push({ id: worker.id, path })
    }
  }
  return issues
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const issues = check(JSON.parse(readFileSync(process.argv[2], 'utf8')))
    if (issues.length) {
      console.error(issues.join('\n'))
      process.exitCode = 1
    } else console.log('Packet checks passed. Human authorization still required.')
  } catch {
    console.error('Supply a readable JSON packet path.')
    process.exitCode = 2
  }
}
