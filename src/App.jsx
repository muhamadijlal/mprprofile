import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import Why from './components/Why.jsx'
import Projects from './components/Projects.jsx'
import TeamFaq from './components/TeamFaq.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <div className="pointer-events-none fixed inset-1.5 z-50 md:inset-2.5 border border-[rgba(127,166,214,.45)]" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Why />
        <Projects />
        <TeamFaq />
      </main>
      <Contact />
    </>
  )
}
