import { useState, useEffect, useRef } from 'react';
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
  BookText,
  ShieldCheck,
  User,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import LiveFeed from './components/LiveFeed';
import AuthModal from './components/AuthModal';
import CourseList from './components/CourseList';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import SyllabusBrowser from './components/SyllabusBrowser';
import SyllabusUpload from './components/SyllabusUpload';
import AdminDashboard from './components/AdminDashboard';
import Profile from './components/Profile';
import GateQuiz from './components/GateQuiz';
import ResourceLibrary from './components/ResourceLibrary';
import ResourceUpload from './components/ResourceUpload';
import CommunityHub from './components/CommunityHub';
import { ebookService, placementService, schoolService } from './services/api';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import './index.css';

const pillars = [
  {
    id: 'ai-deeplearning',
    title: 'AI Deep Learning',
    subtitle: 'AI & Machine Learning',
    icon: BrainCircuit,
    color: 'bg-violet-500',
    bg: 'bg-violet-50',
    textColor: 'text-violet-600',
    hoverBg: 'hover:bg-violet-100',
    description: 'Deep learning, neural networks, NLP, computer vision and AI fundamentals'
  },
  {
    id: 'departments',
    title: 'College Section',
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
    id: 'ebooks',
    title: 'eBooks & Library',
    subtitle: 'Digital Learning Resources',
    icon: Library,
    color: 'bg-red-500',
    bg: 'bg-red-50',
    textColor: 'text-red-600',
    hoverBg: 'hover:bg-red-100',
    description: 'PDFs, Handwritten Notes, Cheat Sheets, Reference Books'
  },
  {
    id: 'community',
    title: 'Community Hub',
    subtitle: 'Request Files & Leaderboard',
    icon: Users,
    color: 'bg-indigo-500',
    bg: 'bg-indigo-50',
    textColor: 'text-indigo-600',
    hoverBg: 'hover:bg-indigo-100',
    description: 'Request latest files, vote on requests, contributor leaderboard'
  }
];

// Inner component that has access to AuthContext
function AppInner() {
  const { user, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('hero');
  const [uploadType, setUploadType] = useState(null);
  const location = useLocation();
  const contentRef = useRef(null);

  // Navigate to a pillar section and scroll it into view
  const navigateTo = (section) => {
    setCurrentSection(section);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Live Feed Ticker - Right sidebar (running) */}
      <LiveFeed />

      <div className="lg:pr-64">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Link to="/" className="flex items-center gap-2">
                <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
                  <GraduationCap size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight">eLearnOcean</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search courses, eBooks, GATE questions..."
                  className="w-full pl-14 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-base"
                />
              </div>
              <div className="hidden lg:flex items-center gap-6">
                {pillars.map((pillar) => (
                  <button
                    key={pillar.id}
                    onClick={() => navigateTo(pillar.id)}
                    className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
                  >
                    {pillar.title}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4">
                {user ? (
                  <div className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-indigo-600" />
                      </div>
                      <span>{user.email?.split('@')[0] || 'User'}</span>
                      <ChevronDown size={16} className="text-slate-400" />
                    </button>
                    {userMenuOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-100 shadow-lg py-2 z-50">
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <User size={18} />
                          Profile
                        </Link>
                        {user.role === 'ADMIN' && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <ShieldCheck size={18} />
                            Admin Dashboard
                          </Link>
                        )}
                        <hr className="my-2 border-slate-100" />
                        <button
                          onClick={() => { logout(); setUserMenuOpen(false); }}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                        >
                          <LogOut size={18} />
                          Log out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => setIsAuthOpen(true)}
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
                  </>
                )}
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
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileMenuOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl p-6">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute -top-2 -right-2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col gap-4 pt-4">
              {pillars.map((pillar) => (
                <button
                  key={pillar.id}
                  onClick={() => { setMobileMenuOpen(false); navigateTo(pillar.id); }}
                  className="text-sm font-medium text-slate-600 hover:text-indigo-600 text-left"
                >
                  {pillar.title}
                </button>
              ))}
              {user ? (
                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <User size={18} /> Profile
                  </Link>
                  {user.role === 'ADMIN' && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <ShieldCheck size={18} /> Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); }}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <LogOut size={18} /> Log out
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <button
                    onClick={() => { setIsAuthOpen(true); setMobileMenuOpen(false); }}
                    className="text-left text-sm font-medium text-slate-600 hover:text-indigo-600 px-3 py-2"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => { setAuthMode('register'); setIsAuthOpen(true); setMobileMenuOpen(false); }}
                    className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
                  >
                    Sign up
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={
            <>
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
                          onClick={() => navigateTo(pillar.id)}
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
                    ].map((feature, idx) => (
                      <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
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

              {/* Section content based on current pillar click */}
              <section id="pillar-content" ref={contentRef} className="py-20 scroll-mt-16">
                {currentSection === 'hero' && (
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-2xl text-slate-600 text-center">
                      Welcome to eLearnOcean — your AI-powered learning platform.
                    </p>
                  </div>
                )}
                {currentSection === 'departments' && (
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-2xl text-slate-600 text-center">
                      College Section — Academic departments listing
                    </p>
                    <div className="mt-12">
                      <SyllabusBrowser />
                    </div>
                  </div>
                )}
                {currentSection === 'gate' && <GateQuiz />}
                {currentSection === 'placement' && (
                  <div>
                    <div className="flex justify-end mb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <button onClick={() => setUploadType('placement')} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2">
                        <BookText size={18} /> Upload Resource
                      </button>
                    </div>
                    <ResourceLibrary resourceService={placementService} title="Placement Hub" subtitle="Career & Interview Prep" uploadPath="/uploads/placements" downloadBase="placements" />
                  </div>
                )}
                {currentSection === 'school' && (
                  <div>
                    <div className="flex justify-end mb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <button onClick={() => setUploadType('school')} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2">
                        <BookText size={18} /> Upload Resource
                      </button>
                    </div>
                    <ResourceLibrary resourceService={schoolService} title="School Section" subtitle="Foundation & K-12 Resources" uploadPath="/uploads/schools" downloadBase="schools" />
                  </div>
                )}
                {currentSection === 'syllabus' && (
                  <SyllabusBrowser />
                )}
                {currentSection === 'ebooks' && (
                  <div>
                    <div className="flex justify-end mb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <button onClick={() => setUploadType('ebook')} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2">
                        <BookText size={18} /> Upload Resource
                      </button>
                    </div>
                    <ResourceLibrary resourceService={ebookService} title="eBooks & Library" subtitle="Digital Learning Resources" uploadPath="/uploads/ebooks" downloadBase="ebooks" />
                  </div>
                )}
                {currentSection === 'community' && <CommunityHub />}
              </section>
            </>
          } />
          <Route path="/syllabus" element={<SyllabusBrowser />} />
          <Route path="/syllabus/upload" element={<SyllabusUpload />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/gate" element={<GateQuiz />} />
          <Route path="/courses" element={<CourseList />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>

      </div>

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
              <Link to="/syllabus" className="text-slate-400 hover:text-indigo-600 transition-colors text-sm">Syllabus &amp; Curriculum</Link>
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
      {/* Upload Modal */}
      {uploadType && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <ResourceUpload
            resourceService={uploadType === 'ebook' ? ebookService : uploadType === 'placement' ? placementService : schoolService}
            uploadDir={uploadType === 'ebook' ? 'ebooks' : uploadType === 'placement' ? 'placements' : 'schools'}
            onClose={() => setUploadType(null)}
            onSuccess={() => setUploadType(null)}
          />
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}

export default App;