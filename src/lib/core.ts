// Progression for timed core holds, from a one-tap rating after each one:
// Easy → +5 s next time, OK → same, Hard → 5 s less. At the cap, switch to the
// harder version (e.g. plank → plank with arm reach) and build that up instead.

import { EXERCISE_BY_ID, HARDER } from './exercises'

export type CoreRating = 'easy' | 'ok' | 'hard'

export interface TimedRecord {
  seconds: number
  rating: CoreRating
  date: string
}

const MIN_SECS = 15
const HARDER_START_SECS = 30
const DEFAULT_CAP = 60
const CAPS: Record<string, number> = { side_plank: 45, side_plank_leg: 45, hollow_hold: 45, hollow_rock: 45 }

export interface TimedPrescription {
  id: string // may be the harder version
  seconds: number
  note?: string
}

const nameOf = (id: string) => EXERCISE_BY_ID.get(id)?.name ?? id

function step(id: string, startSecs: number, last: TimedRecord | undefined): TimedPrescription {
  if (!last) return { id, seconds: startSecs }
  const cap = CAPS[id] ?? DEFAULT_CAP
  if (last.rating === 'easy') return { id, seconds: Math.min(cap, last.seconds + 5), note: last.seconds >= cap ? `Felt easy at the max time (${cap} s) — slow it down and squeeze harder.` : 'Felt easy last time: +5 s.' }
  if (last.rating === 'hard') return { id, seconds: Math.max(MIN_SECS, last.seconds - 5), note: 'Felt hard last time: 5 s less.' }
  return { id, seconds: last.seconds, note: 'Same time as last session.' }
}

/** What to do today for a timed core move, given your ratings so far (newest record per exercise). */
export function progressTimed(baseId: string, startSecs: number, history: Map<string, TimedRecord>): TimedPrescription {
  const harder = HARDER.get(baseId)
  if (harder && history.has(harder)) return step(harder, HARDER_START_SECS, history.get(harder))
  const last = history.get(baseId)
  const cap = CAPS[baseId] ?? DEFAULT_CAP
  if (harder && last?.rating === 'easy' && last.seconds + 5 > cap) {
    return { id: harder, seconds: HARDER_START_SECS, note: `${nameOf(baseId)} got easy at ${cap} s — moving up to ${nameOf(harder)}.` }
  }
  return step(baseId, startSecs, last)
}
