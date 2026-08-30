import Navbar from './components/Navbar'
import SmoothScroll from './components/SmoothScroll'
import PageLoader from './components/PageLoader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import SpiderWeb from './components/SpiderWeb'
import Hero from './components/Hero'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import CurrentlyBuilding from './sections/CurrentlyBuilding'
import About from './sections/About'
import Skills from './sections/Skills'
import Signal from './sections/Signal'
import Contact from './sections/Contact'

function App() {
  return (
    <>
      <PageLoader />

      <CustomCursor />

      <ScrollProgress />

      <SmoothScroll>
        <main>
          <SpiderWeb />
          <Navbar />

          <Hero />

          <Projects />

          <Experience />

          <CurrentlyBuilding />

          <About />

          <Skills />

          <Signal />

          <Contact />
        </main>
      </SmoothScroll>
    </>
  )
}

export default App