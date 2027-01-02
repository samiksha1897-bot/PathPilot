import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <section className="py-16 px-6 bg-slate-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Explore Career Paths
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card
            title="Frontend Developer"
            description="Build attractive and interactive websites using modern web technologies."
            skills="HTML, CSS, JavaScript, React"
          />

          <Card
            title="Data Scientist"
            description="Analyse data and discover useful insights to solve real-world problems."
            skills="Python, Statistics, SQL, Machine Learning"
          />

          <Card
            title="AI/ML Engineer"
            description="Develop intelligent applications using artificial intelligence and machine learning."
            skills="Python, ML, Deep Learning, Mathematics"
          />
        </div>
      </section>

      <Footer />
    </>
  )
}

export default App