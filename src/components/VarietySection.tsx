import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMPAIGN_IMAGES } from '../config/brand';
import { VARIETY_CONTENT } from '../content/landingContent';
import { MediaFrame } from './MediaFrame';
import { PopStar, TornPaperDivider } from './PopArtMotifs';

gsap.registerPlugin(ScrollTrigger);

export function VarietySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameMainRef = useRef<HTMLDivElement>(null);
  const frameTopRightRef = useRef<HTMLDivElement>(null);
  const frameBottomRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.variety-headline',
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          frameMainRef.current,
          { clipPath: 'inset(10% 0% 10% 0%)', scale: 1.08 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: frameMainRef.current,
              start: 'top 85%',
              end: 'top 30%',
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          frameTopRightRef.current,
          { yPercent: 18, rotate: -3 },
          {
            yPercent: -14,
            rotate: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          frameBottomRef.current,
          { yPercent: 22, scale: 0.95 },
          {
            yPercent: -12,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="dia-a-dia"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#11131C] text-[#FAF6EE] bg-halftone-dark"
    >
      {/* Vibrant Pop Art top accent band */}
      <div className="h-3 w-full flex" aria-hidden="true">
        <span className="flex-1 bg-[#FF2E8B]" />
        <span className="flex-1 bg-[#FFD600]" />
        <span className="flex-1 bg-[#00D4FF]" />
        <span className="flex-1 bg-[#B8F227]" />
        <span className="flex-1 bg-[#FF5A36]" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Editorial Copy & Highlights */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#00D4FF]">
              {VARIETY_CONTENT.eyebrow}
            </p>

            <h2 className="variety-headline mt-3 font-display text-[clamp(2.2rem,4.3vw,3.9rem)] font-extrabold leading-[1.03] tracking-tight text-[#FAF6EE]">
              {VARIETY_CONTENT.title}
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#FAF6EE]/85">
              {VARIETY_CONTENT.lead}
            </p>

            <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {VARIETY_CONTENT.highlights.map((item) => (
                <div key={item.label} className="py-5 flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-3.5 w-3.5 shrink-0 rotate-45"
                    style={{ backgroundColor: item.color }}
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#FAF6EE]">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF6EE]/78">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Layered Editorial Photographic Collage */}
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto max-w-2xl pb-12 sm:pb-16">
              {/* Background kinetic color block */}
              <div
                aria-hidden="true"
                className="absolute -top-6 -left-4 right-10 bottom-16 rounded-2xl bg-[#1B3FFF] opacity-90"
              />

              {/* Primary large editorial shot */}
              <div
                ref={frameMainRef}
                className="relative z-10 overflow-hidden rounded-xl border-2 border-[#FAF6EE] bg-[#1B1F2E] will-change-transform"
              >
                <MediaFrame
                  src={CAMPAIGN_IMAGES.cadernosEscrita}
                  alt="Cadernos abertos, lápis de madeira e canetas coloridas em composição editorial de alta definição"
                  className="aspect-[4/3] w-full"
                />
              </div>

              {/* Overlapping floating macro cutout top-right */}
              <div
                ref={frameTopRightRef}
                className="relative z-20 -mt-12 ml-auto w-[62%] sm:w-[48%] rounded-lg border-2 border-[#11131C] bg-[#FFD600] p-2 shadow-[8px_8px_0_#FF2E8B] will-change-transform"
              >
                <MediaFrame
                  src={CAMPAIGN_IMAGES.papelariaMacro}
                  alt="Detalhe macro de folhas coloridas, fitas decorativas e clipes metálicos sob luz natural de estúdio"
                  className="aspect-[4/3] w-full rounded-sm"
                />
              </div>

              {/* Overlapping wide atmospheric detail bottom-left */}
              <div
                ref={frameBottomRef}
                className="relative z-30 -mt-10 sm:-mt-16 w-[76%] sm:w-[60%] rounded-lg border-2 border-[#FAF6EE] bg-[#FF5A36] p-2 shadow-[8px_8px_0_#00D4FF] will-change-transform"
              >
                <MediaFrame
                  src={CAMPAIGN_IMAGES.finaleUniverso}
                  alt="Mesa criativa com leque de cores, cadernos e materiais de arte iluminados lateralmente"
                  className="aspect-[16/9] w-full rounded-sm"
                />
              </div>

              <PopStar
                className="pointer-events-none absolute -right-4 top-6 z-30 h-14 w-14"
                color="#B8F227"
                points={8}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Organic paper-cut transition into Section 04 */}
      <div className="relative -mb-px w-full pointer-events-none">
        <TornPaperDivider fill="#FAF6EE" />
      </div>
    </section>
  );
}
