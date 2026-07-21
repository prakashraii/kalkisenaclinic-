import Image from "next/image";
import { impactStats } from "@/data/geoCenters";

/** Figma Desktop - 3 design canvas (1440 × 311 banner). */
const BANNER_W = 1440;
const BANNER_H = 311;

/** Page-absolute coords → relative to banner frame (top ≈ 4010px on Desktop - 3). */
const BANNER_TOP = 4010;

const LEAF = {
  width: 384,
  height: 260,
  left: -170,
  top: 4051 - BANNER_TOP,
  rotate: -60.49,
  opacity: 0.3,
};

const PLUS = {
  width: 763.3390438294564,
  height: 763.3390438294564,
  left: 845,
  top: 3784 - BANNER_TOP,
  rotate: -10.02,
  opacity: 1,
};

function figmaPos(value: number, axis: "x" | "y") {
  const base = axis === "x" ? BANNER_W : BANNER_H;
  return `${(value / base) * 100}%`;
}

/** Figma Desktop - 3 impact stats band (Rectangle 823 + decorative plus). */
export default function ImpactStatsBar() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* ponytail: bg always fills content box — never lock height to image aspect */}
      <div className="absolute inset-0" aria-hidden>
        <Image
          src="/images/Rectangle 823.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden max-sm:hidden" aria-hidden>
        <div
          className="absolute opacity-20 sm:opacity-30"
          style={{
            left: figmaPos(LEAF.left, "x"),
            top: figmaPos(LEAF.top, "y"),
            width: figmaPos(LEAF.width, "x"),
          }}
        >
          <div
            style={{
              transform: `rotate(${LEAF.rotate}deg)`,
              transformOrigin: "center center",
            }}
          >
            <Image
              src="/images/geo-green-leaf-3abbfb.png"
              alt=""
              width={LEAF.width}
              height={LEAF.height}
              className="h-auto w-full"
            />
          </div>
        </div>

        <div
          className="absolute hidden sm:block"
          style={{
            left: figmaPos(PLUS.left, "x"),
            top: figmaPos(PLUS.top, "y"),
            width: figmaPos(PLUS.width, "x"),
            aspectRatio: "1",
            opacity: PLUS.opacity,
            transform: `rotate(${PLUS.rotate}deg)`,
            transformOrigin: "center center",
          }}
        >
          <Image
            src="/images/material-symbols_add.png"
            alt=""
            width={558}
            height={963}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* In-flow stats — drives banner height on every breakpoint */}
      <div className="relative z-10 px-[5%] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 xl:grid-cols-4 xl:gap-10">
          {impactStats.map((stat) => (
            <div key={stat.label} className="text-center text-white">
              <p className="font-heading text-[36px] leading-none sm:text-[50px] lg:text-[62px]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm leading-snug sm:mt-3 sm:text-2xl sm:leading-normal">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
