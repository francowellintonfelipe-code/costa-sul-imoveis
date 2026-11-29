export type PropertyType = 'Casa' | 'Apartamento' | 'Terreno';
export type Purpose = 'Comprar' | 'Alugar';
export type Badge = 'Oportunidade' | 'Frente Mar' | 'Lançamento';

export interface Property {
  id: number;
  title: string;
  type: PropertyType;
  purpose: Purpose;
  price: number;
  priceLabel: string;
  location: string;
  city: string;
  image: string;
  gallery: string[];
  badge: Badge;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parking: number;
  area: number;
  description: string;
  features: string[];
  condo: string;
  iptu: string;
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Casa Contemporânea Pé na Areia',
    type: 'Casa',
    purpose: 'Comprar',
    price: 2300000,
    priceLabel: 'R$ 2.300.000',
    location: 'Balneário Brasília',
    city: 'Itapoá, SC',
    image: 'https://images.pexels.com/photos/12848486/pexels-photo-12848486.jpeg?auto=compress&cs=tinysrgb&w=1200',
    gallery: [
      'https://images.pexels.com/photos/12848486/pexels-photo-12848486.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12715501/pexels-photo-12715501.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12715502/pexels-photo-12715502.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/18285887/pexels-photo-18285887.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    badge: 'Frente Mar',
    bedrooms: 4,
    suites: 3,
    bathrooms: 4,
    parking: 3,
    area: 420,
    description:
      'Espectacular casa contemporânea com acesso direto à praia, projetada para maximizar a luz natural e a brisa do mar. Ambientes integrados de alto pé-direito, acabamentos premium e paisagismo exclusivo assinado por arquiteto renomado. A residência oferece uma experiência única de convivência com a natureza, sem abrir mão do conforto e da sofisticação.',
    features: ['Pé na areia', 'Piscina aquecida', 'Área gourmet completa', 'Pé-direito de 4,5m', 'Depósito de serviço', 'Painel solar'],
    condo: 'R$ 480/mês',
    iptu: 'R$ 6.200/ano',
  },
  {
    id: 2,
    title: 'Mansão com Piscina Infinita',
    type: 'Casa',
    purpose: 'Comprar',
    price: 1450000,
    priceLabel: 'R$ 1.450.000',
    location: 'Barra do Saí',
    city: 'Itapoá, SC',
    image: 'https://images.pexels.com/photos/27626185/pexels-photo-27626185.jpeg?auto=compress&cs=tinysrgb&w=1200',
    gallery: [
      'https://images.pexels.com/photos/27626185/pexels-photo-27626185.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8134745/pexels-photo-8134745.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7166645/pexels-photo-7166645.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    badge: 'Oportunidade',
    bedrooms: 5,
    suites: 4,
    bathrooms: 5,
    parking: 4,
    area: 560,
    description:
      'Mansão imponente com piscina de borda infinita, situada em condomínio fechado de alto padrão. A residência conta com salas de estar e jantar amplo, cozinha gourmet, espacinho de lazer completo e área verde preservada. Um verdadeiro refúgio para quem busca tranquilidade e status.',
    features: ['Piscina de borda infinita', 'Área gourmet', 'Espaço sauna', 'Condomínio fechado 24h', 'Cinema home', 'Jardim tropical'],
    condo: 'R$ 650/mês',
    iptu: 'R$ 4.800/ano',
  },
  {
    id: 3,
    title: 'Cobertura Duplex Frente Mar',
    type: 'Apartamento',
    purpose: 'Comprar',
    price: 850000,
    priceLabel: 'R$ 850.000',
    location: 'Itapema do Norte',
    city: 'Itapoá, SC',
    image: 'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200',
    gallery: [
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8082227/pexels-photo-8082227.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8142046/pexels-photo-8142046.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    badge: 'Lançamento',
    bedrooms: 3,
    suites: 2,
    bathrooms: 3,
    parking: 2,
    area: 185,
    description:
      'Cobertura duplex inédita com vista panorâmica para o mar. Terracço privativo com churrasqueira e ofurô. Acabamento de alto padrão com porcelanato retificado, esquadrias em alumínio e vidro duplo. Localização privilegiada a poucos passos da praia e do comércio local.',
    features: ['Vista panorâmica mar', 'Terracço privativo', 'Ofurô', 'Churrasqueira', 'Acabamento premium', 'Vaga de visitante'],
    condo: 'R$ 720/mês',
    iptu: 'R$ 3.400/ano',
  },
  {
    id: 4,
    title: 'Casa de Praia em Condomínio',
    type: 'Casa',
    purpose: 'Alugar',
    price: 4500,
    priceLabel: 'R$ 4.500/mês',
    location: 'Balneário Brasília',
    city: 'Itapoá, SC',
    image: 'https://images.pexels.com/photos/29334715/pexels-photo-29334715.jpeg?auto=compress&cs=tinysrgb&w=1200',
    gallery: [
      'https://images.pexels.com/photos/29334715/pexels-photo-29334715.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6920439/pexels-photo-6920439.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12908572/pexels-photo-12908572.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    badge: 'Oportunidade',
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parking: 2,
    area: 240,
    description:
      'Encantadora casa de praia mobiliada em condomínio com infraestrutura completa. Ideal para temporada ou moradia fixa. A residência oferece ambientes aconchegantes, varanda ampla e acesso fácil à praia. O condomínio conta com portaria 24h, piscina coletiva e área de lazer.',
    features: ['Mobiliada', 'Portaria 24h', 'Piscina coletiva', 'Quadra esportiva', 'Pet friendly', 'Wi-Fi incluso'],
    condo: 'R$ 380/mês',
    iptu: 'R$ 1.200/ano',
  },
  {
    id: 5,
    title: 'Terreno Frente Mar 800m²',
    type: 'Terreno',
    purpose: 'Comprar',
    price: 1450000,
    priceLabel: 'R$ 1.450.000',
    location: 'Barra do Saí',
    city: 'Itapoá, SC',
    image: 'https://images.pexels.com/photos/30302381/pexels-photo-30302381.jpeg?auto=compress&cs=tinysrgb&w=1200',
    gallery: [
      'https://images.pexels.com/photos/30302381/pexels-photo-30302381.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/29201939/pexels-photo-29201939.png?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/6875532/pexels-photo-6875532.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/29334714/pexels-photo-29334714.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    badge: 'Frente Mar',
    bedrooms: 0,
    suites: 0,
    bathrooms: 0,
    parking: 0,
    area: 800,
    description:
      'Raro terreno de 800m² com frente para o mar, em uma das regiões mais valorizadas do litoral catarinense. Topografia plana, documentação 100% regular e projeto de urbanização aprovado. Oportunidade única para construção de residência de alto padrão ou empreendimento hoteleiro.',
    features: ['Frente para o mar', '800m²', 'Topografia plana', 'Documentação regular', 'Rua asfaltada', 'Energia e água na rede'],
    condo: 'Sem condomínio',
    iptu: 'R$ 2.800/ano',
  },
  {
    id: 6,
    title: 'Apartamento Garden Premium',
    type: 'Apartamento',
    purpose: 'Alugar',
    price: 3200,
    priceLabel: 'R$ 3.200/mês',
    location: 'Itapema do Norte',
    city: 'Itapoá, SC',
    image: 'https://images.pexels.com/photos/27164969/pexels-photo-27164969.jpeg?auto=compress&cs=tinysrgb&w=1200',
    gallery: [
      'https://images.pexels.com/photos/27164969/pexels-photo-27164969.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8082197/pexels-photo-8082197.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7722168/pexels-photo-7722168.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    badge: 'Lançamento',
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parking: 1,
    area: 120,
    description:
      'Apartamento garden recém-lançado com quintal privativo e acabamento de alto padrão. Cozinha gourmet equipada, salas amplo e varanda integrada. Localização excelente, próximo a mercados, farmácias e praia. Edifício com elevator, portaria 24h e fitness.',
    features: ['Quintal privativo', 'Cozinha equipada', 'Fitness center', 'Portaria 24h', 'Elevador', 'Bicicletário'],
    condo: 'R$ 520/mês',
    iptu: 'R$ 1.800/ano',
  },
];
