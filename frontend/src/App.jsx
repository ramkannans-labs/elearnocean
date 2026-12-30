import { useState } from 'react';
import {
  BookOpen,
  BrainCircuit,
  GraduationCap,
  Layout,
  Search,
  Menu,
  X,
  Zap,
  Users,
  Award,
  Library,
  Target,
  BookText
} from 'lucide-react';
import LiveFeed from './components/LiveFeed';
import AuthModal from './components/AuthModal';
import CourseList from './components/CourseList';

const pillars = [
  {
    id: 'departments',
    title: 'Departments',
    subtitle: 'Core Academic Subjects',
    icon: GraduationCap,
    color: 'bg-blue-500',
    bg: 'bg-blue-50',
    textColor: 'text-blue-600',
    hoverBg: 'hover:bg-blue-100',
    description: 'Computer Science, Electronics, Mechanical, Civil, AI & Data Science'
  },
  {
    id: 'gate',
    title: 'GATE Preparation',
    subtitle: 'Technical Exams & Mock Tests',
    icon: Target,
    color: 'bg-orange-500',
    bg: 'bg-orange-50',
    textColor: 'text-orange-600',
    hoverBg: 'hover:bg-orange-100',
    description: 'Subject-wise practice, Previous Year Questions, Mock Tests'
  },
  {
    id: 'placement',
    title: 'Placement Hub',
    subtitle: 'Career & Interview Prep',
    icon: Award,
    color: 'bg-green-500',
    bg: 'bg-green-50',
    textColor: 'text-green-600',
    hoverBg: 'hover:bg-green-100',
    description: 'Aptitude, Coding Interviews, Company Questions, Resume Builder'
  },
  {
    id: 'school',
    title: 'School Section',
    subtitle: 'Foundation & K-12 Learning',
    icon: BookText,
    color: 'bg-purple-500',
    bg: 'bg-purple-50',
    textColor: 'text-purple-600',
    hoverBg: 'hover:bg-purple-100',
    description: 'Mathematics, Science, Computer Fundamentals'
  },
  {
    id: 'syllabus',
    title: 'Syllabus & Curriculum',
    subtitle: 'Academic Roadmaps',
    icon: Layout,
    color: 'bg-indigo-500',
    bg: 'bg-indigo-50',
    textColor: 'text-indigo-600',
    hoverBg: 'hover:bg-indigo-100',
    description: 'Semester-wise guides, University guidelines, Exam schedules'
  },
  {
    id: 'ebooks',
    title: 'eBooks & Library',
    subtitle: 'Digital Learning Resources',
    icon: Library,
    color: 'bg-red-500',
    bg: 'bg-red-50',
    textColor: 'text-red-600',
    hoverBg: 'hover:bg-red-100',
    description: 'PDFs, Handwritten Notes, Cheat Sheets, Reference Books'
  }
];

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Live Feed Ticker - Always at Top */}
      <LiveFeed />

      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">eLearnOcean</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search courses, eBooks, GATE questions..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                />
              </div>
              <div className="hidden lg:flex items-center gap-6">
                {pillars.map((pillar) => (
                  <a
                    key={pillar.id}
                    href={`#${pillar.id}`}
                    className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
                  >
                    {pillar.title}
                  </a>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => { setAuthMode('login'); setIsAuthOpen(true); }}
                  className="text-sm font-medium text-slate-600 hover:text-indigo-600 px-3 py-2"
                >
                  Log in
                </button>
                <button
                  onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}
                  className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
                >
                  Sign up
                </button>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 hover:text-indigo-600"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-100">
              <div className="space-y-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                  />
                </div>
                {pillars.map((pillar) => (
                  <a
                    key={pillar.id}
                    href={`#${pillar.id}`}
                    className="block px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {pillar.title}
                  </a>
                ))}
                <div className="pt-4 flex flex-col gap-2">
                  <button
                    onClick={() => { setAuthMode('login'); setIsAuthOpen(true); setMobileMenuOpen(false); }}
                    className="text-left px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => { setAuthMode('register'); setIsAuthOpen(true); setMobileMenuOpen(false); }}
                    className="px-4 py-2 text-sm font-medium text-indigo-600"
                  >
                    Sign up
                  </button>
                </div>
              </div>
            </div>
          )}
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
              <button
                onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}
                className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
              >
                <Zap size={20} />
                Start Learning Now
              </button>
              <button className="bg-slate-50 text-slate-700 px-8 py-3.5 rounded-xl font-semibold border border-slate-200 hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                <BookOpen size={20} />
                Explore AI Features
              </button>
            </div>
          </div>
        </section>

        {/* 6 Core Pillars - Navigation Grid */}
        <section id="pillars" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Explore Our Learning Universe</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Six comprehensive pillars covering every aspect of your academic and career journey
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  id={pillar.id}
                  className={`bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden ${pillar.bg}`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${pillar.color} text-white group-hover:scale-110 transition-transform`}>
                    <pillar.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{pillar.title}</h3>
                  <p className="text-sm font-medium mb-3">{pillar.subtitle}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5 line-clamp-2">{pillar.description}</p>
                  <button
                    onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}
                    className={`text-sm font-semibold flex items-center gap-1 ${pillar.textColor} ${pillar.hoverBg} px-3 py-2 rounded-lg transition-colors`}
                  >
                    Explore <span className="text-lg">→</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose eLearnOcean?</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                AI-powered features that transform how you learn and prepare
              </p>
            </div>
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
                },
                {
                  icon: <Users className="text-indigo-600" />,
                  title: "Peer Learning",
                  desc: "Connect with study groups, discussion forums, and collaborative projects."
                },
                {
                  icon: <Award className="text-indigo-600" />,
                  title: "Placement Ready",
                  desc: "Company-specific prep, mock interviews, and resume optimization tools."
                },
                {
                  icon: <Zap className="text-indigo-600" />,
                  title: "Real-time Analytics",
                  desc: "Track your progress with detailed insights and personalized recommendations."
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

        {/* CTA Section */}
        <section className="py-20 bg-indigo-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-8">
              Join thousands of students who are already using AI-smart learning to ace their exams and land dream jobs.
            </p>
            <button
              onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}
              className="bg-white text-indigo-600 px-8 py-3.5 rounded-xl font-semibold hover:bg-indigo-50 transition-all shadow-lg flex items-center justify-center gap-2 mx-auto"
            >
              <Zap size={20} />
              Get Started Free
            </button>
          </div>
        </section>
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
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm">Privacy</a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm">Terms</a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
      />
    </div>
  )
}

export default App