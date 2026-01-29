import Navbar from "@/components/Navbar"
import Welcome from "@/components/Welcome"
import About from "@/components/About"
import Education from "@/components/Education"
import Experience from "@/components/Experience"
import Skills from "@/components/Skills"
import Achievements from "@/components/Achievements"
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <>
      <Navbar />
      <Welcome />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Achievements />
      <Contact />
    </>
  )
}
