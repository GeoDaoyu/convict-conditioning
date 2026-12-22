function pad(step) {
  return String(step).padStart(2, '0')
}

export default function LevelStairs({ exercise, currentStep, onSelectStep }) {
  const total = exercise.levels.length

  return (
    <nav className="stairs" aria-label={`${exercise.name}十式等级`}>
      {exercise.levels.map((level) => {
        const active = level.step === currentStep
        return (
          <button
            key={level.step}
            type="button"
            className={`stairs__btn${active ? ' is-active' : ''}`}
            aria-label={`第 ${level.step} 式，${level.name}`}
            aria-current={active ? 'step' : undefined}
            onClick={() => onSelectStep(level.step)}
          >
            <span
              className="stairs__bar"
              aria-hidden="true"
              style={{
                height: `${8 + (level.step / total) * 28}px`,
              }}
            />
            <span className="stairs__num" aria-hidden="true">
              {pad(level.step)}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
