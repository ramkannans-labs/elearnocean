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
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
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

// ---------------------------------------------------------------------------
// Section / pillar definitions
// ---------------------------------------------------------------------------
const topLevelSections = [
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
    color: 'bg-ocean-500',
    bg: 'bg-ocean-50',
    textColor: 'text-ocean-600',
    hoverBg: 'hover:bg-ocean-100',
    description: 'Request latest files, vote on requests, contributor leaderboard'
  }
];

const educationSections = [
  {
    id: 'college',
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
    id: 'school',
    title: 'School Section',
    subtitle: 'Foundation & K-12 Learning',
    icon: BookText,
    color: 'bg-purple-500',
    bg: 'bg-purple-50',
    textColor: 'text-purple-600',
    hoverBg: 'hover:bg-purple-100',
    description: 'Mathematics, Science, Computer Fundamentals'
  }
];

const placementsSections = [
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
    id: 'gate',
    title: 'GATE Preparation',
    subtitle: 'Technical Exams & Mock Tests',
    icon: Target,
    color: 'bg-orange-500',
    bg: 'bg-orange-50',
    textColor: 'text-orange-600',
    hoverBg: 'hover:bg-orange-100',
    description: 'Subject-wise practice, Previous Year Questions, Mock Tests'
  }
];

const allSections = [...topLevelSections, ...educationSections, ...placementsSections];
const sectionById = Object.fromEntries(allSections.map((s) => [s.id, s]));

