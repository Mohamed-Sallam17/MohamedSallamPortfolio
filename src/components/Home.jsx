import About from "./About"
import Hero from "./Hero"
import SelectedWork from "./SelectedWork"
import ArchiveSlider from "./ArchiveSlider"
import SkillsMarquee from "./SkillsMarquee"

function Home() {
  return (
    <>
      <Hero />
      <About />
      <SkillsMarquee />
      <SelectedWork />
      <ArchiveSlider />
    </>
  )
}
export default Home
