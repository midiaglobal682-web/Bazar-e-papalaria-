import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO, CAMPAIGN_IMAGES } from '../config/brand';
import { HERO_CONTENT } from '../content/landingContent';
import { MediaFrame } from './MediaFrame';
import { PopStar, TornPaperDivider } from './PopArtMotifs';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const starOneRef = useRef<HTMLDivElement>(null);
  const starTwoRef = useRef<HTMLDivElement>(null);
  const swatchRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Initial cinematic dolly-in + camera settle
        const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        introTl
          .fromTo(
            cameraRef.current,
            { scale: 1.18, xPercent: 1.5, yPercent: 1 },
            { scale: 1.05, xPercent: 0, yPercent: 0, duration: 1.9, ease: 'power2.out' }
          )
          .fromTo(
            '.hero-kicker',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.7 },
            0.2
          )
          .fromTo(
            '.hero-word',
            { yPercent: 115, rotate: 2 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 0.85,
              stagger: 0.065,
              ease: 'power4.out',
            },
            0.3
          )
          .fromTo(
            '.hero-subtitle',
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75 },
            0.78
          )
          .fromTo(
            '.hero-cta',
            { y: 22, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.12 },
            0.95
          )
          .fromTo(
            [starOneRef.current, starTwoRef.current, swatchRef.current],
            { scale: 0.4, opacity: 0, rotate: -25 },
            {
              scale: 1,
              opacity: 1,
              rotate: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: 'back.out(1.6)',
            },
            0.75
          );

        // Ambient graphic micro-motion
        gsap.to(starOneRef.current, {
          rotation: 18,
          y: -10,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to(starTwoRef.current, {
          rotation: -14,
          y: 12,
          duration: 4.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Multi-layer scroll parallax & camera push-out into Section 02
        gsap.to(cameraRef.current, {
          scale: 1.16,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(contentRef.current, {
          yPercent: -16,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to([starOneRef.current, swatchRef.current], {
          yPercent: -42,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleWords = HERO_CONTENT.title.split(' ');

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#11131C] flex flex-col justify-end"
    >
      {/* Full-bleed photographic cinema layer */}
      <div
        ref={cameraRef}
        className="absolute inset-0 will-change-transform origin-center"
      >
        <MediaFrame
          src={CAMPAIGN_IMAGES.heroCinema}
          alt="Composição publicitária de cadernos coloridos, lápis, canetas, papéis, materiais de desenho e mochila em estúdio com iluminação cinematográfica"
          className="h-full w-full"
          priority
          fallbackBg="#1B3FFF"
        />
        {/* Measured scrims ensuring crisp >=4.5:1 contrast over the photograph */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11131C]/92 via-[#11131C]/62 to-[#11131C]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11131C] via-[#11131C]/35 to-transparent"
        />
      </div>

      {/* Depth Pop Art graphic plane */}
      <div
        ref={starOneRef}
        className="pointer-events-none absolute right-[8%] top-[18%] z-10 hidden md:block will-change-transform"
      >
        <PopStar className="h-16 w-16 lg:h-20 lg:w-20 drop-shadow-[6px_6px_0_#11131C]" color="#FFD600" points={8} />
      </div>

      <div
        ref={starTwoRef}
        className="pointer-events-none absolute right-[24%] bottom-[24%] z-10 hidden lg:block will-change-transform"
      >
        <PopStar className="h-12 w-12 drop-shadow-[4px_4px_0_#11131C]" color="#FF2E8B" points={4} />
      </div>

      <div
        ref={swatchRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-28 z-10 hidden xl:flex flex-col gap-2 rounded-sm border-2 border-[#11131C] bg-[#FAF6EE] p-2.5 pop-frame-shadow will-change-transform"
      >
        <span className="h-5 w-10 bg-[#FFD600]" />
        <span className="h-5 w-10 bg-[#FF5A36]" />
        <span className="h-5 w-10 bg-[#FF2E8B]" />
        <span className="h-5 w-10 bg-[#1B3FFF]" />
        <span className="h-5 w-10 bg-[#00D4FF]" />
        <span className="h-5 w-10 bg-[#B8F227]" />
      </div>

      {/* Main editorial composition */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28"
      >
        <div className="max-w-3xl">
          <div className="overflow-hidden mb-4">
            <p className="hero-kicker inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#FFD600]">
              <span>{HERO_CONTENT.kicker}</span>
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold leading-[1.01] tracking-tight text-[#FAF6EE]">
            {titleWords.map((word, index) => {
              const isHighlight = index >= titleWords.length - 2;
              return (
                <span
                  key={`${word}-${index}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.24em] pb-1"
                >
                  <span
                    className={`hero-word inline-block will-change-transform ${
                      isHighlight ? 'text-[#FFD600]' : 'text-[#FAF6EE]'
                    }`}
                  >
                    {word}
                  </span>
                </span>
              );
            })}
          </h1>

          <p className="hero-subtitle mt-5 max-w-xl text-base sm:text-lg lg:text-xl leading-relaxed text-[#FAF6EE]/90">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border-2 border-[#11131C] bg-[#FFD600] px-6 py-3.5 font-display text-sm sm:text-base font-extrabold text-[#11131C] whitespace-nowrap shrink-0 shadow-[5px_5px_0_#FF5A36] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#FF5A36] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD600]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{HERO_CONTENT.primaryCta}</span>
            </a>

            <a
              href="#universo"
              className="hero-cta inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border-2 border-[#FAF6EE]/70 bg-[#11131C]/65 px-6 py-3.5 font-display text-sm sm:text-base font-bold text-[#FAF6EE] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-[#00D4FF] hover:bg-[#1B3FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowDownRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Organic paper-cut transition into Section 02 */}
      <div className="relative z-20 -mb-px w-full pointer-events-none">
        <TornPaperDivider fill="#FFD600" />
      </div>
    </section>
  );
}
