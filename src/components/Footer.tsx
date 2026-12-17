import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { BrandLogo } from './BrandLogo';
import {
  CalendarIcon,
  InstagramIcon,
  MapPinIcon,
  ReviewStarIcon,
  WhatsAppIcon,
} from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = [
    {
      label: `WhatsApp ${CLINIC_INFO.whatsappDisplay}`,
      href: buildWhatsAppUrl(
        'Olá! Vim pelo site da Clínica de Beleza Luana Almeida e gostaria de atendimento.'
      ),
      icon: WhatsAppIcon,
    },
    {
      label: 'Agendamento Online (Maapp)',
      href: CLINIC_INFO.bookingUrl,
      icon: CalendarIcon,
    },
    {
      label: `Instagram ${CLINIC_INFO.instagramHandle}`,
      href: CLINIC_INFO.instagramUrl,
      icon: InstagramIcon,
    },
    {
      label: 'Localização no Google Maps',
      href: CLINIC_INFO.mapsUrl,
      icon: MapPinIcon,
    },
    {
      label: 'Avaliar no Google',
      href: CLINIC_INFO.googleReviewUrl,
      icon: ReviewStarIcon,
    },
  ];

  return (
    <footer
      className="bg-[#F3EEE8] dark:bg-[#181412] border-t border-[#E6DDD2] dark:border-[#2E2722] pt-14 pb-28 md:pb-16"
      style={{ paddingBottom: 'max(7rem, calc(5.5rem + env(safe-area-inset-bottom)))' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E6DDD2] dark:border-[#2E2722]">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandLogo sizeClass="w-12 h-12" />
              <div>
                <p className="font-editorial text-[21px] font-semibold leading-tight text-[#1F1A17] dark:text-[#F5EFE8]">
                  {CLINIC_INFO.name}
                </p>
                <p className="text-[12.5px] text-[#5F564F] dark:text-[#C2B8AE]">
                  {CLINIC_INFO.sloganSecondary}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[14px] leading-[1.65] text-[#5F564F] dark:text-[#C2B8AE] max-w-[40ch]">
              {CLINIC_INFO.sloganPrimary} Especialistas em olhar atendendo Jaboatão dos Guararapes,
              Boa Viagem e Itapuama.
            </p>
          </div>

          {/* Address & Hours Column */}
          <div className="md:col-span-3 space-y-4">
            <div>
              <h3 className="text-[13px] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
                Endereço
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5F564F] dark:text-[#C2B8AE]">
                {CLINIC_INFO.address}
              </p>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
                Horários
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5F564F] dark:text-[#C2B8AE] tabular-nums">
                Terça a Sábado: 08:00 às 18:00
                <br />
                Domingo e Segunda: Fechado
              </p>
            </div>
          </div>

          {/* Aligned Official Links Column */}
          <div className="md:col-span-4">
            <h3 className="text-[13px] font-semibold text-[#1F1A17] dark:text-[#F5EFE8]">
              Canais Oficiais
            </h3>
            <ul className="mt-3 space-y-2.5">
              {footerLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 min-h-[36px] text-[14px] text-[#5F564F] dark:text-[#C2B8AE] hover:text-[#9A7444] dark:hover:text-[#C9A472] transition-colors duration-200"
                    >
                      <Icon className="w-[17px] h-[17px] shrink-0 text-[#9A7444] dark:text-[#C9A472]" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#5F564F] dark:text-[#C2B8AE]">
          <p>© {year} {CLINIC_INFO.name}. Todos os direitos reservados.</p>
          <p>Guararapes · Jaboatão dos Guararapes – PE</p>
        </div>
      </div>
    </footer>
  );
}
