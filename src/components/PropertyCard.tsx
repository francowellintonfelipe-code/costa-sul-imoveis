import { BedDouble, Bath, Car, Ruler, Star, MapPin, ArrowRight } from 'lucide-react';
import type { Property } from '@/data/properties';

interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
}

const badgeStyles: Record<string, string> = {
  'Frente Mar': 'bg-navy-900 text-white',
  'Oportunidade': 'bg-gold-500 text-white',
  'Lançamento': 'bg-emerald-600 text-white',
};

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
    <article
      onClick={() => onClick(property)}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-navy-900/5 hover:shadow-2xl hover:shadow-navy-900/10 transition-all duration-500 cursor-pointer hover:-translate-y-1.5 border border-sand-100/60"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-64">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg ${badgeStyles[property.badge]}`}
          >
            <Star className="w-3 h-3 fill-current" />
            {property.badge}
          </span>
        </div>

        {/* Purpose tag */}
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-white/90 nav-blur text-navy-800">
            {property.purpose}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-serif text-2xl font-semibold drop-shadow-lg">
            {property.priceLabel}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold text-navy-900 mb-1.5 leading-snug">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-navy-400 mb-4">
          <MapPin className="w-3.5 h-3.5 text-gold-500" />
          <span className="text-sm">{property.location} · {property.city}</span>
        </div>

        {/* Specs */}
        <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-navy-600 text-sm mb-4">
          {property.bedrooms > 0 && (
            <span className="inline-flex items-center gap-1.5" title="Quartos">
              <BedDouble className="w-4 h-4 text-navy-400" />
              {property.bedrooms}
            </span>
          )}
          {property.suites > 0 && (
            <span className="inline-flex items-center gap-1.5" title="Suítes">
              <span className="text-xs font-bold text-gold-500">S</span>
              {property.suites}
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="inline-flex items-center gap-1.5" title="Banheiros">
              <Bath className="w-4 h-4 text-navy-400" />
              {property.bathrooms}
            </span>
          )}
          {property.parking > 0 && (
            <span className="inline-flex items-center gap-1.5" title="Vagas">
              <Car className="w-4 h-4 text-navy-400" />
              {property.parking}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5" title="Área">
            <Ruler className="w-4 h-4 text-navy-400" />
            {property.area} m²
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick(property);
          }}
          className="w-full inline-flex items-center justify-center gap-2 bg-navy-50 hover:bg-navy-900 text-navy-700 hover:text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group/btn"
        >
          Ver Detalhes
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </article>
  );
}
