import { introData } from './introData'
import './Intro.css'

function Intro() {
  const { label, name, headline, intro, primaryAction, secondaryAction } =
    introData

  return (
    <section id="intro" className="intro card" aria-labelledby="intro-name">
      <p className="section-label">{label}</p>
      <h1 id="intro-name" className="intro__name">
        {name}
      </h1>
      <p className="intro__headline">{headline}</p>
      <p className="intro__text">{intro}</p>

      <div className="intro__actions">
        <a
          className="intro__button intro__button--primary"
          href={primaryAction.href}
        >
          {primaryAction.label} <span aria-hidden="true">→</span>
        </a>
        <a
          className="intro__button intro__button--secondary"
          href={secondaryAction.href}
        >
          {secondaryAction.label}
        </a>
      </div>
    </section>
  )
}

export default Intro