// ---------------------------------------------------------------------------
// Dropdown tab (Education / Placements) — manages its own open state + click-outside
// ---------------------------------------------------------------------------
function DropdownTab({ label, items, icon: Icon, activeId, onSelect }) {
  const [open, setOpen] = useState(false);
  const activeItem = items.find((i) => i.id === activeId);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (event) => {
      // Only close when clicking outside the whole dropdown toggle + menu.
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
          open || activeItem
            ? 'bg-ocean-600 text-white shadow-sm shadow-ocean-200'
            : 'text-deep-600 hover:bg-deep-100 hover:text-ocean-600'
        }`}
      >
        <Icon size={16} className={open || activeItem ? 'text-white' : 'text-deep-400'} />
        <span>{label}</span>
        {activeItem && <span className="text-xs font-medium opacity-90">· {activeItem.title}</span>}
        <ChevronDown size={14} className={`ml-1 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-50 w-60 rounded-xl border border-deep-100 bg-white py-2 shadow-xl">
          <p className="px-4 py-1.5 caption font-display tracking-wider text-deep-400 uppercase">{label}</p>
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { setOpen(false); onSelect(item.id); }}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors ${
                  active
                    ? 'bg-ocean-50 font-semibold text-ocean-700'
                    : 'text-deep-600 hover:bg-deep-50 hover:text-ocean-600'
                }`}
              >
                <item.icon size={16} className={active ? 'text-ocean-600' : 'text-deep-400'} />
                <span>
                  <span className="block">{item.title}</span>
                  <span className={`block caption ${active ? 'text-ocean-500' : 'text-deep-400'}`}>
                    {item.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inner component that has access to AuthContext
// ---------------------------------------------------------------------------
function AppInner() {
  const { user, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('hero');
  const [uploadType, setUploadType] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const contentRef = useRef(null);

  const navigateTo = (section) => {
    // Always make sure we are on the home route where pillar content lives
    if (location.pathname !== '/') navigate('/');
    setCurrentSection(section);
  };

  // Scroll the active pillar into view once the content (and route) are rendered.
  useEffect(() => {
    if (currentSection === 'hero') return;
    const id = window.requestAnimationFrame(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(id);
  }, [currentSection, location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  const isActive = (id) => currentSection === id;

  const NavButton = ({ id }) => {
    const section = sectionById[id];
    if (!section) return null;
    return (
      <button
        type="button"
        onClick={() => navigateTo(id)}
        className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
          isActive(id)
            ? 'bg-ocean-600 text-white shadow-sm shadow-ocean-200'
            : 'text-deep-600 hover:bg-deep-100 hover:text-ocean-600'
        }`}
      >
        <section.icon size={16} className={isActive(id) ? 'text-white' : 'text-deep-400'} />
        <span>{section.title}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-body antialiased">
      <LiveFeed />

      <div className="lg:pr-64">
        <header className="bg-deep-50/95 backdrop-blur border-b border-deep-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Row 1: logo + enlarged search + auth */}
            <div className="flex items-center gap-4 h-16">
              <Link to="/" className="flex items-center gap-2 shrink-0">
                <div className="bg-ocean-600 p-1.5 rounded-lg text-white">
                  <GraduationCap size={24} />
                </div>
                <span className="heading-sm font-display text-deep-900 tracking-tight">eLearnOcean</span>
              </Link>

              <div className="relative flex-1 max-w-3xl mx-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-deep-400" />
                <input
                  type="text"
                  placeholder="Search courses, eBooks, GATE questions..."
                  className="w-full pl-14 pr-4 py-3 bg-deep-50 border border-deep-200 rounded-xl focus:ring-2 focus:ring-ocean-500 focus:border-transparent outline-none text-base transition-shadow"
                />
              </div>

              <div className="hidden lg:flex items-center gap-4 shrink-0">
                {user ? (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-deep-600 hover:text-ocean-600 rounded-lg hover:bg-deep-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-ocean-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-ocean-600" />
                      </div>
                      <span>{user.email?.split('@')[0] || 'User'}</span>
                      <ChevronDown size={16} className="text-deep-400" />
                    </button>
                    {userMenuOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-deep-100 shadow-lg py-2 z-50">
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-deep-700 hover:bg-deep-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <User size={18} /> Profile
                        </Link>
                        {user.role === 'ADMIN' && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-deep-700 hover:bg-deep-50"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <ShieldCheck size={18} /> Admin Dashboard
                          </Link>
                        )}
                        <hr className="my-2 border-deep-100" />
                        <button
                          type="button"
                          onClick={() => { logout(); setUserMenuOpen(false); }}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
                        >
                          <LogOut size={18} /> Log out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsAuthOpen(true)}
                      className="text-sm font-medium text-deep-600 hover:text-ocean-600 px-3 py-2"
                    >
                      Log in
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}
                      className="bg-ocean-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-ocean-700 transition-colors shadow-sm shadow-ocean-200"
                    >
                      Sign up
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Row 2: navigation */}
            <nav className="hidden lg:flex items-center gap-1.5 pb-3 overflow-x-auto">
              <NavButton id="ai-deeplearning" />
              <DropdownTab
                label="Education"
                items={educationSections}
                icon={GraduationCap}
                activeId={currentSection}
                onSelect={navigateTo}
              />
              <DropdownTab
                label="Placements"
                items={placementsSections}
                icon={Target}
                activeId={currentSection}
                onSelect={navigateTo}
              />
              <NavButton id="ebooks" />
              <NavButton id="community" />
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-deep-600 hover:text-ocean-600"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileMenuOpen(false)}>
            <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl p-6 overflow-y-auto">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute -top-2 -right-2 p-1 text-deep-400 hover:text-deep-600"
              >
                <X size={24} />
              </button>
              <div className="flex flex-col gap-1 pt-4">
                {allSections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => { setMobileMenuOpen(false); navigateTo(section.id); }}
                    className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors ${
                      isActive(section.id) ? 'bg-ocean-50 font-semibold text-ocean-700' : 'text-deep-600 hover:text-ocean-600'
                    }`}
                  >
                    <section.icon size={18} />
                    <span className="flex-1 text-left">{section.title}</span>
                  </button>
                ))}
                <hr className="my-3 border-deep-100" />
                {user ? (
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-deep-700 hover:bg-deep-50 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User size={18} /> Profile
                    </Link>
                    {user.role === 'ADMIN' && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-deep-700 hover:bg-deep-50 rounded-lg"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <ShieldCheck size={18} /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => { logout(); setMobileMenuOpen(false); }}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <LogOut size={18} /> Log out
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => { setIsAuthOpen(true); setMobileMenuOpen(false); }}
                      className="text-left text-sm font-medium text-deep-600 hover:text-ocean-600 px-3 py-2"
                    >
                      Log in
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setIsAuthOpen(true); setMobileMenuOpen(false); }}
                      className="bg-ocean-600 text-white text-sm font-medium px-4 py-2 rounded-lg"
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
                <section className="relative bg-ocean-50 border-b border-deep-100 py-16 overflow-hidden">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-flex items-center gap-2 bg-ocean-100 text-ocean-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                      <Zap size={14} className="text-ocean-600" /> AI-Powered Learning Platform
                    </span>
                    <h1 className="heading-xl font-display text-deep-900 tracking-tight mb-6">
                      Dive into the Ocean of <span className="text-ocean-600">AI-Smart Learning</span>
                    </h1>
                    <p className="body-lg text-deep-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                      Experience a personalized educational journey powered by creative AI. From interactive exercises to smart learning paths.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => { setAuthMode('register'); setIsAuthOpen(true); }}
                        className="bg-ocean-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-ocean-700 transition-all shadow-elevated shadow-ocean-200 flex items-center justify-center gap-2"
                      >
                        <Zap size={20} className="text-white" />
                        Start Learning Now
                      </button>
                      <button
                        type="button"
                        className="bg-white text-deep-700 px-8 py-3.5 rounded-xl font-semibold border border-deep-200 hover:bg-deep-50 transition-all flex items-center justify-center gap-2"
                      >
                        <BookOpen size={20} />
                        Explore AI Features
                      </button>
                    </div>
                  </div>
                </section>

                {/* Section Grid */}
                <section id="pillars" className="py-20 bg-deep-50">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h2 className="heading-lg font-display text-deep-900 mb-4">Explore Our Learning Universe</h2>
                      <p className="body-base text-deep-600 max-w-2xl mx-auto">
                        AI Deep Learning, College & School sections, Placement Hub, GATE Prep, eBooks and Community.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {allSections.map((section) => (
                        <div
                          key={section.id}
                          id={section.id}
                          className={`bg-white p-6 rounded-2xl border border-deep-100 shadow-card hover:shadow-elevated transition-all group relative overflow-hidden ${section.bg}`}
                        >
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${section.color} text-white group-hover:scale-110 transition-transform`}>
                            <section.icon size={28} />
                          </div>
                          <h3 className="heading-sm font-display text-deep-900 mb-1">{section.title}</h3>
                          <p className="caption text-medium mb-3">{section.subtitle}</p>
                          <p className="text-deep-600 text-sm leading-relaxed mb-5 line-clamp-2">{section.description}</p>
                          <button
                            type="button"
                            onClick={() => navigateTo(section.id)}
                            className={`text-sm font-semibold flex items-center gap-1 ${section.textColor} ${section.hoverBg} px-3 py-2 rounded-lg transition-colors`}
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
                      <h2 className="heading-lg font-display text-deep-900 mb-4">Why Choose eLearnOcean?</h2>
                      <p className="body-base text-deep-600 max-w-2xl mx-auto">
                        AI-powered features that transform how you learn and prepare
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {[
                        { icon: <BrainCircuit className="text-ocean-600" />, title: 'Adaptive AI Paths', desc: 'Learning paths that evolve with your progress using generative AI models.' },
                        { icon: <BookOpen className="text-ocean-600" />, title: 'Smart E-Library', desc: 'Context-aware search and summaries for all educational materials.' },
                        { icon: <Layout className="text-ocean-600" />, title: 'Interactive Exercises', desc: 'Real-time feedback and dynamic problem generation for creative learning.' },
                        { icon: <Users className="text-ocean-600" />, title: 'Peer Learning', desc: 'Connect with study groups, discussion forums, and collaborative projects.' },
                        { icon: <Award className="text-ocean-600" />, title: 'Placement Ready', desc: 'Company-specific prep, mock interviews, and resume optimization tools.' },
                        { icon: <Zap className="text-ocean-600" />, title: 'Real-time Analytics', desc: 'Track your progress with detailed insights and personalized recommendations.' }
                      ].map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-deep-100 shadow-card hover:shadow-elevated transition-shadow">
                          <div className="bg-ocean-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                            {feature.icon}
                          </div>
                          <h3 className="heading-sm font-display text-deep-900 mb-3">{feature.title}</h3>
                          <p className="body-base text-deep-600 leading-relaxed">{feature.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section content based on current pillar click */}
                <section id="pillar-content" ref={contentRef} className="py-20 scroll-mt-16">
                  {currentSection === 'hero' && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <p className="body-lg text-deep-600 text-center">
                        Welcome to eLearnOcean — your AI-powered learning platform.
                      </p>
                    </div>
                  )}
                  {currentSection === 'ai-deeplearning' && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h2 className="heading-lg font-display text-deep-900 mb-6">AI Deep Learning</h2>
                      <p className="body-base text-deep-600 mb-8 max-w-2xl">
                        Explore deep learning, neural networks, NLP, computer vision and AI fundamentals. Curated resources and courses to get you started with modern AI.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                          { title: 'Neural Networks', desc: 'Multi-layer perceptrons, backpropagation, activation functions.' },
                          { title: 'NLP', desc: 'Transformers, BERT, GPT, tokenization, language modeling.' },
                          { title: 'Computer Vision', desc: 'CNNs, object detection, image segmentation, OpenCV.' }
                        ].map((item, idx) => (
                          <div key={idx} className="bg-white p-6 rounded-xl border border-deep-100 shadow-card hover:shadow-elevated transition-shadow">
                            <h3 className="heading-sm font-display text-deep-900 mb-2">{item.title}</h3>
                            <p className="body-base text-deep-600 text-sm">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {currentSection === 'college' && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h2 className="heading-lg font-display text-deep-900 mb-6">College Section</h2>
                      <p className="body-base text-deep-600 mb-8 max-w-2xl">Core academic subjects and syllabi for engineering departments.</p>
                      <SyllabusBrowser />
                    </div>
                  )}
                  {currentSection === 'school' && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h2 className="heading-lg font-display text-deep-900 mb-6">School Section</h2>
                      <p className="body-base text-deep-600 mb-8 max-w-2xl">Foundation &amp; K-12 learning resources.</p>
                      <div className="flex justify-end mb-4">
                        <button
                          type="button"
                          onClick={() => setUploadType('school')}
                          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2"
                        >
                          <BookText size={18} /> Upload Resource
                        </button>
                      </div>
                      <ResourceLibrary resourceService={schoolService} title="School Section" subtitle="Foundation & K-12 Resources" uploadPath="/uploads/schools" downloadBase="schools" />
                    </div>
                  )}
                  {currentSection === 'gate' && <GateQuiz />}
                  {currentSection === 'placement' && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h2 className="heading-lg font-display text-deep-900 mb-6">Placement Hub</h2>
                      <p className="body-base text-deep-600 mb-8 max-w-2xl">Career &amp; interview preparation resources.</p>
                      <div className="flex justify-end mb-4">
                        <button
                          type="button"
                          onClick={() => setUploadType('placement')}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
                        >
                          <BookText size={18} /> Upload Resource
                        </button>
                      </div>
                      <ResourceLibrary resourceService={placementService} title="Placement Hub" subtitle="Career & Interview Prep" uploadPath="/uploads/placements" downloadBase="placements" />
                    </div>
                  )}
                  {currentSection === 'syllabus' && <SyllabusBrowser />}
                  {currentSection === 'ebooks' && (
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h2 className="heading-lg font-display text-deep-900 mb-6">eBooks & Library</h2>
                      <p className="body-base text-deep-600 mb-8 max-w-2xl">PDFs, handwritten notes, cheat sheets and reference books.</p>
                      <div className="flex justify-end mb-4">
                        <button
                          type="button"
                          onClick={() => setUploadType('ebook')}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2"
                        >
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
      <footer className="bg-deep-50 border-t border-deep-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-ocean-600 p-1 rounded text-white">
                <GraduationCap size={20} />
              </div>
              <span className="font-bold text-lg tracking-tight text-deep-900">eLearnOcean</span>
            </div>
            <p className="caption text-deep-500">
              &copy; {new Date().getFullYear()} eLearnOcean. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/syllabus" className="caption text-deep-400 hover:text-ocean-600 transition-colors">Syllabus &amp; Curriculum</Link>
              <a href="#" className="caption text-deep-400 hover:text-ocean-600 transition-colors">Privacy</a>
              <a href="#" className="caption text-deep-400 hover:text-ocean-600 transition-colors">Terms</a>
              <a href="#" className="caption text-deep-400 hover:text-ocean-600 transition-colors">Contact</a>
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
