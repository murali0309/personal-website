import { useEffect, useState } from 'react'
import { introData } from './introData'
import './Intro.css'

function formatLiverpoolTime(date: Date) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: introData.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

function Intro() {
  const [time, setTime] = useState(() => formatLiverpoolTime(new Date()))

  useEffect(() => {
    const updateTime = () => {
      setTime(formatLiverpoolTime(new Date()))
    }

    updateTime()
    const intervalId = window.setInterval(updateTime, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  return (
    <section className="intro" aria-labelledby="intro-name">
      <div className="intro__card">
        <div className="intro__top">
          <div className="intro__badge" aria-hidden="true">
            {introData.initials}
          </div>
          <div className="intro__meta">
            <p className="intro__location">
              <span className="intro__status-dot" aria-hidden="true" />
              {introData.location}
            </p>
            <time className="intro__clock" dateTime={time}>
              {time}
            </time>
          </div>
        </div>

        <div className="intro__copy">
          <h1 id="intro-name">{introData.name}</h1>
          <p className="intro__headline">{introData.headline}</p>
          <p className="intro__text">{introData.intro}</p>
        </div>

        <div className="intro__actions">
          <a className="intro__button intro__button--primary" href={introData.primaryAction.href}>
            {introData.primaryAction.label}
          </a>
          <a className="intro__button intro__button--secondary" href={introData.secondaryAction.href}>
            {introData.secondaryAction.label}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Intro
