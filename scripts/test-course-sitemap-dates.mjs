import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { changedCourseIds, courseEntries } from './generate-course-sitemap-dates.mjs'

test('course data updates are isolated to the course that changed', () => {
  const spec = { record: 'profiles' }
  const old = 'const profiles = { 110: { note: "Old" }, 104: { note: "Same" } }'
  const updated = 'const profiles = { 104: { /* comment */ note: "Same", }, 110: { note: "New" } }'
  assert.deepEqual(changedCourseIds(courseEntries(old, spec), courseEntries(updated, spec)), ['110'])
})

test('badge membership edits do not restamp the existing courses', () => {
  const spec = { list: 'badges' }
  const old = 'const badges = new Set([104, 110])'
  const updated = 'const badges = new Set([110, 110, 104, 119])'
  assert.deepEqual(changedCourseIds(courseEntries(old, spec), courseEntries(updated, spec)), ['119'])
})

test('real publication dates exist for both missed profiles, not the current build date', () => {
  const baseline = JSON.parse(readFileSync(new URL('../app/sitemap-course-dates.json', import.meta.url), 'utf8'))
  for (const id of ['104', '110']) assert.equal(baseline.dates[id]?.slice(0, 10), '2026-12-17')
})
