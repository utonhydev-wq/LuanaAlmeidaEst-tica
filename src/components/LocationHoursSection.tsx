import { CLINIC_INFO, WEEKLY_SCHEDULE } from '../data/clinicData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ClinicStatus } from '../utils/businessHours';
import { ArrowUpRightIcon, CalendarIcon, MapPinIcon, ReviewStarIcon } from './Icons';

interface LocationHoursSectionProps {
  status: ClinicStatus;
}

export function LocationHoursSection({ status }: LocationHoursSectionProps) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-heading"
      className="py-16 sm:py-24 bg-[#F3EEE8]/60 dark:bg-[#181412] border-y border-[#E6DDD2] dark:border-[#2E2722]"
    >
      <div
        ref={ref}
        className={`reveal-item ${visible ? 'reveal-visible' : ''} max-w-6xl mx-auto px-4 sm:px-6`}
      >
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#9A7444] dark:text-[#C9A472]">
            Horários, Endereço & Avaliação
          </p>
          <h2
            id="localizacao-heading"
            className="mt-2 font-editorial text-[2rem] sm:text-[2.65rem] font-medium leading-[1.12] text-[#1F1A17] dark:text-[#F5EFE8] text-balance"
          >
            Visite nosso espaço em Guararapes, Jaboatão
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#5F564F] dark:text-[#C2B8AE]">
            Um ambiente acolhedor preparado para receber você com tranquilidade, pontualidade e
            atenção em cada detalhe.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Weekly Schedule Card */}
          <div className="lg:col-span-6 rounded-[22px] border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DDD2] dark:border-[#2E2722]">
                <h3 className="font-editorial text-[26px] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
                  Horário de Funcionamento
                </h3>
                <span className="text-[12.5px] font-medium text-[#5F564F] dark:text-[#C2B8AE]">
                  Horário de Brasília
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[#E6DDD2]/70 dark:divide-[#2E2722]">
                {WEEKLY_SCHEDULE.map((row) => {
                  const isToday = row.dayIndex === status.dayIndex;
                  return (
                    <div
                      key={row.dayIndex}
                      className={`py-3 px-3 -mx-3 rounded-xl flex items-center justify-between gap-4 text-[14.5px] ${
                        isToday
                          ? 'bg-[#F3EEE8] dark:bg-[#26211D] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]'
                          : 'text-[#5F564F] dark:text-[#C2B8AE]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{row.label}</span>
                        {isToday && (
                          <span className="text-[11.5px] font-semibold text-[#9A7444] dark:text-[#C9A472]">
                            · Hoje
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          row.isOpenDay
                            ? isToday
                              ? 'text-[#1F1A17] dark:text-[#F5EFE8]'
                              : 'text-[#1F1A17]/85 dark:text-[#F5EFE8]/85'
                            : 'text-rose-700/90 dark:text-rose-300/90'
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6DDD2] dark:border-[#2E2722] flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13.5px] text-[#5F564F] dark:text-[#C2B8AE]">
                {status.detailedLabel}
              </p>
              <a
                href={CLINIC_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#9A7444] dark:text-[#C9A472] hover:underline"
              >
                <CalendarIcon className="w-4 h-4 shrink-0" />
                <span>Reservar horário online</span>
              </a>
            </div>
          </div>

          {/* Address + Google Maps & Google Review Stack */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Address Block */}
            <div className="rounded-[22px] border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#9A7444] dark:text-[#C9A472]">
                  <MapPinIcon className="w-5 h-5 shrink-0" />
                  <h3 className="font-editorial text-[26px] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
                    Endereço Oficial
                  </h3>
                </div>

                <address className="not-italic mt-4 text-[15.5px] leading-[1.65] text-[#1F1A17] dark:text-[#F5EFE8]">
                  {CLINIC_INFO.address}
                </address>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#5F564F] dark:text-[#C2B8AE]">
                  Atendendo clientes de Jaboatão dos Guararapes, Boa Viagem e Itapuama.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[46px] px-5 py-3 rounded-full bg-[#9A7444] hover:bg-[#856236] dark:bg-[#C9A472] dark:hover:bg-[#D6B484] text-[#FFFFFF] dark:text-[#14110F] text-[14px] font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-200"
                >
                  <MapPinIcon className="w-4 h-4 shrink-0" />
                  <span>Ver rota no Google Maps</span>
                  <ArrowUpRightIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Honest Google Review Invitation (Zero fake stars or testimonials) */}
            <div className="rounded-[22px] border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FAF8F5] dark:bg-[#1D1916] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <ReviewStarIcon className="w-5 h-5 shrink-0 text-[#9A7444] dark:text-[#C9A472]" />
                  <h3 className="font-editorial text-[24px] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
                    Avalie nossa clínica no Google
                  </h3>
                </div>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5F564F] dark:text-[#C2B8AE]">
                  Já realizou um procedimento conosco? Compartilhe a sua experiência real no Google
                  e ajude outras pessoas a conhecerem o nosso atendimento.
                </p>
              </div>

              <div className="mt-5">
                <a
                  href={CLINIC_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[46px] px-5 py-3 rounded-full border border-[#9A7444]/50 dark:border-[#C9A472]/50 bg-[#FFFFFF] dark:bg-[#14110F] hover:border-[#9A7444] dark:hover:border-[#C9A472] hover:bg-[#F3EEE8] dark:hover:bg-[#26211D] text-[#1F1A17] dark:text-[#F5EFE8] text-[14px] font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-200"
                >
                  <ReviewStarIcon className="w-4 h-4 shrink-0 text-[#9A7444] dark:text-[#C9A472]" />
                  <span>Escrever avaliação no Google</span>
                  <ArrowUpRightIcon className="w-4 h-4 shrink-0 text-[#5F564F] dark:text-[#C2B8AE]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
