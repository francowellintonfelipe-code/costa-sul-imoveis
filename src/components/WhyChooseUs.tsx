import { UserCheck, ShieldCheck, ClipboardCheck } from 'lucide-react';

const features = [
  {
    icon: UserCheck,
    title: 'Atendimento Personalizado',
    description:
      'Cada cliente é único. Nossa equipe dedicada entende suas necessidades e apresenta imóveis que realmente combinam com seu estilo de vida e expectativas.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança Jurídica',
    description:
      'Todos os imóveis passam por rigorosa análise documental. Você negocia com tranquilidade, sabendo que cada etapa está respaldada juridicamente.',
  },
  {
    icon: ClipboardCheck,
    title: 'Avaliação Gratuita',
    description:
      'Quer vender ou alugar seu imóvel? Oferecemos avaliação gratuita e especializada, com base no mercado do litoral catarinense, sem compromisso.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container-lux">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="gold-line" />
            <span className="text-gold-600 text-sm font-semibold uppercase tracking-widest">
              Diferenciais
            </span>
            <div className="gold-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-navy-900">
            Por que escolher a Costa Sul
          </h2>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-sand-50 hover:bg-navy-900 transition-all duration-500 border border-sand-100/60 hover:border-navy-800 animate-slideUp"
                style={{ animationDelay: `${index * 0.12}s`, animationFillMode: 'both' }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gold-100 group-hover:bg-gold-500 flex items-center justify-center mx-auto mb-5 transition-all duration-500 group-hover:scale-110">
                  <Icon className="w-8 h-8 text-gold-600 group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 group-hover:text-white transition-colors duration-500 mb-3">
                  {feature.title}
                </h3>
                <p className="text-navy-500 group-hover:text-white/70 transition-colors duration-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
