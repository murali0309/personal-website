import introGradient from '../../assets/intro-gradient.png'
import { introData } from './introData'
import './Intro.css'

function Intro() {
  return (
    <section className="intro" aria-labelledby="intro-name">
      <div className="intro__card">
        <div className="intro__top">
          <div className="intro__badge" aria-hidden="true">
            <img
              className="intro__badge-image"
              src={introGradient}
              alt=""
            />
          </div>
        </div>

        <div className="intro__copy">
          <h1 id="intro-name">{introData.name}</h1>
          <p className="intro__headline">{introData.headline}</p>
          <p className="intro__text">{introData.intro}</p>
        </div>
      </div>
    </section>
  )
}

export default Intro
