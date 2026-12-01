import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_INFO } from '../config/brand';

const NAV_LINKS = [
  { label: 'Universo', href: '#universo' },
  { label: 'Variedade', href: '#dia-a-dia' },
  { label: 'Avaliações', href: '#confianca' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#11131C]/92 backdrop-blur-md border-b border-white/12'
            : 'bg-gradient-to-b from-[#11131C]/80 via-[#11131C]/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-8 lg:px-12">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#FAF6EE] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD600]"
          >
            {BRAND_INFO.name}
          </a>

          {/* Zone 2: Clean single-line typography navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#FAF6EE]/88"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#FFD600] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FFD600] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD600]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#FFD600] px-4 py-2 font-display text-xs sm:text-sm font-bold text-[#11131C] whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#ffe142] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-[#11131C]/70 text-[#FAF6EE] transition-colors hover:border-[#FFD600] hover:text-[#FFD600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#11131C] px-6 pt-24 pb-10 lg:hidden bg-halftone-dark"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 border-b border-white/12 pb-4 font-display text-3xl font-extrabold text-[#FAF6EE] transition-colors hover:text-[#FFD600]"
              >
                <span className="font-mono-tabular text-sm font-bold text-[#FFD600]">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-3 rounded-md bg-[#FFD600] px-6 py-4 font-display text-base font-extrabold text-[#11131C]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Fale com a gente no WhatsApp</span>
            </a>
            <p className="text-center text-xs text-[#FAF6EE]/70">
              {BRAND_INFO.streetLine} · {BRAND_INFO.districtLine}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
