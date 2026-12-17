import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { check } from '../scripts/check-handoff.mjs'

const fixture = (path = 'gemini-codex/packet') =>
  JSON.parse(readFileSync(new URL('../examples/' + path + '.json', import.meta.url)))

test('independent work can proceed to review', () => assert.deepEqual(check(fixture()), []))
test('nested paths collide', () => assert.match(check(fixture('parallel-development/conflict')).join(), /Overlapping/))
test('incomplete reviews fail', () => {
  for (const key of ['product','engineering']) {
    for (const patch of [{revision:'old'}, {evidence:' '}, {verdict:'pending'}]) {
      const p = fixture()
      Object.assign(p[key], patch)
      assert.ok(check(p).length)
    }
  }
})
test('reject ambiguous paths and case aliases', () => {
  for (const path of ['../a','ui/./a','ui//x','ui/*','/tmp','UI/CHART','ui/chart/sub','ui','ui/']) {
    const p = fixture()
    p.workers[1].writes = [path]
    assert.ok(check(p).length, path)
  }
})
test('prefix siblings are distinct', () => {
  const p = fixture()
  p.workers[1].writes = ['ui/chart-legend']
  assert.deepEqual(check(p), [])
})
test('malformed packets fail closed', () => {
  for (const p of [null, {}, {workers:[null]}, {workers: []}]) assert.ok(check(p).length)
})
