import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin } from 'lucide-react';
import { BRAND_INFO, CAMPAIGN_IMAGES } from '../config/brand';
import { TRUST_CONTENT } from '../content/landingContent';
import { MediaFrame } from './MediaFrame';
import {
  GoogleMark,
  NotebookSpiralEdge,
  PartialStarRating,
  PopStar,
} from './PopArtMotifs';

gsap.registerPlugin(ScrollTrigger);

export function TrustReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scoreCardRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.trust-reveal',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 74%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          scoreCardRef.current,
          { y: 44, rotate: 1.5, opacity: 0 },
          {
            y: 0,
            rotate: -1,
            opacity: 1,
            duration: 0.85,
            ease: 'back.out(1.3)',
            scrollTrigger: {
              trigger: scoreCardRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          photoRef.current,
          { yPercent: 10 },
          {
            yPercent: -8,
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
      id="confianca"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF6EE] text-[#11131C] bg-notebook-grid"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Neighborhood connection & editorial still-life */}
          <div className="lg:col-span-6">
            <p className="trust-reveal inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#1B3FFF]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{TRUST_CONTENT.eyebrow}</span>
            </p>

            <h2 className="trust-reveal mt-3 font-display text-[clamp(2.1rem,4.2vw,3.75rem)] font-extrabold leading-[1.03] tracking-tight text-[#11131C]">
              {TRUST_CONTENT.title}
            </h2>

            <p className="trust-reveal mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#11131C]/85">
              {TRUST_CONTENT.body}
            </p>

            {/* Editorial neighborhood photo accent */}
            <div ref={photoRef} className="trust-reveal relative mt-10 max-w-lg will-change-transform">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-lg border-2 border-[#11131C] bg-[#FF5A36]"
              />
              <div className="relative overflow-hidden rounded-lg border-2 border-[#11131C] bg-[#FAF6EE] p-2">
                <MediaFrame
                  src={CAMPAIGN_IMAGES.brinquedosBazar}
                  alt="Artigos variados de bazar, caixas coloridas, fitas e brinquedos criativos em estúdio"
                  className="aspect-[16/10] w-full rounded-sm"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Pop Art Google Reputation Module */}
          <div className="relative lg:col-span-6">
            <PopStar
              className="pointer-events-none absolute -top-8 right-2 z-20 h-14 w-14"
              color="#FF2E8B"
              points={8}
            />

            <div
              ref={scoreCardRef}
              className="relative mx-auto max-w-xl rounded-xl border-2 border-[#11131C] bg-[#11131C] text-[#FAF6EE] shadow-[14px_14px_0_#FFD600] will-change-transform"
            >
              <NotebookSpiralEdge
                ringColor="#FF5A36"
                holeColor="#FAF6EE"
                className="-mt-3.5 px-4"
              />

              <div className="p-6 sm:p-10">
                {/* 1. Google visual identification */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#FAF6EE]">
                      <GoogleMark className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold text-[#FAF6EE]">
                        {TRUST_CONTENT.googleModule.heading}
                      </p>
                      <p className="text-xs text-[#FAF6EE]/70">
                        {BRAND_INFO.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2, 3, 4. Highlighted Score + Proportional Stars + Review Count */}
                <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono-tabular font-display text-6xl sm:text-7xl font-extrabold leading-none tracking-tight text-[#FFD600]">
                      {BRAND_INFO.googleRating.scoreDisplay}
                    </span>
                    <span className="font-mono-tabular text-xl font-bold text-[#FAF6EE]/70">
                      / {BRAND_INFO.googleRating.maxScore}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <PartialStarRating
                      score={BRAND_INFO.googleRating.scoreValue}
                      size={26}
                    />
                    <p className="font-mono-tabular text-sm sm:text-base font-semibold text-[#FAF6EE]">
                      {BRAND_INFO.googleRating.reviewCount} avaliações no Google
                    </p>
                  </div>
                </div>

                {/* 5. Trust message */}
                <p className="mt-7 text-base leading-relaxed text-[#FAF6EE]/88">
                  {TRUST_CONTENT.googleModule.message}
                </p>

                {/* 6. Button to consult original reviews */}
                <div className="mt-8">
                  <a
                    href={BRAND_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-md border-2 border-[#11131C] bg-[#00D4FF] px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#11131C] whitespace-nowrap shadow-[5px_5px_0_#FF2E8B] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#FF2E8B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF]"
                  >
                    <span>{TRUST_CONTENT.googleModule.ctaLabel}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#FAF6EE]/65">
                  {TRUST_CONTENT.googleModule.transparencyNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
