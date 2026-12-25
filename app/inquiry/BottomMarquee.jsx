"use client";

export default function BottomMarquee() {
  return (
<section className="bottom-marquee-section fixed bottom-[calc(var(--contact-bar-h,64px)+env(safe-area-inset-bottom,0px))] min-[768px]:bottom-0 left-0 z-[9999] flex h-8 w-full items-center overflow-hidden bg-gradient-to-r from-[#101a3b] via-[#1c3077] to-[#101a3b]">

      {/* Edge Fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#101a3b] to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#101a3b] to-transparent md:w-24" />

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
                className="shrink-0 whitespace-nowrap px-5 font-serif text-[11px] font-semibold uppercase tracking-[2px] text-white md:px-8 md:text-xs"
              >
                Contact Us for Bulk Orders Only.
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx>{`
        .bottom-marquee-section {
          border-top: 2px solid #c5a45d;
          border-bottom: 2px solid #c5a45d;
        }

        .bottom-marquee {
          animation: bottom-marquee-scroll 40s linear infinite;
          will-change: transform;
        }

        .bottom-marquee-section:hover .bottom-marquee {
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