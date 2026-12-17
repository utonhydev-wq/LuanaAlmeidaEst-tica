import { useEffect, useState } from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import type { ClinicStatus } from '../utils/businessHours';
import { BrandLogo } from './BrandLogo';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  status: ClinicStatus;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#localizacao', label: 'Horários & Local' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Header({ status, isDark, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 bg-[#FAF8F5]/92 dark:bg-[#14110F]/92 backdrop-blur-md border-b border-[#E6DDD2] dark:border-[#2E2722]"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[68px] md:h-[74px] flex items-center justify-between gap-3">
        {/* Brand lockup + live compact pill (full name NEVER truncated) */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 sm:gap-3 group focus-visible:rounded-lg"
            aria-label="Início - Clínica de Beleza Luana Almeida"
          >
            <BrandLogo sizeClass="w-10 h-10 sm:w-11 sm:h-11" priority />
            <span className="font-editorial text-[16px] sm:text-[19px] lg:text-[21px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#1F1A17] dark:text-[#F5EFE8]">
              {CLINIC_INFO.name}
            </span>
          </a>

          {/* Live Compact Status Pill right next to the brand */}
          <span
            aria-live="polite"
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-tight border ${
              status.isOpen
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200/90 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70'
                : 'bg-rose-50 text-rose-800 border-rose-200/90 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/70'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${
                status.isOpen
                  ? 'bg-emerald-600 dark:bg-emerald-400'
                  : 'bg-rose-600 dark:bg-rose-400'
              }`}
            />
            {status.compactLabel}
          </span>
        </div>

        {/* Desktop navigation + Theme toggle (44px x 44px) */}
        <div className="hidden md:flex items-center gap-7 shrink-0">
          <nav aria-label="Navegação principal" className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[14px] font-medium text-[#5F564F] dark:text-[#C2B8AE] hover:text-[#1F1A17] dark:hover:text-[#F5EFE8] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:scale-x-0 hover:after:scale-x-100 after:origin-left after:bg-[#9A7444] dark:after:bg-[#C9A472] after:transition-transform after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={isDark ? 'Modo claro' : 'Modo escuro'}
            className="w-11 h-11 rounded-full flex items-center justify-center border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] text-[#1F1A17] dark:text-[#F5EFE8] hover:border-[#9A7444] dark:hover:border-[#C9A472] transition-colors duration-200 cursor-pointer shrink-0"
          >
            {isDark ? <SunIcon className="w-[18px] h-[18px]" /> : <MoonIcon className="w-[18px] h-[18px]" />}
          </button>
        </div>

        {/* Mobile menu button (44px x 44px) - Theme toggle sits inside mobile menu to keep header airy */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="md:hidden w-11 h-11 shrink-0 rounded-full flex items-center justify-center border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] text-[#1F1A17] dark:text-[#F5EFE8] transition-colors duration-200 cursor-pointer"
        >
          {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-[#E6DDD2] dark:border-[#2E2722] bg-[#FAF8F5] dark:bg-[#14110F] px-4 pt-3 pb-5 shadow-lg"
        >
          {/* Theme toggle positioned cleanly at the top of the Mobile Menu */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6DDD2] dark:border-[#2E2722]">
            <span className="text-[13px] font-medium text-[#5F564F] dark:text-[#C2B8AE]">
              Aparência do site
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="min-h-[44px] px-4 rounded-full inline-flex items-center gap-2 border border-[#E6DDD2] dark:border-[#2E2722] bg-[#FFFFFF] dark:bg-[#1D1916] text-[13px] font-medium text-[#1F1A17] dark:text-[#F5EFE8] cursor-pointer"
            >
              {isDark ? (
                <>
                  <SunIcon className="w-4 h-4 text-[#C9A472]" />
                  <span>Modo Claro</span>
                </>
              ) : (
                <>
                  <MoonIcon className="w-4 h-4 text-[#9A7444]" />
                  <span>Modo Escuro</span>
                </>
              )}
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 rounded-xl flex items-center text-[15px] font-medium text-[#1F1A17] dark:text-[#F5EFE8] hover:bg-[#F3EEE8] dark:hover:bg-[#1D1916] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-[#E6DDD2] dark:border-[#2E2722] flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl(
                'Olá! Gostaria de agendar um atendimento na Clínica de Beleza Luana Almeida.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2.5 w-full min-h-[46px] px-5 py-3 rounded-full bg-[#9A7444] dark:bg-[#C9A472] text-[#FFFFFF] dark:text-[#14110F] text-[14px] font-semibold text-center leading-snug box-border overflow-hidden"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
