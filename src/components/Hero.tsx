import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import type { ClinicStatus } from '../utils/businessHours';
import { BrandLogo } from './BrandLogo';
import { CalendarIcon, WhatsAppIcon } from './Icons';

interface HeroProps {
  status: ClinicStatus;
}

export function Hero({ status }: HeroProps) {
  const primaryWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vim pelo site da Clínica de Beleza Luana Almeida e gostaria de agendar meu atendimento.'
  );

  return (
    <section
      id="inicio"
      className="relative pt-[96px] sm:pt-[112px] lg:pt-[124px] pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Subtle architectural background arcs (non-interactive, strictly clipped) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 right-[-12%] w-[460px] h-[460px] rounded-full border border-[#E6DDD2]/70 dark:border-[#2E2722]/70" />
        <div className="absolute top-12 right-[4%] w-[320px] h-[520px] rounded-t-full border border-[#E6DDD2]/45 dark:border-[#2E2722]/50 hidden lg:block" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary conversion column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Complete live status pill right above editorial headline */}
            <div
              aria-live="polite"
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] sm:text-[13px] font-medium border mb-5 ${
                status.isOpen
                  ? 'bg-emerald-50/90 text-emerald-900 border-emerald-200 dark:bg-emerald-950/45 dark:text-emerald-200 dark:border-emerald-800/70'
                  : 'bg-rose-50/90 text-rose-900 border-rose-200 dark:bg-rose-950/45 dark:text-rose-200 dark:border-rose-800/70'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full shrink-0 ${
                  status.isOpen
                    ? 'bg-emerald-600 dark:bg-emerald-400'
                    : 'bg-rose-600 dark:bg-rose-400'
                }`}
              />
              <span>{status.detailedLabel}</span>
            </div>

            <h1 className="font-editorial text-[2.45rem] sm:text-[3.35rem] lg:text-[3.85rem] font-medium leading-[1.06] tracking-[-0.015em] text-[#1F1A17] dark:text-[#F5EFE8] text-balance max-w-[18ch]">
              Realçando sua beleza natural com elegância e técnica.
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#5F564F] dark:text-[#C2B8AE] max-w-[54ch]">
              Especialistas em olhar em Jaboatão dos Guararapes. Design de Sobrancelhas, Extensão
              de Cílios, Micropigmentação e Depilação com atendimento personalizado.
            </p>

            {/* Primary & Secondary CTAs (no whitespace-nowrap on wide buttons, box-border safe on mobile) */}
            <div className="mt-8 w-full flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[50px] px-5 py-3.5 rounded-full bg-[#9A7444] hover:bg-[#856236] dark:bg-[#C9A472] dark:hover:bg-[#D6B484] text-[#FFFFFF] dark:text-[#14110F] text-[14.5px] font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-200 shadow-xs"
              >
                <span aria-hidden="true" className="cta-shimmer-beam" />
                <WhatsAppIcon className="w-[18px] h-[18px] shrink-0 relative z-10" />
                <span className="relative z-10">Agendar pelo WhatsApp</span>
              </a>

              <a
                href={CLINIC_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[50px] px-5 py-3.5 rounded-full border border-[#9A7444]/45 dark:border-[#C9A472]/50 bg-[#FFFFFF] dark:bg-[#1D1916] hover:border-[#9A7444] dark:hover:border-[#C9A472] hover:bg-[#F3EEE8] dark:hover:bg-[#26211D] text-[#1F1A17] dark:text-[#F5EFE8] text-[14.5px] font-medium text-center leading-snug box-border overflow-hidden transition-colors duration-200"
              >
                <CalendarIcon className="w-[18px] h-[18px] shrink-0 text-[#9A7444] dark:text-[#C9A472]" />
                <span>Agendamento Online</span>
              </a>
            </div>

            {/* Quiet unboxed typographic trust strip (regions + hours) */}
            <div className="mt-8 pt-6 border-t border-[#E6DDD2] dark:border-[#2E2722] w-full flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[#5F564F] dark:text-[#C2B8AE]">
              <span>Jaboatão dos Guararapes</span>
              <span aria-hidden="true" className="text-[#B38B59]">·</span>
              <span>Boa Viagem</span>
              <span aria-hidden="true" className="text-[#B38B59]">·</span>
              <span>Itapuama</span>
              <span aria-hidden="true" className="text-[#B38B59] hidden sm:inline">·</span>
              <span className="tabular-nums">Terça a Sábado, 08:00–18:00</span>
            </div>
          </div>

          {/* Editorial Arched Mirror Composition with Circular Breathing Emblem */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[370px] sm:max-w-[400px]">
              {/* Outer arched frame */}
              <div className="relative rounded-t-[200px] rounded-b-[28px] border border-[#E6DDD2] dark:border-[#2E2722] bg-[#F3EEE8]/75 dark:bg-[#1D1916] p-4 sm:p-5">
                {/* Inner double-border arched frame */}
                <div className="relative rounded-t-[184px] rounded-b-[20px] border border-[#9A7444]/30 dark:border-[#C9A472]/25 bg-[#FAF8F5] dark:bg-[#14110F] px-6 pt-11 pb-8 flex flex-col items-center text-center overflow-hidden">
                  {/* Minimalist gaze line-art in background (pointer-events-none, overflow-hidden) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-5 flex justify-center opacity-25 dark:opacity-20 text-[#9A7444] dark:text-[#C9A472]"
                  >
                    <svg
                      viewBox="0 0 280 96"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      className="w-[240px] h-auto"
                    >
                      <path d="M18 52C58 18 112 10 176 26C212 35 242 48 264 62" />
                      <path d="M40 70C94 92 174 88 232 54" opacity="0.6" />
                      <line x1="140" y1="0" x2="140" y2="24" opacity="0.45" />
                    </svg>
                  </div>

                  {/* Circular official logo emblem with gentle organic breathing */}
                  <div className="relative z-10 mt-2">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-full border border-[#9A7444]/25 dark:border-[#C9A472]/20"
                    />
                    <BrandLogo sizeClass="w-36 h-36 sm:w-40 sm:h-40" breathe priority />
                  </div>

                  <p className="mt-7 font-editorial italic text-[22px] sm:text-[24px] leading-snug text-[#1F1A17] dark:text-[#F5EFE8]">
                    “{CLINIC_INFO.sloganSecondary}”
                  </p>

                  <div
                    aria-hidden="true"
                    className="my-4 w-10 h-[1px] bg-[#9A7444]/50 dark:bg-[#C9A472]/50"
                  />

                  <p className="text-[12.5px] leading-relaxed text-[#5F564F] dark:text-[#C2B8AE] max-w-[26ch]">
                    Luana Almeida · Especialista em Sobrancelhas, Micropigmentadora, Estetacosmetóloga e Depiladora
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
