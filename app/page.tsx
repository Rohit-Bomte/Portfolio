import Navigation from "@/components/portfolio/navigation"
import Hero from "@/components/portfolio/hero"
import About from "@/components/portfolio/about"
import Skills from "@/components/portfolio/skills"
import Projects from "@/components/portfolio/projects"
import Certifications from "@/components/portfolio/certifications"
import Achievements from "@/components/portfolio/achievements"
import Contact from "@/components/portfolio/contact"
import ParticlesBackground from "@/components/portfolio/particles-background"

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden">
      <ParticlesBackground />
      <Navigation />
      <Hero />
      <About />
      <Achievements />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
    </main>
  )
}
