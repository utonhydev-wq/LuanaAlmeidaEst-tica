import { useMemo, useState } from 'react';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  buildWhatsAppUrl,
  type ClinicService,
  type ServiceCategory,
} from '../data/clinicData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { filterServices } from '../utils/servicesFilter';
import { CloseIcon, SearchIcon, ServiceLineArt, WhatsAppIcon } from './Icons';

function ServiceCard({
  service,
  index,
  gridVisible,
}: {
  service: ClinicService;
  index: number;
  gridVisible: boolean;
}) {
  const bookingLink = buildWhatsAppUrl(service.whatsappMessage);

  return (
    <article
      style={{ transitionDelay: `${Math.min(index * 55, 220)}ms` }}
      className={`reveal-item ${
        gridVisible ? 'reveal-visible' : ''
      } relative rounded-[22px] flex flex-col justify-between overflow-hidden bg-[#FFFFFF] dark:bg-[#1D1916] border border-[#E6DDD2] dark:border-[#2E2722] transition-colors duration-200 hover:border-[#9A7444]/60 dark:hover:border-[#C9A472]/55`}
    >
      {/* Pure CSS 60fps Border Beam strictly on the 4 main featured cards */}
      {service.featured && (
        <span aria-hidden="true" className="border-beam-frame">
          <span className="border-beam-spinner" />
        </span>
      )}

      {/* Subtle clipped authorial line-art accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-3 text-[#9A7444]/15 dark:text-[#C9A472]/15 overflow-hidden"
      >
        <ServiceLineArt variant={service.artVariant} className="w-28 h-20" />
      </div>

      <div className="relative z-10 p-6 sm:p-7 flex flex-col h-full">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#5F564F] dark:text-[#C2B8AE] mb-3.5">
          <span className="font-medium tracking-wide tabular-nums text-[#9A7444] dark:text-[#C9A472]">
            {service.number}
          </span>
          <span>{service.category}</span>
        </div>

        <h3 className="font-editorial text-[26px] sm:text-[28px] font-semibold leading-[1.15] text-[#1F1A17] dark:text-[#F5EFE8]">
          {service.title}
        </h3>

        <p className="mt-3 text-[14.5px] leading-[1.6] text-[#1F1A17]/85 dark:text-[#F5EFE8]/85">
          {service.summary}
        </p>

        <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#5F564F] dark:text-[#C2B8AE] flex-1">
          {service.details}
        </p>

        <div className="mt-6 pt-5 border-t border-[#E6DDD2]/80 dark:border-[#2E2722]">
          <a
            href={bookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-full text-[13.5px] font-semibold text-center leading-snug box-border overflow-hidden transition-colors duration-200 ${
              service.featured
                ? 'bg-[#9A7444] hover:bg-[#856236] dark:bg-[#C9A472] dark:hover:bg-[#D6B484] text-[#FFFFFF] dark:text-[#14110F]'
                : 'bg-[#F3EEE8] hover:bg-[#E9E0D5] dark:bg-[#26211D] dark:hover:bg-[#312A24] text-[#1F1A17] dark:text-[#F5EFE8] border border-[#E6DDD2] dark:border-[#2E2722]'
            }`}
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{service.ctaLabel}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const { ref: gridRef, visible: gridVisible } = useScrollReveal<HTMLDivElement>();

  const filteredServices = useMemo(
    () => filterServices(CLINIC_SERVICES, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const hasActiveFilters = selectedCategory !== 'Todos' || searchQuery.trim().length > 0;

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="py-16 sm:py-24 bg-[#F3EEE8]/60 dark:bg-[#181412] border-y border-[#E6DDD2] dark:border-[#2E2722]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#9A7444] dark:text-[#C9A472]">
            Especialidades & Formação
          </p>
          <h2
            id="servicos-heading"
            className="mt-2 font-editorial text-[2rem] sm:text-[2.65rem] font-medium leading-[1.12] text-[#1F1A17] dark:text-[#F5EFE8] text-balance"
          >
            Procedimentos pensados para respeitar seus traços naturais
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#5F564F] dark:text-[#C2B8AE]">
            Cada atendimento é conduzido com materiais de alta qualidade, técnica apurada e atenção
            individualizada. Selecione um procedimento para consultar disponibilidade pelo WhatsApp.
          </p>
        </div>

        {/* Search Input (16px on mobile to avoid iOS Safari auto-zoom) */}
        <div className="mt-8 max-w-xl">
          <label htmlFor="service-search" className="sr-only">
            Buscar procedimentos ou cursos
          </label>
          <div className="relative">
            <SearchIcon className="w-4 h-4 text-[#5F564F] dark:text-[#C2B8AE] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="service-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por sobrancelhas, cílios, micropigmentação, cursos..."
              className="w-full min-h-[48px] pl-11 pr-11 py-3 rounded-full bg-[#FFFFFF] dark:bg-[#1D1916] border border-[#E6DDD2] dark:border-[#2E2722] text-[16px] sm:text-[14.5px] text-[#1F1A17] dark:text-[#F5EFE8] placeholder:text-[#5F564F]/75 dark:placeholder:text-[#C2B8AE]/65 focus:border-[#9A7444] dark:focus:border-[#C9A472] transition-colors duration-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-[#5F564F] dark:text-[#C2B8AE] hover:text-[#1F1A17] dark:hover:text-[#F5EFE8] cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Circular / Rounded-full Filter Buttons with natural flex-wrap (no horizontal scroll on mobile) */}
        <div
          role="group"
          aria-label="Filtrar serviços por categoria"
          className="mt-3 flex flex-wrap items-center gap-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors duration-200 cursor-pointer border ${
                  active
                    ? 'bg-[#9A7444] dark:bg-[#C9A472] text-[#FFFFFF] dark:text-[#14110F] border-[#9A7444] dark:border-[#C9A472]'
                    : 'bg-[#FFFFFF] dark:bg-[#1D1916] text-[#5F564F] dark:text-[#C2B8AE] border-[#E6DDD2] dark:border-[#2E2722] hover:border-[#9A7444]/60 dark:hover:border-[#C9A472]/60 hover:text-[#1F1A17] dark:hover:text-[#F5EFE8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div ref={gridRef}>
          {filteredServices.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={index}
                  gridVisible={gridVisible}
                />
              ))}
            </div>
          ) : (
          <div className="mt-8 rounded-[22px] border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] p-8 text-center">
            <p className="font-editorial text-[24px] text-[#1F1A17] dark:text-[#F5EFE8]">
              Nenhum procedimento encontrado para “{searchQuery}”
            </p>
            <p className="mt-2 text-[14px] text-[#5F564F] dark:text-[#C2B8AE]">
              Experimente limpar a busca ou explorar todas as nossas especialidades.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todos');
                  setSearchQuery('');
                }}
                className="mt-5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#9A7444] dark:bg-[#C9A472] text-[#FFFFFF] dark:text-[#14110F] text-[13.5px] font-semibold cursor-pointer"
              >
                Mostrar todos os serviços
              </button>
            )}
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
