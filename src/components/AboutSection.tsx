import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from './Icons';

export function AboutSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  const coursesWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de consultar turmas e disponibilidade dos Cursos e Formação para Alunas com Luana Almeida.'
  );

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#14110F]"
    >
      <div
        ref={ref}
        className={`reveal-item ${visible ? 'reveal-visible' : ''} max-w-6xl mx-auto px-4 sm:px-6`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Specialist Biography & Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-[13px] font-medium text-[#9A7444] dark:text-[#C9A472]">
                Sobre a Especialista
              </p>
              <h2
                id="sobre-heading"
                className="mt-2 font-editorial text-[2rem] sm:text-[2.65rem] font-medium leading-[1.12] text-[#1F1A17] dark:text-[#F5EFE8] text-balance"
              >
                Luana Almeida — cuidado personalizado e olhar apurado
              </h2>

              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#1F1A17]/85 dark:text-[#F5EFE8]/85 max-w-[60ch]">
                {CLINIC_INFO.description}
              </p>

              {/* Editorial specialties list with 1px hairlines */}
              <div className="mt-8 border-t border-[#E6DDD2] dark:border-[#2E2722] divide-y divide-[#E6DDD2] dark:divide-[#2E2722]">
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <span className="text-[12.5px] font-medium text-[#5F564F] dark:text-[#C2B8AE]">
                    Formação & Atuação
                  </span>
                  <span className="text-[14.5px] font-medium text-[#1F1A17] dark:text-[#F5EFE8] sm:text-right">
                    {CLINIC_INFO.specialistRoles.join(' · ')}
                  </span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <span className="text-[12.5px] font-medium text-[#5F564F] dark:text-[#C2B8AE]">
                    Regiões Atendidas
                  </span>
                  <span className="text-[14.5px] font-medium text-[#1F1A17] dark:text-[#F5EFE8] sm:text-right">
                    {CLINIC_INFO.regions.join(' · ')}
                  </span>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <span className="text-[12.5px] font-medium text-[#5F564F] dark:text-[#C2B8AE]">
                    Assinatura do Atendimento
                  </span>
                  <span className="font-editorial italic text-[19px] text-[#9A7444] dark:text-[#C9A472] sm:text-right">
                    “{CLINIC_INFO.sloganSecondary}”
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[46px] px-5 py-3 rounded-full border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] hover:border-[#9A7444] dark:hover:border-[#C9A472] text-[#1F1A17] dark:text-[#F5EFE8] text-[14px] font-medium text-center leading-snug box-border overflow-hidden transition-colors duration-200"
              >
                <InstagramIcon className="w-[18px] h-[18px] shrink-0 text-[#9A7444] dark:text-[#C9A472]" />
                <span>Acompanhar {CLINIC_INFO.instagramHandle}</span>
                <ArrowUpRightIcon className="w-4 h-4 shrink-0 text-[#5F564F] dark:text-[#C2B8AE]" />
              </a>
            </div>
          </div>

          {/* Right: Cursos e Formação para Alunas Highlight */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-[24px] border border-[#E6DDD2] dark:border-[#2E2722] bg-[#F3EEE8] dark:bg-[#1D1916] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
              {/* Minimalist decorative arch line-art */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 w-52 h-52 rounded-full border border-[#9A7444]/20 dark:border-[#C9A472]/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full border border-[#9A7444]/15 dark:border-[#C9A472]/10"
              />

              <div className="relative z-10">
                <p className="text-[12.5px] font-medium text-[#9A7444] dark:text-[#C9A472]">
                  Capacitação Profissional · Alunas
                </p>
                <h3 className="mt-2 font-editorial text-[28px] sm:text-[32px] font-semibold leading-[1.14] text-[#1F1A17] dark:text-[#F5EFE8]">
                  Cursos e Formação com Luana Almeida
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#5F564F] dark:text-[#C2B8AE]">
                  Para quem deseja ingressar ou se aprimorar na área da beleza com técnica,
                  segurança e sensibilidade estética. Acompanhe o método de perto e consulte as
                  próximas turmas disponíveis.
                </p>

                <ul className="mt-5 space-y-2.5 text-[14px] text-[#1F1A17]/90 dark:text-[#F5EFE8]/90">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9A7444] dark:bg-[#C9A472] shrink-0"
                    />
                    <span>Orientação direta com a especialista Luana Almeida</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9A7444] dark:bg-[#C9A472] shrink-0"
                    />
                    <span>Foco em naturalidade, técnica e acabamento de alto padrão</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#9A7444] dark:bg-[#C9A472] shrink-0"
                    />
                    <span>Consulta de datas, turmas e formatos direto pelo WhatsApp</span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-[#E6DDD2] dark:border-[#2E2722]">
                <a
                  href={coursesWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full min-h-[48px] px-5 py-3 rounded-full bg-[#9A7444] hover:bg-[#856236] dark:bg-[#C9A472] dark:hover:bg-[#D6B484] text-[#FFFFFF] dark:text-[#14110F] text-[14px] font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-200"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                  <span>Consultar Turmas no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
