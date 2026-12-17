import { useState } from 'react';
import { FAQ_ITEMS } from '../data/clinicData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PlusIcon } from './Icons';

export function FaqSection() {
  // CRITICAL: Always starts completely closed (null, never 0)
  const [openId, setOpenId] = useState<string | null>(null);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-heading"
      className="py-16 sm:py-24 bg-[#FAF8F5] dark:bg-[#14110F]"
    >
      <div
        ref={ref}
        className={`reveal-item ${visible ? 'reveal-visible' : ''} max-w-4xl mx-auto px-4 sm:px-6`}
      >
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#9A7444] dark:text-[#C9A472]">
            Dúvidas Frequentes
          </p>
          <h2
            id="duvidas-heading"
            className="mt-2 font-editorial text-[2rem] sm:text-[2.65rem] font-medium leading-[1.12] text-[#1F1A17] dark:text-[#F5EFE8] text-balance"
          >
            Informações rápidas antes do seu agendamento
          </h2>
        </div>

        <div className="mt-8 border-t border-[#E6DDD2] dark:border-[#2E2722] divide-y divide-[#E6DDD2] dark:divide-[#2E2722]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full min-h-[60px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-[15.5px] sm:text-[16.5px] font-medium leading-snug text-[#1F1A17] dark:text-[#F5EFE8] group-hover:text-[#9A7444] dark:group-hover:text-[#C9A472] transition-colors duration-200">
                    {item.question}
                  </span>

                  {/* Circular + icon rotating smoothly 45deg to × (zero chevrons/arrows) */}
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 shrink-0 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#9A7444] dark:border-[#C9A472] bg-[#9A7444]/10 dark:bg-[#C9A472]/15 text-[#9A7444] dark:text-[#C9A472]'
                        : 'border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] text-[#9A7444] dark:text-[#C9A472] group-hover:border-[#9A7444] dark:group-hover:border-[#C9A472]'
                    }`}
                  >
                    <PlusIcon
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    className="pb-5 pr-12 text-[14.5px] leading-[1.68] text-[#5F564F] dark:text-[#C2B8AE]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
