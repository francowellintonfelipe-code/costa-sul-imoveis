import { useState } from 'react';
import PropertyCard from './PropertyCard';
import type { Property, PropertyType, Purpose } from '@/data/properties';

interface PropertyGridProps {
  properties: Property[];
  filterType: PropertyType | 'Todos';
  filterPurpose: Purpose;
  onCardClick: (property: Property) => void;
}

export default function PropertyGrid({
  properties: allProperties,
  filterType,
  filterPurpose,
  onCardClick,
}: PropertyGridProps) {
  const [activeTab, setActiveTab] = useState<'Todos' | PropertyType>('Todos');

  const tabs: ('Todos' | PropertyType)[] = ['Todos', 'Casa', 'Apartamento', 'Terreno'];

  const filtered = allProperties.filter((p) => {
    const typeMatch = (activeTab === 'Todos' || p.type === activeTab) &&
      (filterType === 'Todos' || p.type === filterType);
    const purposeMatch = p.purpose === filterPurpose;
    return typeMatch && purposeMatch;
  });

  const handleTabChange = (tab: 'Todos' | PropertyType) => {
    setActiveTab(tab);
  };

  return (
    <section id="imoveis" className="py-24 bg-sand-50">
      <div className="container-lux">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="gold-line" />
            <span className="text-gold-600 text-sm font-semibold uppercase tracking-widest">
              Vitrine
            </span>
            <div className="gold-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-navy-900">
            Imóveis em Destaque
          </h2>
          <p className="mt-4 text-navy-500 max-w-2xl mx-auto text-base">
            Uma seleção criteriosa das melhores oportunidades do litoral catarinense,
            escolhidas para os mais exigentes padrões.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-navy-900 text-white shadow-lg shadow-navy-900/20'
                  : 'bg-white text-navy-600 hover:bg-navy-50 border border-sand-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, index) => (
              <div
                key={property.id}
                className="animate-slideUp"
                style={{ animationDelay: `${index * 0.08}s`, animationFillMode: 'both' }}
              >
                <PropertyCard property={property} onClick={onCardClick} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-navy-400 text-lg">
              Nenhum imóvel encontrado com esses filtros.
            </p>
            <p className="text-navy-300 text-sm mt-2">
              Tente alterar a finalidade ou o tipo de imóvel.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
