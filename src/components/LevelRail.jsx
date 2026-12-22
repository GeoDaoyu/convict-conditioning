function pad(step) {
  return String(step).padStart(2, '0')
}

export default function LevelRail({ exercise, currentStep, onSelectStep }) {
  const total = exercise.levels.length

  return (
    <aside className="rail" aria-label={`${exercise.name}十式等级`}>
      <div className="rail__head">
        <span className="rail__label">十式</span>
        <span className="rail__order">由易到难</span>
      </div>

      <ol className="ladder">
        {exercise.levels.map((level) => {
          const active = level.step === currentStep
          return (
            <li key={level.step}>
              <button
                type="button"
                className={`ladder__btn${active ? ' is-active' : ''}`}
                aria-current={active ? 'step' : undefined}
                onClick={() => onSelectStep(level.step)}
              >
                <span className="ladder__num">{pad(level.step)}</span>
                <span className="ladder__body">
                  <span className="ladder__name">{level.name}</span>
                  <span className="ladder__bar" aria-hidden="true">
                    <span
                      style={{
                        width: `${(level.step / total) * 100}%`,
                      }}
                    />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <p className="rail__hint">
        <kbd>←</kbd>
        <kbd>→</kbd>
        切换等级
      </p>
    </aside>
  )
}
