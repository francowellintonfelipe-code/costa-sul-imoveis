import { useState, useEffect } from 'react';
import { Menu, X, Waves, MessageCircle, LogIn, LayoutGrid, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
  onNavigate: (section: string) => void;
  onLogin: () => void;
  onOpenPanel: () => void;
}

export default function Header({ onNavigate, onLogin, onOpenPanel }: HeaderProps) {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Início', section: 'inicio' },
    { label: 'Imóveis', section: 'imoveis' },
    { label: 'Lançamentos', section: 'lancamentos' },
    { label: 'Sobre Nós', section: 'sobre' },
  ];

  const handleNav = (section: string) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  const dark = scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 nav-blur shadow-lg shadow-navy-900/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-lux flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('inicio')}
          className="flex items-center gap-2.5 group"
        >
          <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
            scrolled ? 'bg-navy-900' : 'bg-white/10 nav-blur border border-white/20'
          }`}
        >
          <Waves className={`w-5 h-5 ${scrolled ? 'text-gold-400' : 'text-white'}`} strokeWidth={2} />
        </div>
        <div className="flex flex-col leading-none text-left">
          <span
            className={`font-serif text-xl font-semibold tracking-wide transition-colors duration-500 ${
              scrolled ? 'text-navy-900' : 'text-white'
            }`}
          >
            Costa Sul
          </span>
          <span
            className={`text-[10px] tracking-[0.25em] uppercase font-medium transition-colors duration-500 ${
              scrolled ? 'text-gold-600' : 'text-gold-300'
            }`}
          >
            Imóveis
          </span>
        </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.section}
              onClick={() => handleNav(item.section)}
              className={`text-sm font-medium transition-colors duration-300 relative group ${
                dark ? 'text-navy-700 hover:text-navy-900' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-300 ${
                  dark ? 'bg-gold-500' : 'bg-gold-300'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <button
                onClick={onOpenPanel}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  dark
                    ? 'bg-navy-50 text-navy-700 hover:bg-navy-900 hover:text-white'
                    : 'bg-white/10 nav-blur border border-white/20 text-white hover:bg-white/20'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                Meus Itens
              </button>
              <div className={`flex items-center gap-2 ${dark ? 'text-navy-700' : 'text-white'}`}>
                <UserIcon className="w-4 h-4 text-gold-500" />
                <span className="text-sm font-medium max-w-[120px] truncate">{user.nome}</span>
              </div>
              <button
                onClick={logout}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  dark ? 'text-navy-600 hover:bg-red-50 hover:text-red-600' : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <LogOut className="w-4 h-4" />
                Sair
              </button>
            </>
          ) : (
            <button
              onClick={onLogin}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                dark
                  ? 'text-navy-700 hover:bg-navy-50'
                  : 'bg-white/10 nav-blur border border-white/20 text-white hover:bg-white/20'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Entrar
            </button>
          )}
          <a
            href="https://wa.me/5547999999999?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20corretor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-gold-500/20 hover:shadow-xl hover:shadow-gold-500/30 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            Falar com Corretor
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-navy-900 hover:bg-navy-50' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white shadow-2xl border-t border-sand-100 animate-fadeIn">
          <nav className="container-lux py-6 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => handleNav(item.section)}
                className="text-left px-4 py-3 rounded-lg text-navy-700 hover:bg-navy-50 hover:text-navy-900 font-medium transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="h-px bg-sand-100 my-2" />
            {user ? (
              <>
                <div className="px-4 py-2 flex items-center gap-2 text-navy-700">
                  <UserIcon className="w-4 h-4 text-gold-500" />
                  <span className="text-sm font-medium truncate">{user.nome}</span>
                </div>
                <button
                  onClick={() => { onOpenPanel(); setMobileOpen(false); }}
                  className="text-left px-4 py-3 rounded-lg text-navy-700 hover:bg-navy-50 font-medium transition-colors flex items-center gap-2"
                >
                  <LayoutGrid className="w-4 h-4" />
                  Meus Itens
                </button>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </button>
              </>
            ) : (
              <button
                onClick={() => { onLogin(); setMobileOpen(false); }}
                className="text-left px-4 py-3 rounded-lg text-navy-700 hover:bg-navy-50 font-medium transition-colors flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Entrar
              </button>
            )}
            <a
              href="https://wa.me/5547999999999?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20corretor"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 bg-gold-500 text-white px-5 py-3 rounded-full text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Falar com Corretor
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
