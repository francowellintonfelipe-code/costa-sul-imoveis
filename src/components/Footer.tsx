import { Waves, MapPin, Phone, Mail, Clock, MessageCircle, Facebook, Instagram, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { label: 'Início', section: 'inicio' },
    { label: 'Imóveis', section: 'imoveis' },
    { label: 'Lançamentos', section: 'lancamentos' },
    { label: 'Sobre Nós', section: 'sobre' },
  ];

  const scrollToSection = (section: string) => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-white pt-20 pb-8">
      <div className="container-lux">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center">
                <Waves className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold">Costa Sul</span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-gold-400">Imóveis</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5 max-w-xs">
              Imobiliária de alto padrão especializada em imóveis no litoral de
              Santa Catarina. Encontre seu refúgio exclusivo com quem entende o mercado.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5547999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-gold-500 flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.section}>
                  <button
                    onClick={() => scrollToSection(link.section)}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors duration-300 inline-flex items-center gap-1 group"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span>Av. Beira Mar, 1500 — Balneário Brasília<br />Itapoá — SC, 89240-000</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>(47) 3443-2200</span>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>contato@costasulimoveis.com.br</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5">Horário</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-white/60">
                <Clock className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <div>
                  <p>Seg — Sex: 8h às 18h</p>
                  <p>Sáb: 9h às 13h</p>
                  <p>Dom: Atendimento online</p>
                </div>
              </li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 text-xs font-medium">Aberto agora</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            © 2026 Costa Sul Imóveis. CRECI-SC 012345-J — Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs">
            Desenvolvido com excelência no litoral catarinense.
          </p>
        </div>
      </div>
    </footer>
  );
}
