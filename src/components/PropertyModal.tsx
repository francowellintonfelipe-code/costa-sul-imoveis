import { useState, useEffect } from 'react';
import {
  X,
  BedDouble,
  Bath,
  Car,
  Ruler,
  MapPin,
  Check,
  Calendar,
  User,
  Phone,
  ChevronLeft,
  ChevronRight,
  Building,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import type { Property } from '@/data/properties';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [form, setForm] = useState({ name: '', whatsapp: '', date: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (property) {
      setGalleryIndex(0);
      setSubmitted(false);
      setForm({ name: '', whatsapp: '', date: '' });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [property]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (property) {
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }
  }, [property, onClose]);

  if (!property) return null;

  const nextImage = () => setGalleryIndex((i) => (i + 1) % property.gallery.length);
  const prevImage = () => setGalleryIndex((i) => (i - 1 + property.gallery.length) % property.gallery.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-navy-950/80 nav-blur" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-none sm:rounded-2xl shadow-2xl w-full max-w-5xl max-h-screen sm:max-h-[92vh] overflow-y-auto scrollbar-hide animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 nav-blur flex items-center justify-center text-navy-900 hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery */}
        <div className="relative h-72 sm:h-96 overflow-hidden rounded-none sm:rounded-t-2xl">
          <img
            src={property.gallery[galleryIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />

          {/* Gallery controls */}
          {property.gallery.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 nav-blur flex items-center justify-center text-navy-900 hover:bg-white transition-all duration-300 shadow-lg hover:scale-110"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 nav-blur flex items-center justify-center text-navy-900 hover:bg-white transition-all duration-300 shadow-lg hover:scale-110"
                aria-label="Próxima"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {property.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setGalleryIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === galleryIndex ? 'w-8 bg-gold-400' : 'w-1.5 bg-white/60'
                    }`}
                    aria-label={`Foto ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gold-500 text-white shadow-lg">
              {property.badge}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Title + Price */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900 leading-snug">
                {property.title}
              </h2>
              <div className="flex items-center gap-1.5 text-navy-400 mt-2">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span className="text-sm">{property.location} · {property.city}</span>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-2xl sm:text-3xl font-serif font-semibold text-navy-900">
                {property.priceLabel}
              </p>
              <p className="text-sm text-navy-400 mt-1">{property.purpose}</p>
            </div>
          </div>

          {/* Specs bar */}
          <div className="flex items-center flex-wrap gap-x-6 gap-y-3 bg-sand-50 rounded-xl p-4 mb-6">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-2">
                <BedDouble className="w-5 h-5 text-gold-600" />
                <div>
                  <p className="text-navy-900 font-semibold text-sm">{property.bedrooms}</p>
                  <p className="text-navy-400 text-xs">Quartos</p>
                </div>
              </div>
            )}
            {property.suites > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-gold-600 font-bold text-lg w-5 text-center">S</span>
                <div>
                  <p className="text-navy-900 font-semibold text-sm">{property.suites}</p>
                  <p className="text-navy-400 text-xs">Suítes</p>
                </div>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center gap-2">
                <Bath className="w-5 h-5 text-gold-600" />
                <div>
                  <p className="text-navy-900 font-semibold text-sm">{property.bathrooms}</p>
                  <p className="text-navy-400 text-xs">Banheiros</p>
                </div>
              </div>
            )}
            {property.parking > 0 && (
              <div className="flex items-center gap-2">
                <Car className="w-5 h-5 text-gold-600" />
                <div>
                  <p className="text-navy-900 font-semibold text-sm">{property.parking}</p>
                  <p className="text-navy-400 text-xs">Vagas</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Ruler className="w-5 h-5 text-gold-600" />
              <div>
                <p className="text-navy-900 font-semibold text-sm">{property.area}</p>
                <p className="text-navy-400 text-xs">m²</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-serif text-lg font-semibold text-navy-900 mb-3">
              Descrição
            </h3>
            <p className="text-navy-600 leading-relaxed text-sm">
              {property.description}
            </p>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h3 className="font-serif text-lg font-semibold text-navy-900 mb-4">
              Diferenciais
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 text-navy-700 text-sm"
                >
                  <span className="w-5 h-5 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-gold-700" strokeWidth={3} />
                  </span>
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Costs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 bg-navy-50 rounded-xl p-4">
              <Building className="w-5 h-5 text-navy-600" />
              <div>
                <p className="text-navy-400 text-xs uppercase tracking-wider">Condomínio</p>
                <p className="text-navy-900 font-semibold text-sm">{property.condo}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-navy-50 rounded-xl p-4">
              <FileText className="w-5 h-5 text-navy-600" />
              <div>
                <p className="text-navy-400 text-xs uppercase tracking-wider">IPTU</p>
                <p className="text-navy-900 font-semibold text-sm">{property.iptu}</p>
              </div>
            </div>
          </div>

          {/* Visit Form */}
          <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-5">
              <Calendar className="w-5 h-5 text-gold-400" />
              <h3 className="font-serif text-xl font-semibold text-white">
                Agendar Visita
              </h3>
            </div>

            {submitted ? (
              <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-xl p-6 text-center animate-scaleIn">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                <p className="text-emerald-300 font-semibold text-base">
                  Visita solicitada com sucesso!
                </p>
                <p className="text-emerald-200/80 text-sm mt-1">
                  Um corretor entrará em contato em instantes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-white/60 text-xs font-medium uppercase tracking-wider mb-2">
                    Nome
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Seu nome"
                      className="w-full bg-white/10 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold-400 focus:bg-white/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-xs font-medium uppercase tracking-wider mb-2">
                    WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="tel"
                      required
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      placeholder="(47) 99999-9999"
                      className="w-full bg-white/10 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold-400 focus:bg-white/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-xs font-medium uppercase tracking-wider mb-2">
                    Data
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-white/10 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold-400 focus:bg-white/15 transition-all [color-scheme:dark]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="sm:col-span-3 mt-2 inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/20"
                >
                  <Calendar className="w-4 h-4" />
                  Solicitar Agendamento
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
