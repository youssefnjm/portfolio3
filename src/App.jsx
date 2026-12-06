import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import { useTheme } from './hooks/useTheme'
import About from './sections/About'
import Certificates from './sections/certificates/Certificates'
import Contact from './sections/contact/Contact'
import Hero from './sections/hero/Hero'
import Projects from './sections/projects/Projects'
import Skills from './sections/Skills'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
