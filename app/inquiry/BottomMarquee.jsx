"use client";

export default function BottomMarquee() {
  return (
    <section className="bottom-marquee-section fixed bottom-[calc(var(--contact-bar-h,64px)+env(safe-area-inset-bottom,0px))] left-0 z-[9999] flex h-8 w-full items-center overflow-hidden bg-safety min-[768px]:hidden">

      {/* Edge Fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#e6ac00] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#e6ac00] to-transparent" />

      {/* Marquee Track */}
      <div className="bottom-marquee flex w-max items-center">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={index}
                className="shrink-0 whitespace-nowrap px-5 font-serif text-[11px] font-semibold uppercase tracking-[2px] text-[#101a3b] "
              >
                Contact Us for Bulk Orders Only.
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        .bottom-marquee-section {
          border-top: 2px solid #a67c00;
          border-bottom: 2px solid #a67c00;
        }

        .bottom-marquee {
          animation: bottom-marquee-scroll 40s linear infinite;
          will-change: transform;
        }

        .bottom-marquee-section:active .bottom-marquee {
          animation-play-state: paused;
        }

        @keyframes bottom-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bottom-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}