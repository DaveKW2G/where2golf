import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { isDeepStrictEqual } from 'node:util'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

const destination = new URL('../app/sitemap-course-dates.json', import.meta.url)
const root = new URL('../', import.meta.url)
const origin = 'https://github.com/DaveKW2G/where2golf.git'
const sources = {
  'lib/ireland-visitor-profiles.data.ts': { record: 'verifiedVisitorProfiles' },
  'lib/ireland-course-fees.json': { json: true, omitEmptyFees: true },
  'lib/ireland-course-tees.json': { json: true },
  'lib/ireland-course-calendar.json': { json: true },
  'lib/ireland-stay-and-play.ts': { list: 'stayAndPlayIds' },
  'lib/ireland-winter-rollover.ts': { record: 'reviewedWinterEnd' },
  'lib/portugal-course-summary.ts': { record: 'legacyTiles', order: 'batchIds' },
}
const individualFiles = {
  'lib/st-annes-handicap.ts': [119],
  'lib/doonbeg-visitor.ts': [99],
  'lib/royal-county-down-visitor.ts': [112],
  'lib/rosslare-old-visitor.ts': [201],
}

function git(args, options = {}) {
  return execFileSync('git', args, {
    cwd: root, encoding: 'utf8', timeout: 90000, maxBuffer: 8 * 1024 * 1024,
    ...options,
  }).trimEnd()
}

function tokens(text) {
  const scanner = ts.createScanner(ts.ScriptTarget.Latest, true, ts.LanguageVariant.Standard, text)
  const result = []
  for (let token = scanner.scan(); token !== ts.SyntaxKind.EndOfFileToken; token = scanner.scan()) {
    if (token !== ts.SyntaxKind.CommaToken) result.push([token, scanner.getTokenValue() ?? scanner.getTokenText()])
  }
  return result
}

// Compare each course independently. Comments, formatting and key order in
// JSON do not mark a profile as changed. Never use booking or audit dates.
export function courseEntries(text, spec) {
  const result = new Map()
  if (!text) return result
  if (spec.json) {
    for (const [id, value] of Object.entries(JSON.parse(text))) {
      if (!/^\d+$/.test(id)) continue
      if (spec.omitEmptyFees && (value.held || !(value.slots?.some(rows => rows.length) || value.examples?.length || value.extras?.length))) continue
      result.set(id, value)
    }
    return result
  }
  const file = ts.createSourceFile('course-data.ts', text, ts.ScriptTarget.Latest, true)
  const vars = file.statements.filter(ts.isVariableStatement)
    .flatMap(statement => [...statement.declarationList.declarations])
  const initializer = name => vars.find(decl => decl.name.getText(file) === name)?.initializer
  if (spec.record) {
    const node = initializer(spec.record)
    if (!node || !ts.isObjectLiteralExpression(node)) throw new Error('Unrecognised course record: ' + spec.record)
    for (const prop of node.properties) {
      if (ts.isPropertyAssignment(prop) && /^\d+$/.test(prop.name.text)) {
        result.set(prop.name.text, tokens(prop.initializer.getText(file)))
      }
    }
  }
  const arrayName = spec.list || spec.order
  if (arrayName) {
    let node = initializer(arrayName)
    while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node))) node = node.expression
    if (node && ts.isNewExpression(node)) node = node.arguments?.[0]
    if (!node || !ts.isArrayLiteralExpression(node)) throw new Error('Unrecognised course list: ' + arrayName)
    node.elements.forEach((element, index) => {
      if (!ts.isNumericLiteral(element)) throw new Error('Expected a course ID in ' + arrayName)
      const id = element.text
      if (spec.list) result.set(id, true)
      else result.set(id, [result.get(id), index])
    })
  }
  return result
}

export function changedCourseIds(before, after) {
  return [...new Set([...before.keys(), ...after.keys()])]
    .filter(id => !isDeepStrictEqual(before.get(id), after.get(id)))
}

function track(base, head, seed) {
  const dates = { ...seed }
  const paths = [...Object.keys(sources), ...Object.keys(individualFiles)]
  const revs = git(['log', '--first-parent', '--reverse', '--format=%H%x09%cI', base + '..' + head, '--', ...paths])
  const previous = new Map()

  function readAt(commit, path) {
    if (!git(['ls-tree', commit, '--', path])) return ''
    return git(['show', commit + ':' + path])
  }

  for (const line of revs.split('\n').filter(Boolean)) {
    const [sha, rawDate] = line.split('\t')
    const date = new Date(rawDate).toISOString()
    const changed = git(['diff', '--name-only', sha + '^1', sha, '--', ...paths]).split('\n').filter(Boolean)
    for (const path of changed) {
      const after = readAt(sha, path)
      let ids
      if (Object.hasOwn(sources, path)) {
        const spec = sources[path]
        const old = previous.get(path) ?? courseEntries(readAt(sha + '^1', path), spec)
        const next = courseEntries(after, spec)
        ids = changedCourseIds(old, next)
        previous.set(path, next)
      } else {
        const before = readAt(sha + '^1', path)
        ids = isDeepStrictEqual(tokens(before), tokens(after)) ? [] : individualFiles[path]
      }
      for (const id of ids) if (!dates[id] || dates[id] < date) dates[id] = date
    }
  }
  return Object.fromEntries(Object.entries(dates).sort(([a], [b]) => Number(a) - Number(b)))
}

function hasHistory(base, head) {
  try {
    git(['merge-base', '--is-ancestor', base, head], { stdio: 'pipe' })
    return true
  } catch {
    return false
  }
}

function generate(bootstrapFrom) {
  let head
  try {
    head = git(['rev-parse', 'HEAD'], { stdio: 'pipe' })
  } catch (error) {
    if (process.env.VERCEL_GIT_COMMIT_SHA || bootstrapFrom) throw error
    // Source archives can build with the checked-in, verified baseline dates.
    return
  }
  const baseline = bootstrapFrom ? { commit: bootstrapFrom, dates: {} } :
    JSON.parse(git(['show', head + ':app/sitemap-course-dates.json']))
  if (!hasHistory(baseline.commit, head)) {
    if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
      // Vercel clones only the latest ten commits. Fetch history for this
      // exact revision, not the current tip of main.
      git(['fetch', '--unshallow', '--no-tags', origin, head])
    }
    if (!hasHistory(baseline.commit, head)) {
      if (process.env.VERCEL_ENV === 'production' || bootstrapFrom) {
        throw new Error('Cannot verify course update dates against the sitemap checkpoint')
      }
      console.warn('Sitemap date checkpoint is not in this branch; using baseline dates.')
      writeFileSync(destination, JSON.stringify(baseline, null, 2) + '\n')
      return
    }
  }
  const dates = track(baseline.commit, head, baseline.dates)
  writeFileSync(destination, JSON.stringify({ commit: bootstrapFrom ? head : baseline.commit, dates }, null, 2) + '\n')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) generate(process.argv[2])
