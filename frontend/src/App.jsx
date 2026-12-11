
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import About from './sections/About'
import Contact from './sections/Contact'
import Languages from './sections/Languages'

import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Languages />
        <Education />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
