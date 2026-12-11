import assert from 'node:assert/strict'
// @ts-expect-error Node’s type-stripping runner requires the explicit extension.
import { portugalCourseArtwork, summarisePortugalCourse, type PortugalTee } from '../lib/portugal-course-summary.ts'

const yellow: PortugalTee = { tee: 'yellow', gender: 'men', routing: '', holes: 18, par: 72, slope: 132, rating: 70.6, distance: 5783 }
const other = { ...yellow, tee: 'white', slope: 147, rating: 73 }
const faldo = { ...yellow, slope: 134, rating: 70.9 }
const academy = { ...yellow, gender: 'unspecified', tee: 'Course', holes: 9, par: 27, slope: null, rating: null }
assert.equal(summarisePortugalCourse(492, { artworkUrl: null, tees: [other, yellow] }).difficulty, 3)
assert.equal(summarisePortugalCourse(448, { artworkUrl: null, tees: [faldo] }).difficulty, 4)
assert.equal(summarisePortugalCourse(450, { artworkUrl: null, tees: [academy] }).par, 27)
assert.equal(summarisePortugalCourse(450, { artworkUrl: null, tees: [academy] }).difficulty, null)
assert.equal(summarisePortugalCourse(450, null).par, null)
assert.deepEqual(portugalCourseArtwork(448, '/course-art/portugal-batch-1.png')?.crop, { x: 768, y: 512, width: 768, height: 512 })
assert.deepEqual(portugalCourseArtwork(494, '/course-art/portugal-batch-10.png')?.crop, { x: 768, y: 512, width: 768, height: 512 })
assert.deepEqual(portugalCourseArtwork(489, '/course-art/algarve-stickers.webp')?.crop, { x: 14, y: 140, width: 280, height: 250 })
assert.equal(portugalCourseArtwork(492, '/course-art/algarve-stickers.webp')?.url, '/course-art/laguna-v2.webp')
assert.equal(portugalCourseArtwork(498, null), null)
assert.equal(summarisePortugalCourse(450, { artworkUrl: null, tees: [yellow, academy] }, 9).par, 27)
assert.equal(summarisePortugalCourse(450, { artworkUrl: null, tees: [yellow] }, 9).difficulty, null)
console.log('12 Portugal search summary assertions passed')
