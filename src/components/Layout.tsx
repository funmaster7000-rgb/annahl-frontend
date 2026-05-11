import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Shield, Zap, Globe, Users } from 'lucide-react';

const BeeLogo = () => (
  <svg viewBox="0 0 100 100" className="w-10 h-10">
    <defs>
      <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#D4AF37" />
        <stop offset="50%" stopColor="#F4D03F" />
        <stop offset="100%" stopColor="#D4AF37" />
      </linearGradient>
    </defs>
    {/* Bee Body */}
    <ellipse cx="50" cy="50" rx="25" ry="30" fill="url(#goldGradient)" />
    {/* Stripes */}
    <path d="M25 40 Q50 35 75 40" stroke="#0A0A0A" strokeWidth="4" fill="none" />
    <path d="M20 50 Q50 45 80 50" stroke="#0A0A0A" strokeWidth="5" fill="none" />
    <path d="M25 60 Q50 55 75 60" stroke="#0A0A0A" strokeWidth="4" fill="none" />
    {/* Wings */}
    <ellipse cx="35" cy="35" rx="15" ry="10" fill="white" fillOpacity="0.3" />
    <ellipse cx="65" cy="35" rx="15" ry="10" fill="white" fillOpacity="0.3" />
    <ellipse cx="30" cy="45" rx="12" ry="8" fill="white" fillOpacity="0.2" />
    <ellipse cx="70" cy="45" rx="12" ry="8" fill="white" fillOpacity="0.2" />
    {/* Eyes */}
    <circle cx="42" cy="40" r="3" fill="#0A0A0A" />
    <circle cx="58" cy="40" r="3" fill="#0A0A0A" />
  </svg>
);

const navItems = [
  { label: 'Аттракционлар', href: '/attractions' },
  { label: 'Лойиҳалар', href: '/projects' },
  { label: 'Сертификатлар', href: '/certificates' },
  { label: 'QR Паспорт', href: '/qr-passport' },
  { label: 'Бот', href: '/bot' },
];

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <BeeLogo />
              <div className="absolute inset-0 bg-gold/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gradient-gold tracking-wide">AN-NAHL</span>
              <span className="text-xs text-gray tracking-widest">AMUSEMENT</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  location.pathname === item.href
                    ? 'text-gold'
                    : 'text-white/70 hover:text-gold'
                }`}
              >
                {item.label}
                {location.pathname === item.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-gold to-neon-blue rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-gold text-black font-semibold rounded-lg hover:shadow-gold transition-all duration-300 hover:scale-105"
            >
              <Shield className="w-4 h-4" />
              Админ
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-gold transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`py-2 text-lg font-medium ${
                  location.pathname === item.href ? 'text-gold' : 'text-white/70'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin"
              className="mt-4 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-gold text-black font-semibold rounded-lg"
            >
              <Shield className="w-4 h-4" />
              Админ Панель
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-black">
        {/* Background Pattern */}
        <div className="absolute inset-0 honeycomb-bg opacity-30" />

        <div className="container mx-auto px-6 py-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-3">
                <BeeLogo />
                <div>
                  <span className="text-xl font-bold text-gradient-gold">AN-NAHL</span>
                  <p className="text-xs text-gray tracking-widest">AMUSEMENT</p>
                </div>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed">
                Узбекистондаги аттракционлар ягона базаси. Хавфсизлик ва сифат стандартлари.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 glass rounded-lg hover:border-gold/50 transition-colors">
                  <Globe className="w-5 h-5 text-white/70" />
                </a>
                <a href="#" className="p-2 glass rounded-lg hover:border-gold/50 transition-colors">
                  <svg className="w-5 h-5 text-white/70" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-gold font-semibold mb-4">Тезhavola</h4>
              <ul className="space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link to={item.href} className="text-white/60 hover:text-gold transition-colors text-sm">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-gold font-semibold mb-4">Хизматлар</h4>
              <ul className="space-y-3 text-sm text-white/60">
                <li>Аттракцион урнатиш</li>
                <li>Техник хизмат курсатиш</li>
                <li>Инспекция ва сертификация</li>
                <li>Запчаст етказиб бериш</li>
              </ul>
            </div>

            {/* Stats */}
            <div>
              <h4 className="text-gold font-semibold mb-4">Тсизим холати</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-white/60">Система фаол</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-4 h-4 text-gold" />
                  <span className="text-sm text-white/60">24/7 мониторинг</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-neon-blue" />
                  <span className="text-sm text-white/60">12 инспектор</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              2024 AN-NAHL AMUSEMENT. Барча хукуклар химолаланган.
            </p>
            <p className="text-white/30 text-xs font-mono">
              Powered by FUNMASTER SYSTEM v1.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}