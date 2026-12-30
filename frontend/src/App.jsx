import { BookOpen, BrainCircuit, GraduationCap, Layout } from 'lucide-react'
import CourseList from './components/CourseList'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">eLearnOcean</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600">Courses</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600">AI Tutors</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600">Exercises</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600">Community</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 px-3 py-2">Log in</button>
              <button className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
                Sign up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-white py-20 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
              Dive into the Ocean of <span className="text-indigo-600">AI-Smart Learning</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Experience a personalized educational journey powered by creative AI. From interactive exercises to smart learning paths.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2">
                Start Learning Now
              </button>
              <button className="bg-slate-50 text-slate-700 px-8 py-3.5 rounded-xl font-semibold border border-slate-200 hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                Explore AI Features
              </button>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <BrainCircuit className="text-indigo-600" />,
                  title: "Adaptive AI Paths",
                  desc: "Learning paths that evolve with your progress using generative AI models."
                },
                {
                  icon: <BookOpen className="text-indigo-600" />,
                  title: "Smart E-Library",
                  desc: "Context-aware search and summaries for all educational materials."
                },
                {
                  icon: <Layout className="text-indigo-600" />,
                  title: "Interactive Exercises",
                  desc: "Real-time feedback and dynamic problem generation for creative learning."
                }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-indigo-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Course List — fetches from Java backend */}
        <CourseList />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1 rounded text-white">
                <GraduationCap size={20} />
              </div>
              <span className="font-bold text-lg tracking-tight">eLearnOcean</span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} eLearnOcean. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Privacy</a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Terms</a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
