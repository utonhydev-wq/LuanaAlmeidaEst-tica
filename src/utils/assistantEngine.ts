import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import type { ClinicStatus } from './businessHours';
import { normalizeText } from './servicesFilter';

export interface AssistantAction {
  label: string;
  href: string;
  variant: 'whatsapp' | 'external';
}

export interface AssistantReply {
  text: string;
  actions: AssistantAction[];
}

export const QUICK_REPLIES = [
  'Ver serviços',
  'Horário agora',
  'Localização',
  'Agendar horário',
] as const;

export function generateAssistantReply(
  rawInput: string,
  status: ClinicStatus
): AssistantReply {
  const query = normalizeText(rawInput);

  if (!query) {
    return {
      text: `Olá! Sou o atendimento virtual da ${CLINIC_INFO.name}. Posso te ajudar com nossos serviços, horário de funcionamento, endereço, cursos ou agendamento.`,
      actions: [
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Vim pelo site da Clínica de Beleza Luana Almeida e gostaria de atendimento.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Price / investment inquiry (strict veracity rule: never invent prices)
  if (
    /(preco|precos|valor|valores|quanto custa|custa|orcamento|tabela|promocao|pacote|pix|cartao)/.test(
      query
    )
  ) {
    return {
      text: 'Para garantir informações sempre atualizadas e adequadas ao seu caso, os valores são informados diretamente pelo nosso WhatsApp ou na página de agendamento online.',
      actions: [
        {
          label: 'Consultar valores no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de consultar os valores e disponibilidade na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
        {
          label: 'Abrir Agendamento Online',
          href: CLINIC_INFO.bookingUrl,
          variant: 'external',
        },
      ],
    };
  }

  // Live Hours / Open / Closed
  if (
    /(horario|horarios|hora|horas|aberto|aberta|fechado|fechada|funcionamento|hoje|agora|sabado|domingo|segunda|terca)/.test(
      query
    )
  ) {
    const liveSummary = status.isOpen
      ? 'No momento estamos abertos e atendemos até às 18:00.'
      : `No momento estamos fechados (${status.nextOpeningText}).`;

    return {
      text: `${liveSummary} Nosso funcionamento é de terça-feira a sábado, das 08:00 às 18:00 (domingo e segunda fechado).`,
      actions: [
        {
          label: 'Agendar pelo WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de verificar horários disponíveis na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Location / Address / Maps / Regions
  if (
    /(onde|endereco|localizacao|local|mapa|maps|chegar|rota|jaboatao|guararapes|jordao|boa viagem|itapuama)/.test(
      query
    )
  ) {
    return {
      text: `Estamos na ${CLINIC_INFO.address}. Atendemos clientes de Jaboatão dos Guararapes, Boa Viagem e Itapuama.`,
      actions: [
        {
          label: 'Abrir no Google Maps',
          href: CLINIC_INFO.mapsUrl,
          variant: 'external',
        },
        {
          label: 'Tirar dúvida no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de confirmar a localização para ir até a Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Courses / Alunas
  if (/(curso|cursos|aluna|alunas|formacao|capacitacao|aula|turma|aprender)/.test(query)) {
    return {
      text: 'Luana Almeida ministra Cursos e Formação para Alunas com foco em técnica e excelência profissional. As datas de turmas e disponibilidade são consultadas diretamente pelo WhatsApp.',
      actions: [
        {
          label: 'Consultar turmas no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de saber mais sobre turmas e disponibilidade dos Cursos e Formação para Alunas com Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Micropigmentation
  if (/(micro|micropigmentacao|labial|labios|fio a fio|shadow)/.test(query)) {
    return {
      text: 'Realizamos Micropigmentação (sobrancelhas e labial) com acabamento natural, respeitando a harmonia do seu rosto e utilizando materiais de alta qualidade.',
      actions: [
        {
          label: 'Agendar Micropigmentação',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de saber mais e agendar Micropigmentação na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Eyebrows
  if (/(sobrancelha|sobrancelhas|design)/.test(query)) {
    return {
      text: 'Nosso Design de Sobrancelhas é personalizado para realçar o olhar, respeitando seus traços naturais com elegância e técnica.',
      actions: [
        {
          label: 'Agendar Design',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de saber mais e agendar Design de Sobrancelhas na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Eyelashes
  if (/(cilio|cilios|extensao|alongamento)/.test(query)) {
    return {
      text: 'Na Extensão de Cílios trabalhamos com técnicas para realçar o olhar com naturalidade, leveza e materiais de alta qualidade.',
      actions: [
        {
          label: 'Agendar Cílios',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de saber mais e agendar Extensão de Cílios na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Waxing / Aesthetics
  if (/(depilacao|cera|estetacosmetologia|estetica|pele)/.test(query)) {
    return {
      text: 'Oferecemos Depilação cuidadosa com materiais de alta qualidade e cuidados em Estetacosmetologia em um ambiente acolhedor e reservado.',
      actions: [
        {
          label: 'Agendar pelo WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de saber mais e agendar Depilação ou Estetacosmetologia na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // General Services overview
  if (/(servico|servicos|procedimento|procedimentos|especialidade|fazem|oferece)/.test(query)) {
    return {
      text: 'Nossas especialidades são: Design de Sobrancelhas, Extensão de Cílios, Micropigmentação (sobrancelhas e labial), Depilação, Estetacosmetologia e Cursos para Alunas.',
      actions: [
        {
          label: 'Falar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de conhecer melhor os procedimentos da Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
        {
          label: 'Agendamento Online',
          href: CLINIC_INFO.bookingUrl,
          variant: 'external',
        },
      ],
    };
  }

  // Booking / Scheduling
  if (/(agendar|agendamento|marcar|horario|vaga|disponibilidade|maapp|whatsapp|telefone|contato)/.test(query)) {
    return {
      text: `Você pode escolher seu horário diretamente pelo nosso Agendamento Online (maapp.com.br) ou falar no WhatsApp ${CLINIC_INFO.whatsappDisplay}.`,
      actions: [
        {
          label: 'Agendar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de agendar um horário na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
        {
          label: 'Agendamento Online',
          href: CLINIC_INFO.bookingUrl,
          variant: 'external',
        },
      ],
    };
  }

  // Instagram
  if (/(instagram|insta|fotos|trabalhos|redes|perfil)/.test(query)) {
    return {
      text: `Acompanhe nossos atendimentos e novidades no Instagram oficial ${CLINIC_INFO.instagramHandle}.`,
      actions: [
        {
          label: 'Abrir Instagram',
          href: CLINIC_INFO.instagramUrl,
          variant: 'external',
        },
      ],
    };
  }

  // Google Review
  if (/(avaliar|avaliacao|google|comentario|feedback|nota)/.test(query)) {
    return {
      text: 'Ficaremos muito felizes com a sua avaliação no Google! Ela ajuda outras clientes a conhecerem o nosso trabalho.',
      actions: [
        {
          label: 'Avaliar no Google',
          href: CLINIC_INFO.googleReviewUrl,
          variant: 'external',
        },
      ],
    };
  }

  // Greetings
  if (/^(oi|ola|bom dia|boa tarde|boa noite|tudo bem|hey|hello)\b/.test(query)) {
    const statusNote = status.isOpen
      ? 'Estamos abertos agora até às 18:00.'
      : `No momento estamos fechados (${status.nextOpeningText}).`;

    return {
      text: `Olá! Seja muito bem-vinda à ${CLINIC_INFO.name}. ${statusNote} Como posso te ajudar hoje?`,
      actions: [
        {
          label: 'Agendar pelo WhatsApp',
          href: buildWhatsAppUrl(
            'Olá! Gostaria de atendimento na Clínica de Beleza Luana Almeida.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Default fallback (honest, never hallucinates)
  return {
    text: 'Posso informar sobre nossos serviços (Sobrancelhas, Cílios, Micropigmentação, Depilação, Estetacosmetologia e Cursos), horários, localização e agendamento. Se preferir, fale direto com a nossa equipe no WhatsApp.',
    actions: [
      {
        label: 'Falar no WhatsApp',
        href: buildWhatsAppUrl(
          `Olá! Vim pelo site da Clínica de Beleza Luana Almeida e tenho uma dúvida: ${rawInput.trim()}`
        ),
        variant: 'whatsapp',
      },
      {
        label: 'Agendamento Online',
        href: CLINIC_INFO.bookingUrl,
        variant: 'external',
      },
    ],
  };
}
