import About from "./About"
import Connect from "./Connect"
import Hero from "./Hero"
import SelectedWork from "./SelectedWork"
import Services from "./Services"
import SkillsMarquee from "./SkillsMarquee"

function Home() {
  return (
    <>
      <Hero />
      <About />
      <SkillsMarquee />
      <SelectedWork />
      <Services />
      <Connect />
    </>
  )
}
export default Home
