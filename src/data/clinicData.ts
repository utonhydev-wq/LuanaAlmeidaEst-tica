export type ServiceCategory =
  | 'Todos'
  | 'Sobrancelhas'
  | 'Cílios'
  | 'Micropigmentação'
  | 'Depilação & Estética'
  | 'Cursos';

export interface ClinicService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  summary: string;
  details: string;
  featured: boolean;
  ctaLabel: string;
  whatsappMessage: string;
  keywords: string[];
  artVariant: 'brows' | 'lashes' | 'micro' | 'waxing' | 'aesthetics' | 'courses';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'Clínica de Beleza Luana Almeida',
  shortName: 'Luana Almeida',
  specialist: 'Luana Almeida',
  specialistRoles: [
    'Especialista em Sobrancelhas',
    'Micropigmentadora',
    'Estetacosmetóloga',
    'Depiladora',
  ],
  sloganPrimary: 'Realçando sua beleza natural com elegância e técnica.',
  sloganSecondary: 'Te ofereço o meu melhor.',
  description:
    'Especialistas em olhar. Oferecemos serviços de Design de Sobrancelhas, Extensão de Cílios, Micropigmentação e Depilação com materiais de alta qualidade, ambiente acolhedor e atendimento personalizado, elevando sua autoestima e respeitando seus traços naturais.',
  regions: ['Jaboatão dos Guararapes', 'Boa Viagem', 'Itapuama'],
  address: 'Estr. Velha do Jordão, 1232 - Guararapes, Jaboatão dos Guararapes - PE, 54315-320',
  addressShort: 'Estr. Velha do Jordão, 1232 · Guararapes, Jaboatão dos Guararapes - PE',
  whatsappDisplay: '(81) 99867-3849',
  whatsappBaseUrl: 'https://wa.me/5581998673849',
  bookingUrl: 'https://maapp.com.br/Luanaalmeidaestetica',
  instagramHandle: '@luanaalmeidaestetica',
  instagramUrl: 'https://www.instagram.com/luanaalmeidaestetica?dmpr=YjJveWtiOTc0dm85',
  mapsUrl: 'https://maps.app.goo.gl/uZM1cvJWZZ275A966',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJxbA6ze_hqgcRPgJa-HoWi9E',
  logoUrl:
    'https://i.postimg.cc/1RF7L9Ny/497391744-18279657520252371-6932619388567791982-n.jpg',
  timezone: 'America/Sao_Paulo',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Sobrancelhas',
  'Cílios',
  'Micropigmentação',
  'Depilação & Estética',
  'Cursos',
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'design-sobrancelhas',
    number: '01',
    title: 'Design de Sobrancelhas',
    category: 'Sobrancelhas',
    summary: 'Personalizado para harmonizar o olhar, respeitando a simetria e os seus traços naturais.',
    details:
      'Mapeamento cuidadoso e acabamento delicado para valorizar a expressão do rosto sem perder a naturalidade.',
    featured: true,
    ctaLabel: 'Agendar Design',
    whatsappMessage:
      'Olá! Gostaria de saber mais e agendar Design de Sobrancelhas na Clínica de Beleza Luana Almeida.',
    keywords: ['sobrancelha', 'sobrancelhas', 'design', 'olhar', 'natural', 'mapeamento'],
    artVariant: 'brows',
  },
  {
    id: 'extensao-cilios',
    number: '02',
    title: 'Extensão de Cílios',
    category: 'Cílios',
    summary: 'Técnicas aplicadas com precisão para realçar o olhar com leveza, naturalidade e elegância.',
    details:
      'Materiais de alta qualidade e aplicação personalizada para um olhar marcante e confortável no dia a dia.',
    featured: true,
    ctaLabel: 'Agendar Cílios',
    whatsappMessage:
      'Olá! Gostaria de saber mais e agendar Extensão de Cílios na Clínica de Beleza Luana Almeida.',
    keywords: ['cilios', 'cílios', 'extensao', 'extensão', 'alongamento', 'olhar'],
    artVariant: 'lashes',
  },
  {
    id: 'micropigmentacao',
    number: '03',
    title: 'Micropigmentação',
    category: 'Micropigmentação',
    summary: 'Sobrancelhas e labial com acabamento natural, técnica apurada e respeito à sua identidade.',
    details:
      'Procedimento delicado realizado por especialista para corrigir falhas, definir contornos e realçar a beleza natural.',
    featured: true,
    ctaLabel: 'Agendar Micropigmentação',
    whatsappMessage:
      'Olá! Gostaria de saber mais e agendar Micropigmentação na Clínica de Beleza Luana Almeida.',
    keywords: ['micropigmentacao', 'micropigmentação', 'micro', 'sobrancelhas', 'labial', 'labios', 'lábios'],
    artVariant: 'micro',
  },
  {
    id: 'depilacao',
    number: '04',
    title: 'Depilação',
    category: 'Depilação & Estética',
    summary: 'Atendimento cuidadoso com materiais de alta qualidade em um ambiente reservado e acolhedor.',
    details:
      'Cuidado pensado para o seu conforto, pele macia e bem-estar em cada sessão com atenção personalizada.',
    featured: true,
    ctaLabel: 'Agendar Depilação',
    whatsappMessage:
      'Olá! Gostaria de saber mais e agendar Depilação na Clínica de Beleza Luana Almeida.',
    keywords: ['depilacao', 'depilação', 'pele', 'cuidado', 'cera'],
    artVariant: 'waxing',
  },
  {
    id: 'estetacosmetologia',
    number: '05',
    title: 'Estetacosmetologia',
    category: 'Depilação & Estética',
    summary: 'Cuidados especializados voltados para a saúde estética, autoestima e bem-estar contínuo.',
    details:
      'Protocolos personalizados conduzidos por profissional qualificada, utilizando materiais selecionados.',
    featured: false,
    ctaLabel: 'Consultar Estetacosmetologia',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre os cuidados de Estetacosmetologia na Clínica de Beleza Luana Almeida.',
    keywords: ['estetacosmetologia', 'estetica', 'estética', 'pele', 'facial', 'cuidados'],
    artVariant: 'aesthetics',
  },
  {
    id: 'cursos-alunas',
    number: '06',
    title: 'Cursos e Formação para Alunas',
    category: 'Cursos',
    summary: 'Capacitação profissional com Luana Almeida para quem deseja atuar com técnica e excelência.',
    details:
      'Consulte turmas abertas, formatos e disponibilidade diretamente pelo WhatsApp oficial da clínica.',
    featured: false,
    ctaLabel: 'Consultar Turmas no WhatsApp',
    whatsappMessage:
      'Olá! Gostaria de informações sobre turmas e disponibilidade dos Cursos e Formação para Alunas com Luana Almeida.',
    keywords: ['curso', 'cursos', 'alunas', 'aluna', 'formacao', 'formação', 'capacitacao', 'turmas'],
    artVariant: 'courses',
  },
];

