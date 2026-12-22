import { useCallback, useEffect, useRef, useState } from 'react'
import { exercises, findExercise } from './data/index.js'
import LevelPlate from './components/LevelPlate.jsx'
import LevelRail from './components/LevelRail.jsx'
import LevelStairs from './components/LevelStairs.jsx'
import './App.css'

const DEFAULT_SELECTION = { exerciseId: exercises[0].id, step: 1 }

function readSelectionFromHash() {
  const match = window.location.hash.match(/^#\/([^/]+)\/(\d+)\/?$/)
  if (!match) return null

  const exercise = exercises.find((item) => item.id === match[1])
  const step = Number(match[2])
  if (!exercise || !exercise.levels.some((level) => level.step === step)) {
    return null
  }

  return { exerciseId: exercise.id, step }
}

function BrandMark() {
  return (
    <svg
      className="brand__mark"
      viewBox="0 0 28 28"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="16" width="4" height="10" />
      <rect x="8" y="12" width="4" height="14" />
      <rect x="15" y="8" width="4" height="18" />
      <rect x="22" y="4" width="4" height="22" />
      <rect className="brand__baseline" x="0" y="26" width="27" height="1.5" />
    </svg>
  )
}

export default function App() {
  const [selection, setSelection] = useState(
    () => readSelectionFromHash() ?? DEFAULT_SELECTION,
  )
  const plateRef = useRef(null)
  const hasMountedRef = useRef(false)

  const exercise = findExercise(selection.exerciseId)
  const level =
    exercise.levels.find((item) => item.step === selection.step) ??
    exercise.levels[0]
  const previousLevel =
    exercise.levels.find((item) => item.step === level.step - 1) ?? null
  const nextLevel =
    exercise.levels.find((item) => item.step === level.step + 1) ?? null

  const selectStep = (step) => {
    setSelection((current) => {
      const currentExercise = findExercise(current.exerciseId)
      if (!currentExercise.levels.some((item) => item.step === step)) {
        return current
      }
      if (current.step === step) return current
      return { ...current, step }
    })
  }

  const selectExercise = (exerciseId) => {
    setSelection((current) => {
      if (current.exerciseId === exerciseId) return current

      const nextExercise = exercises.find((item) => item.id === exerciseId)
      if (!nextExercise) return current

      const step = nextExercise.levels.some((item) => item.step === current.step)
        ? current.step
        : nextExercise.levels[0].step
      return { exerciseId, step }
    })
  }

  const changeStep = useCallback((delta) => {
    setSelection((current) => {
      const currentExercise = findExercise(current.exerciseId)
      const target = currentExercise.levels.find(
        (item) => item.step === current.step + delta,
      )
      return target ? { ...current, step: target.step } : current
    })
  }, [])

  useEffect(() => {
    const nextHash = `#/${selection.exerciseId}/${selection.step}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash)
    }
  }, [selection])

  useEffect(() => {
    const handleHashChange = () => {
      const next = readSelectionFromHash()
      if (next) setSelection(next)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = `${exercise.name} · 第 ${level.step} 式 ${level.name}｜囚徒健身`
  }, [exercise.name, level.step, level.name])

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }

    const node = plateRef.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    const topVisible = rect.top >= 0 && rect.top < window.innerHeight - 140
    if (topVisible) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    node.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [selection.exerciseId, selection.step])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return
      }

      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        changeStep(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        changeStep(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [changeStep])

  return (
    <div className="app">
      <header className="masthead">
        <div className="brand">
          <BrandMark />
          <span className="brand__name">囚徒健身</span>
          <span className="brand__sub">六艺十式</span>
        </div>

        <nav className="arts" aria-label="六艺">
          {exercises.map((item) => {
            const active = item.id === exercise.id
            return (
              <button
                key={item.id}
                type="button"
                className={`art-tab${active ? ' is-active' : ''}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => selectExercise(item.id)}
              >
                {item.name}
              </button>
            )
          })}
        </nav>
      </header>

      <main className="workspace">
        <LevelRail
          exercise={exercise}
          currentStep={level.step}
          onSelectStep={selectStep}
        />

        <section className="stage" aria-label="动作说明">
          <LevelStairs
            exercise={exercise}
            currentStep={level.step}
            onSelectStep={selectStep}
          />

          <div className="stage__plate" ref={plateRef}>
            <LevelPlate
              exercise={exercise}
              level={level}
              previousLevel={previousLevel}
              nextLevel={nextLevel}
              onSelectStep={selectStep}
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          动作名称、等级与训练目标参考保罗·威德《囚徒健身》六艺十式；动作说明为改写整理，非官方。仅供个人练习，量力而行。
        </p>
        <p className="site-footer__note">选到就练，不记录、不打卡。</p>
      </footer>
    </div>
  )
}
