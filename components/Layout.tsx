
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Map, Library, ExternalLink, LayoutDashboard, Terminal, Menu, X, ArrowUp } from 'lucide-react';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
      active ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-slate-600 hover:bg-slate-50'
    }`}
  >
    {icon}
    <span>{label}</span>
  </Link>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { to: '/', icon: <Terminal size={18} />, label: '首頁' },
    { to: '/roadmap', icon: <Map size={18} />, label: '學習路徑' },
    { to: '/content', icon: <BookOpen size={18} />, label: '教學中心' },
    { to: '/courses', icon: <ExternalLink size={18} />, label: '外部課程' },
    { to: '/projects', icon: <Library size={18} />, label: '專案展示' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/bottts/svg?seed=koala&backgroundColor=6366f1" alt="Koala Logo" className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-slate-900 tracking-tight leading-none">無尾熊學院</span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-widest mt-0.5">Koala Academy</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavItem 
                  key={link.to} 
                  {...link} 
                  active={location.pathname === link.to} 
                />
              ))}
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              <Link
                to="/dashboard"
                className="flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <NavItem 
                key={link.to} 
                {...link} 
                active={location.pathname === link.to} 
                onClick={() => setIsMenuOpen(false)}
              />
            ))}
            <Link
              to="/dashboard"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-2 px-4 py-3 bg-slate-900 text-white rounded-lg"
            >
              <LayoutDashboard size={18} />
              <span>我的 Dashboard</span>
            </Link>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Global Floating Actions */}
      <div className={`fixed bottom-24 right-6 z-50 transition-all duration-300 transform ${showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <button 
          onClick={scrollToTop}
          className="w-12 h-12 bg-white border border-slate-200 text-slate-600 rounded-full shadow-lg hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center justify-center group"
          title="回頂端"
        >
          <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">
                  <Terminal size={20} />
                </div>
                <span className="text-xl font-bold text-white">無尾熊學院</span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">
                致力於 AI 實戰與 Python 系統化教學。我們不直接販售課程，而是提供最專業的學習地圖，協助學習者在數位時代掌握關鍵技術。
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">快速連結</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/roadmap" className="hover:text-white transition-colors">學習路徑</Link></li>
                <li><Link to="/content" className="hover:text-white transition-colors">教學中心</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors">專案展示</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">追蹤我們</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs">
            © 2024 Koala Academy. All Rights Reserved. Not a Course Store, We are Your Learning Navigator.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
