import Header from './components/Header'
import Hero from './components/Hero'
import DesignSection from './components/DesignSection'
import ProjectsSection from './components/ProjectsSection'
import WritingSection from './components/WritingSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <DesignSection />
        <ProjectsSection />
        <WritingSection />
      </main>
      <Footer />
    </div>
  )
}
