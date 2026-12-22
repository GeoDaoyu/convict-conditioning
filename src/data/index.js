import bridge from './bridge.js'
import handstandPushup from './handstandPushup.js'
import legRaise from './legRaise.js'
import pullup from './pullup.js'
import pushup from './pushup.js'
import squat from './squat.js'

export const exercises = [
  pushup,
  squat,
  pullup,
  legRaise,
  bridge,
  handstandPushup,
]

export function findExercise(id) {
  return exercises.find((exercise) => exercise.id === id) ?? exercises[0]
}
