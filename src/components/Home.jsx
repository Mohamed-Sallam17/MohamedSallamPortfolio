import About from "./About"
import ContactCTA from "./ContactCTA"
import Hero from "./Hero"
import MarqueeSection from "./MarqueeSection"
import ProcessSection from "./ProcessSection"
import Projects from "./Projects"
import Services from "./Services"
import StackingProjects from "./StackingProjects"

function Home() {
  return (
    <>
      <Hero />
      <MarqueeSection />
      <About />
      <Services />
      <Projects />
      <StackingProjects />
      <ProcessSection />
      <ContactCTA />
    </>
  )
}

export default Home
