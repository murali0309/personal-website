import Articles from '../articles/Articles'
import Contact from '../contact/Contact'
import Intro from '../intro/Intro'
import Navigation from '../navigation/Navigation'
import Projects from '../projects/Projects'
import TechStack from '../tech-stack/TechStack'
import BrandWordmark from './BrandWordmark'
import './LandingPage.css'

function LandingPage() {
  return (
    <div className="landing">
      <BrandWordmark />
      <Navigation />

      <div className="landing__body wrap">
        <div className="landing__sidebar">
          <Intro />
          <TechStack />
          <Articles />
          <Contact />
        </div>

        <Projects />
      </div>
    </div>
  )
}

export default LandingPage
