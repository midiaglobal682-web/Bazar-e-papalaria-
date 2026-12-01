import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_PANELS, type CategoryPanel } from '../content/landingContent';
import { MediaFrame } from './MediaFrame';
import { NotebookSpiralEdge, PopStar, RulerScaleGraphic } from './PopArtMotifs';

gsap.registerPlugin(ScrollTrigger);

function getPatternClass(pattern: CategoryPanel['pattern'], isLightText: boolean) {
  if (pattern === 'halftone') {
    return isLightText ? 'bg-halftone-dark' : 'bg-halftone-ink';
  }
  if (pattern === 'grid') return 'bg-notebook-grid';
  if (pattern === 'lines') return 'bg-notebook-lines';
  return '';
}

function CategoryArtwork({
  panel,
  isLightText,
}: {
  panel: CategoryPanel;
  isLightText: boolean;
}) {
  if (panel.frameVariant === 'poster') {
    return (
      <div className="relative mx-auto w-full max-w-xl">
        <div
          aria-hidden="true"
          className="absolute -left-4 -top-4 h-full w-full rounded-sm border-2 border-[#11131C]"
          style={{ backgroundColor: panel.accentColor }}
        />
        <div className="relative rounded-sm border-2 border-[#11131C] bg-[#FAF6EE] p-3 pop-frame-shadow">
          <MediaFrame
            src={panel.image}
            alt={panel.imageAlt}
            objectPosition={panel.objectPosition}
            className="aspect-[4/3] w-full"
            imgClassName="category-img-parallax scale-[1.06]"
          />
        </div>
        <PopStar
          className="absolute -right-6 -bottom-6 h-14 w-14"
          color="#1B3FFF"
          points={8}
        />
      </div>
    );
  }

  if (panel.frameVariant === 'tilted') {
    return (
      <div className="relative mx-auto w-full max-w-xl">
        <div
          aria-hidden="true"
          className="absolute -right-5 -bottom-5 h-24 w-24 rounded-full"
          style={{ backgroundColor: panel.accentColor }}
        />
        <div className="relative -rotate-2 overflow-hidden rounded-xl border-2 border-[#FAF6EE] bg-[#11131C] p-2.5 shadow-[12px_12px_0_#B8F227]">
          <MediaFrame
            src={panel.image}
            alt={panel.imageAlt}
            objectPosition={panel.objectPosition}
            className="aspect-[4/3] w-full rounded-lg"
            imgClassName="category-img-parallax scale-[1.12]"
          />
          <div className="mt-2 px-1">
            <RulerScaleGraphic
              className="h-4 w-full text-[#B8F227]"
              strokeColor="#B8F227"
            />
          </div>
        </div>
      </div>
    );
  }

  if (panel.frameVariant === 'stamp') {
    return (
      <div className="relative mx-auto w-full max-w-xl">
        <div className="relative rounded-sm border-2 border-[#11131C] bg-[#FAF6EE] pt-0 pb-3 px-3 pop-frame-shadow-coral">
          <NotebookSpiralEdge
            ringColor="#11131C"
            holeColor="#FF5A36"
            className="-mt-3.5 mb-1"
          />
          <MediaFrame
            src={panel.image}
            alt={panel.imageAlt}
            objectPosition={panel.objectPosition}
            className="aspect-[4/3] w-full border border-[#11131C]"
            imgClassName="category-img-parallax scale-[1.06]"
          />
        </div>
        <PopStar
          className="absolute -left-6 top-10 h-12 w-12"
          color="#FFD600"
          points={4}
        />
      </div>
    );
  }

  if (panel.frameVariant === 'arch') {
    return (
      <div className="relative mx-auto w-full max-w-lg">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[160px] rounded-b-xl border-2 border-[#11131C] bg-[#00D4FF]"
        />
        <div className="relative overflow-hidden rounded-t-[160px] rounded-b-xl border-2 border-[#11131C] bg-[#11131C]">
          <MediaFrame
            src={panel.image}
            alt={panel.imageAlt}
            objectPosition={panel.objectPosition}
            className="aspect-[4/3] w-full"
            imgClassName="category-img-parallax scale-[1.14]"
          />
        </div>
      </div>
    );
  }

  if (panel.frameVariant === 'cutout') {
    return (
      <div className="relative mx-auto w-full max-w-xl">
        <div
          aria-hidden="true"
          className="absolute -left-3 -bottom-4 h-3/4 w-3/4 rotate-2 rounded-2xl bg-[#FFD600]"
        />
        <div className="relative rotate-1 overflow-hidden rounded-2xl border-2 border-[#11131C] bg-[#FAF6EE] p-2 shadow-[12px_12px_0_#11131C]">
          <MediaFrame
            src={panel.image}
            alt={panel.imageAlt}
            objectPosition={panel.objectPosition}
            className="aspect-[4/3] w-full rounded-xl"
            imgClassName="category-img-parallax scale-[1.12]"
          />
        </div>
        <PopStar
          className="absolute -right-5 -top-5 h-16 w-16"
          color="#B8F227"
          points={8}
        />
      </div>
    );
  }

  // wide variant
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="relative overflow-hidden rounded-sm border-2 border-[#11131C] bg-[#FAF6EE] p-3 shadow-[10px_10px_0_#1B3FFF]">
        <MediaFrame
          src={panel.image}
          alt={panel.imageAlt}
          objectPosition={panel.objectPosition}
          className="aspect-[4/3] w-full"
          imgClassName="category-img-parallax scale-[1.15]"
        />
        <div
          className={`mt-3 flex items-center justify-between text-xs font-bold tracking-wide ${
            isLightText ? 'text-[#FAF6EE]' : 'text-[#11131C]'
          }`}
        >
          <span className="text-[#11131C]">Jardim Marica · Variedade</span>
          <span className="h-2.5 w-16 bg-[#FF2E8B]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function UniverseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop horizontal pinned narrative
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        const wrapper = pinWrapperRef.current;
        if (!track || !wrapper) return;

        const panels = gsap.utils.toArray<HTMLElement>('.universe-panel');
        const totalPanels = panels.length;

        const horizontalTween = gsap.to(track, {
          x: () => -(track.scrollWidth - wrapper.clientWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            end: () => `+=${Math.max(1, track.scrollWidth - wrapper.clientWidth)}`,
            onUpdate: (self) => {
              const idx = Math.min(
                totalPanels - 1,
                Math.round(self.progress * (totalPanels - 1))
              );
              setActiveIndex(idx);
            },
          },
        });

        // Counter-parallax inside each category photograph during horizontal scroll
        panels.forEach((panel) => {
          const img = panel.querySelector('.category-img-parallax');
          const copy = panel.querySelector('.category-copy-block');

          if (img) {
            gsap.fromTo(
              img,
              { xPercent: -4 },
              {
                xPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              }
            );
          }

          if (copy) {
            gsap.fromTo(
              copy,
              { y: 24, opacity: 0.65 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: 'left 75%',
                  end: 'left 35%',
                  scrub: true,
                },
              }
            );
          }
        });
      });

      // Mobile & Tablet natural vertical editorial reveals
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const panels = gsap.utils.toArray<HTMLElement>('.universe-panel');
        panels.forEach((panel) => {
          const media = panel.querySelector('.category-media-wrap');
          const copy = panel.querySelector('.category-copy-block');

          if (media) {
            gsap.fromTo(
              media,
              { clipPath: 'inset(12% 0% 12% 0%)', scale: 0.96, opacity: 0.4 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1,
                opacity: 1,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: panel,
                  start: 'top 82%',
                  once: true,
                },
              }
            );
          }

          if (copy) {
            gsap.fromTo(
              copy,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: panel,
                  start: 'top 78%',
                  once: true,
                },
              }
            );
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="universo"
      ref={sectionRef}
      aria-label="Um universo de possibilidades"
      className="relative bg-[#FFD600] text-[#11131C]"
    >
      {/* Narrative intro header */}
      <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-14 lg:pb-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#11131C]/75">
              Um universo de possibilidades
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[1.03] tracking-tight text-[#11131C]">
              Seis mundos para criar, estudar e presentear.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base font-medium text-[#11131C]/85">
            Role para percorrer cada universo do Bazar e Papelaria Maricá em cena.
          </p>
        </div>
      </div>

      {/* Pinned horizontal track on Desktop / Natural stack on Mobile */}
      <div ref={pinWrapperRef} className="relative overflow-hidden">
        {/* Desktop top progress strip */}
        <div className="hidden lg:flex items-center justify-between gap-4 border-y-2 border-[#11131C] bg-[#FAF6EE] px-12 py-3 text-xs font-bold text-[#11131C]">
          <div className="flex items-center gap-6 overflow-x-auto">
            {CATEGORY_PANELS.map((panel, idx) => (
              <span
                key={panel.id}
                className={`inline-flex items-center gap-2 whitespace-nowrap transition-opacity duration-200 ${
                  idx === activeIndex ? 'opacity-100 text-[#1B3FFF]' : 'opacity-45'
                }`}
              >
                <span className="font-mono-tabular">{panel.index}</span>
                <span>{panel.title}</span>
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[#11131C] whitespace-nowrap shrink-0">
            <span>0{activeIndex + 1} / 0{CATEGORY_PANELS.length}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:flex-nowrap will-change-transform"
        >
          {CATEGORY_PANELS.map((panel, index) => {
            const isLightText =
              panel.textColor.toUpperCase() === '#FAF6EE';
            const patternClass = getPatternClass(panel.pattern, isLightText);

            return (
              <article
                key={panel.id}
                className={`universe-panel relative w-full lg:min-h-[calc(100vh-52px)] shrink-0 border-t-2 border-[#11131C] lg:border-t-0 lg:border-r-2 ${patternClass}`}
                style={{
                  backgroundColor: panel.bgColor,
                  color: panel.textColor,
                }}
              >
                <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-12 lg:py-12">
                  {/* Alternate layout rhythm between odd & even panels */}
                  <div
                    className={`category-copy-block lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs font-bold tracking-wider uppercase opacity-80">
                      <span className="font-mono-tabular">{panel.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{panel.subtitle}</span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight">
                      {panel.title}
                    </h3>

                    <p className="mt-5 max-w-md text-base sm:text-lg leading-relaxed opacity-90">
                      {panel.description}
                    </p>

                    <div className="mt-7 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-14 rounded-xs border border-[#11131C]"
                        style={{ backgroundColor: panel.accentColor }}
                      />
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                        Bazar e Papelaria Maricá
                      </span>
                    </div>
                  </div>

                  <div
                    className={`category-media-wrap lg:col-span-7 ${
                      index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <CategoryArtwork panel={panel} isLightText={isLightText} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
