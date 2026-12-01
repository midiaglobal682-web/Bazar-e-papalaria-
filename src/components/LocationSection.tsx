import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Navigation } from 'lucide-react';
import { BRAND_INFO, CAMPAIGN_IMAGES } from '../config/brand';
import { LOCATION_CONTENT } from '../content/landingContent';
import { MediaFrame } from './MediaFrame';
import { PopStar } from './PopArtMotifs';

gsap.registerPlugin(ScrollTrigger);

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pinGraphicRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Cinematic iris/wipe transition into location stage
        gsap.fromTo(
          curtainRef.current,
          { clipPath: 'inset(6% 4% 6% 4% round 28px)', scale: 0.96 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 20%',
              scrub: 0.85,
            },
          }
        );

        gsap.fromTo(
          '.location-stagger',
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              once: true,
            },
          }
        );

        gsap.to(pinGraphicRef.current, {
          y: -12,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="localizacao"
      ref={sectionRef}
      className="relative bg-[#FAF6EE]"
    >
      <div
        ref={curtainRef}
        className="relative overflow-hidden bg-[#1B3FFF] text-[#FAF6EE] bg-halftone-dark will-change-transform"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Left: Stylized Pop Art Architectural Neighborhood Poster */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#11131C] bg-[#FFD600] p-4 sm:p-6 shadow-[14px_14px_0_#11131C]">
                <div className="relative overflow-hidden rounded-xl border-2 border-[#11131C] bg-[#FAF6EE] p-5 sm:p-8 bg-notebook-grid">
                  {/* Stylized geometric map illustration (editorial art, not a fake widget) */}
                  <svg
                    viewBox="0 0 480 300"
                    className="w-full h-auto"
                    aria-hidden="true"
                  >
                    <rect width="480" height="300" fill="none" />
                    {/* Stylized neighborhood avenues */}
                    <path
                      d="M-10 75 L490 120"
                      stroke="#11131C"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-10 75 L490 120"
                      stroke="#FAF6EE"
                      strokeWidth="6"
                      strokeDasharray="10 10"
                    />
                    <path
                      d="M110 -10 L175 310"
                      stroke="#11131C"
                      strokeWidth="14"
                    />
                    <path
                      d="M340 -10 L290 310"
                      stroke="#00D4FF"
                      strokeWidth="10"
                    />
                    <path
                      d="M-10 215 L490 185"
                      stroke="#FF5A36"
                      strokeWidth="10"
                    />

                    {/* Pop Art neighborhood color blocks */}
                    <rect
                      x="185"
                      y="118"
                      width="95"
                      height="62"
                      rx="6"
                      fill="#FF2E8B"
                      stroke="#11131C"
                      strokeWidth="3"
                    />
                    <rect
                      x="38"
                      y="112"
                      width="68"
                      height="70"
                      rx="6"
                      fill="#B8F227"
                      stroke="#11131C"
                      strokeWidth="3"
                    />
                    <circle
                      cx="385"
                      cy="170"
                      r="34"
                      fill="#FFD600"
                      stroke="#11131C"
                      strokeWidth="3"
                    />
                  </svg>

                  {/* Floating Pin Marker */}
                  <div
                    ref={pinGraphicRef}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center will-change-transform"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-3 border-[#11131C] bg-[#FF5A36] text-[#FAF6EE] shadow-[5px_5px_0_#11131C]">
                      <MapPin className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <span className="mt-2 rounded-sm border-2 border-[#11131C] bg-[#11131C] px-3 py-1 font-display text-xs font-extrabold text-[#FFD600] whitespace-nowrap">
                      {BRAND_INFO.streetLine}
                    </span>
                  </div>
                </div>

                {/* Inset studio photograph preview */}
                <div className="mt-4 flex flex-col sm:flex-row items-stretch gap-4">
                  <div className="sm:w-1/2 overflow-hidden rounded-lg border-2 border-[#11131C]">
                    <MediaFrame
                      src={CAMPAIGN_IMAGES.mochilasEscolar}
                      alt="Mochilas e materiais escolares coloridos em exposição de estúdio"
                      className="h-32 sm:h-full w-full"
                    />
                  </div>
                  <div className="sm:w-1/2 rounded-lg border-2 border-[#11131C] bg-[#11131C] p-4 text-[#FAF6EE] flex flex-col justify-center">
                    <p className="font-mono-tabular text-xs font-bold text-[#FFD600]">
                      {BRAND_INFO.cep}
                    </p>
                    <p className="mt-1 font-display text-base font-bold leading-snug">
                      {BRAND_INFO.districtLine}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Address & Directions CTA */}
            <div className="relative lg:col-span-6">
              <PopStar
                className="pointer-events-none absolute -top-10 right-0 h-14 w-14"
                color="#B8F227"
                points={4}
              />

              <p className="location-stagger text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FFD600]">
                {LOCATION_CONTENT.eyebrow}
              </p>

              <h2 className="location-stagger mt-3 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.03] tracking-tight text-[#FAF6EE]">
                {LOCATION_CONTENT.title}
              </h2>

              <p className="location-stagger mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#FAF6EE]/88">
                {LOCATION_CONTENT.subtitle}
              </p>

              <address className="location-stagger mt-8 not-italic rounded-xl border-2 border-[#FAF6EE]/30 bg-[#11131C]/55 p-6 backdrop-blur-sm">
                <p className="font-display text-xl sm:text-2xl font-bold text-[#FFD600]">
                  {BRAND_INFO.streetLine}
                </p>
                <p className="mt-1.5 text-base sm:text-lg text-[#FAF6EE]">
                  {BRAND_INFO.districtLine}
                </p>
                <p className="mt-1 font-mono-tabular text-sm text-[#00D4FF]">
                  {BRAND_INFO.cep}
                </p>
              </address>

              <div className="location-stagger mt-8">
                <a
                  href={BRAND_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-3 rounded-md border-2 border-[#11131C] bg-[#FFD600] px-7 py-3.5 font-display text-base font-extrabold text-[#11131C] whitespace-nowrap shadow-[6px_6px_0_#FF2E8B] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#FF2E8B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD600]"
                >
                  <Navigation className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{LOCATION_CONTENT.ctaLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
