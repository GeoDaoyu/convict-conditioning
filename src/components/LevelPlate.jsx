function pad(step) {
  return String(step).padStart(2, '0')
}

export default function LevelPlate({
  exercise,
  level,
  previousLevel,
  nextLevel,
  onSelectStep,
}) {
  const levelCount = exercise.levels.length

  return (
    <article className="plate" aria-labelledby="level-heading">
      <div className="plate__reveal" key={`${exercise.id}-${level.step}`}>
        <header className="plate__head">
          <div className="plate__heading">
            <p className="plate__kicker">
              第 <span className="plate__kicker-num">{pad(level.step)}</span> 式
              <span className="plate__kicker-total">
                / 共 {pad(levelCount)} 式
              </span>
            </p>
            <h1 className="plate__title" id="level-heading">
              {level.name}
            </h1>
            <p className="plate__en">{level.nameEn}</p>
            <p className="plate__focus">
              <span>主练</span>
              {exercise.focus}
            </p>
          </div>
          <div className="plate__num" aria-hidden="true">
            {pad(level.step)}
          </div>
        </header>

        <p className="plate__summary">{level.summary}</p>

        {level.needs ? (
          <p className="plate__needs">
            <span>准备</span>
            {level.needs}
          </p>
        ) : null}

        <section className="plate__section" aria-labelledby="steps-heading">
          <h2 className="section-heading" id="steps-heading">
            动作
          </h2>
          <ol className="steps">
            {level.steps.map((step, index) => (
              <li
                className="steps__item"
                key={`${level.step}-step-${index}`}
              >
                <span className="steps__num" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="steps__text">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="plate__section" aria-labelledby="cues-heading">
          <h2 className="section-heading" id="cues-heading">
            要点
          </h2>
          <ul className="cues">
            {level.cues.map((cue, index) => (
              <li
                className="cues__item"
                key={`${level.step}-cue-${index}`}
              >
                {cue}
              </li>
            ))}
          </ul>
        </section>

        <section className="plate__section" aria-labelledby="targets-heading">
          <h2 className="section-heading" id="targets-heading">
            训练目标
            {level.perSide ? <span className="tag">每侧</span> : null}
          </h2>
          <dl className="targets">
            {level.targets.map((target, index) => (
              <div
                className={`target${
                  index === level.targets.length - 1 ? ' target--final' : ''
                }`}
                key={target.label}
              >
                <dt className="target__label">{target.label}</dt>
                <dd className="target__value">{target.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <nav className="plate__nav" aria-label="切换等级">
        <button
          type="button"
          className="nav-btn"
          disabled={!previousLevel}
          onClick={() => onSelectStep(level.step - 1)}
        >
          <span className="nav-btn__dir">← 上一式</span>
          <span className="nav-btn__name">
            {previousLevel ? previousLevel.name : '已是第一式'}
          </span>
        </button>
        <button
          type="button"
          className="nav-btn nav-btn--next"
          disabled={!nextLevel}
          onClick={() => onSelectStep(level.step + 1)}
        >
          <span className="nav-btn__dir">下一式 →</span>
          <span className="nav-btn__name">
            {nextLevel ? nextLevel.name : '已是最终式'}
          </span>
        </button>
      </nav>
    </article>
  )
}