export const WEEKLY_SCHEDULE = [
  { dayIndex: 0, label: 'Domingo', hours: 'Fechado', isOpenDay: false },
  { dayIndex: 1, label: 'Segunda-feira', hours: 'Fechado', isOpenDay: false },
  { dayIndex: 2, label: 'Terça-feira', hours: '08:00 às 18:00', isOpenDay: true },
  { dayIndex: 3, label: 'Quarta-feira', hours: '08:00 às 18:00', isOpenDay: true },
  { dayIndex: 4, label: 'Quinta-feira', hours: '08:00 às 18:00', isOpenDay: true },
  { dayIndex: 5, label: 'Sexta-feira', hours: '08:00 às 18:00', isOpenDay: true },
  { dayIndex: 6, label: 'Sábado', hours: '08:00 às 18:00', isOpenDay: true },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-agendar',
    question: 'Como posso agendar meu atendimento na clínica?',
    answer:
      'Você pode agendar de forma prática pelo nosso Agendamento Online (maapp.com.br/Luanaalmeidaestetica) ou falar diretamente pelo WhatsApp (81) 99867-3849 para escolher o melhor horário e tirar dúvidas sobre o procedimento.',
  },
  {
    id: 'horario-funcionamento',
    question: 'Qual é o horário de funcionamento da Clínica de Beleza Luana Almeida?',
    answer:
      'Atendemos de terça-feira a sábado, das 08:00 às 18:00 (horário de Brasília). Aos domingos e segundas-feiras a clínica permanece fechada.',
  },
  {
    id: 'endereco-regiao',
    question: 'Onde a clínica está localizada e quais regiões atende?',
    answer:
      'Estamos na Estr. Velha do Jordão, 1232 - Guararapes, Jaboatão dos Guararapes - PE, CEP 54315-320. Recebemos clientes de Jaboatão dos Guararapes, Boa Viagem, Itapuama e regiões vizinhas.',
  },
  {
    id: 'procedimentos',
    question: 'Quais serviços e especialidades são realizados?',
    answer:
      'Somos especialistas em olhar e realizamos Design de Sobrancelhas, Extensão de Cílios, Micropigmentação (sobrancelhas e labial), Depilação e cuidados em Estetacosmetologia, sempre com materiais de alta qualidade e atendimento personalizado.',
  },
  {
    id: 'cursos-alunas',
    question: 'Como funcionam os cursos e a formação para alunas?',
    answer:
      'Luana Almeida oferece capacitação profissional para alunas que desejam se aperfeiçoar na área da beleza. Para consultar próximas turmas, conteúdos e disponibilidade, entre em contato diretamente pelo nosso WhatsApp.',
  },
];
