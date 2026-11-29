import { Search } from 'lucide-react';
import type { PropertyType, Purpose } from '@/data/properties';

interface HeroProps {
  onSearch: (type: PropertyType | 'Todos', purpose: Purpose) => void;
  searchType: PropertyType | 'Todos';
  searchPurpose: Purpose;
  setSearchType: (t: PropertyType | 'Todos') => void;
  setSearchPurpose: (p: Purpose) => void;
}

export default function Hero({
  onSearch,
  searchType,
  searchPurpose,
  setSearchType,
  setSearchPurpose,
}: HeroProps) {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/12848486/pexels-photo-12848486.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Casa moderna de frente para o mar"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-900/50 to-navy-950/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-lux pt-28 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 nav-blur border border-white/20 mb-6 animate-slideUp">
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
          <span className="text-white/90 text-xs font-medium tracking-widest uppercase">
            Litoral de Santa Catarina
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-semibold text-white leading-[1.1] max-w-4xl mx-auto animate-slideUp"
          style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
        >
          Encontre o seu refúgio
          <br />
          <span className="text-gradient-gold italic">exclusivo no litoral</span>
        </h1>

        <p
          className="mt-6 text-lg text-white/80 max-w-2xl mx-auto leading-relaxed animate-slideUp"
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          Imóveis de alto padrão em Itapoá e região. Casas, apartamentos e terrenos
          selecionados com a curadoria que você merece.
        </p>

        {/* Search Bar */}
        <div
          className="mt-10 max-w-3xl mx-auto animate-slideUp"
          style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
        >
          <div className="bg-white rounded-2xl shadow-2xl shadow-navy-950/30 p-2 sm:p-3 flex flex-col sm:flex-row items-stretch gap-2 sm:gap-3">
            {/* Type */}
            <div className="flex-1 text-left">
              <label className="block text-[11px] font-semibold text-navy-400 uppercase tracking-wider px-4 pt-2.5">
                Tipo
              </label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value as PropertyType | 'Todos')}
                className="w-full bg-transparent px-4 pb-2.5 pt-1 text-navy-900 font-medium text-sm focus:outline-none cursor-pointer"
              >
                <option value="Todos">Todos</option>
                <option value="Casa">Casa</option>
                <option value="Apartamento">Apartamento</option>
                <option value="Terreno">Terreno</option>
              </select>
            </div>

            <div className="hidden sm:block w-px bg-sand-100 my-2" />

            {/* Purpose */}
            <div className="flex-1 text-left">
              <label className="block text-[11px] font-semibold text-navy-400 uppercase tracking-wider px-4 pt-2.5">
                Finalidade
              </label>
              <select
                value={searchPurpose}
                onChange={(e) => setSearchPurpose(e.target.value as Purpose)}
                className="w-full bg-transparent px-4 pb-2.5 pt-1 text-navy-900 font-medium text-sm focus:outline-none cursor-pointer"
              >
                <option value="Comprar">Comprar</option>
                <option value="Alugar">Alugar</option>
              </select>
            </div>

            {/* Search Button */}
            <button
              onClick={() => onSearch(searchType, searchPurpose)}
              className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg group"
            >
              <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Buscar
            </button>
          </div>
        </div>

        {/* Scroll Hint */}
        <div
          className="mt-12 animate-slideUp"
          style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/50 text-xs uppercase tracking-widest">Explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
