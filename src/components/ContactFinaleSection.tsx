import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_INFO, CAMPAIGN_IMAGES } from '../config/brand';
import { CLOSING_CONTENT } from '../content/landingContent';
import { MediaFrame } from './MediaFrame';
import { PopStar } from './PopArtMotifs';

gsap.registerPlugin(ScrollTrigger);

export function ContactFinaleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Slow dolly-out finale camera movement
        gsap.fromTo(
          bgRef.current,
          { scale: 1.18 },
          {
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          '.finale-reveal',
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#11131C] text-[#FAF6EE]"
    >
      {/* Full-bleed photographic finale */}
      <div className="relative min-h-[78vh] flex flex-col justify-between">
        <div
          ref={bgRef}
          className="absolute inset-0 will-change-transform origin-center"
        >
          <MediaFrame
            src={CAMPAIGN_IMAGES.finaleUniverso}
            alt="Mesa criativa com leque de cores, cadernos abertos, lápis de cor, marcadores e papéis de presente sob iluminação dourada"
            className="h-full w-full"
            fallbackBg="#7B2CBF"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#11131C] via-[#11131C]/72 to-[#7B2CBF]/55"
          />
        </div>

        {/* Vibrant Pop Art top seam */}
        <div className="relative z-10 h-3 w-full flex" aria-hidden="true">
          <span className="flex-1 bg-[#FFD600]" />
          <span className="flex-1 bg-[#FF5A36]" />
          <span className="flex-1 bg-[#FF2E8B]" />
          <span className="flex-1 bg-[#00D4FF]" />
          <span className="flex-1 bg-[#B8F227]" />
        </div>

        {/* Closing Campaign Callout */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="relative max-w-4xl">
            <PopStar
              className="pointer-events-none absolute -top-12 right-0 hidden sm:block h-16 w-16"
              color="#FFD600"
              points={8}
            />

            <p className="finale-reveal text-xs sm:text-sm font-bold uppercase tracking-widest text-[#B8F227]">
              {CLOSING_CONTENT.eyebrow}
            </p>

            <h2 className="finale-reveal mt-3 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-extrabold leading-[1.01] tracking-tight text-[#FAF6EE]">
              {CLOSING_CONTENT.title}
            </h2>

            <p className="finale-reveal mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-[#FAF6EE]/90">
              {CLOSING_CONTENT.body}
            </p>

            <div className="finale-reveal mt-10 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-md border-2 border-[#11131C] bg-[#B8F227] px-7 py-4 font-display text-base sm:text-lg font-extrabold text-[#11131C] whitespace-nowrap shadow-[6px_6px_0_#11131C] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8F227]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp {BRAND_INFO.whatsappDisplay}</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-md border-2 border-[#FAF6EE] bg-[#FF2E8B] px-7 py-4 font-display text-base sm:text-lg font-extrabold text-[#FAF6EE] whitespace-nowrap shadow-[6px_6px_0_#11131C] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2E8B]"
              >
                <Instagram className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet, clean editorial footer */}
      <footer className="relative z-10 border-t border-white/15 bg-[#11131C]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="font-display text-lg font-extrabold text-[#FAF6EE]">
              {BRAND_INFO.name}
            </p>
            <p className="mt-1 flex items-start gap-2 text-sm text-[#FAF6EE]/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" aria-hidden="true" />
              <span>{BRAND_INFO.fullAddress}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#FAF6EE]/80">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFD600] transition-colors whitespace-nowrap"
            >
              WhatsApp: {BRAND_INFO.whatsappDisplay}
            </a>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF2E8B] transition-colors whitespace-nowrap"
            >
              Instagram: {BRAND_INFO.instagramHandle}
            </a>
            <a
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00D4FF] transition-colors whitespace-nowrap"
            >
              Google Maps
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] border-t border-white/10 px-5 py-4 sm:px-8 lg:px-12">
          <p className="text-xs text-[#FAF6EE]/65 text-center sm:text-right">
            Desenvolvido por{' '}
            <a
              href="https://www.midiaglobaldigital.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-semibold text-[#FAF6EE] underline decoration-[#FFD600]/60 underline-offset-4 transition-colors hover:text-[#FFD600] hover:decoration-[#FFD600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
            >
              Mídia Global Digital
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
