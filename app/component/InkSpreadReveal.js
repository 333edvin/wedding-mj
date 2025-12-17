"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import firstImg from "../../public/images/firstImg.jpeg";

export default function TexturedInkReveal() {
  const drops = [
    { x: "20%", y: "20%", size: 300, d: 0 },
    { x: "50%", y: "40%", size: 450, d: 0.3 },
    { x: "80%", y: "15%", size: 350, d: 0.6 },
    { x: "15%", y: "70%", size: 400, d: 0.9 },
    { x: "55%", y: "85%", size: 500, d: 1.2 },
    { x: "85%", y: "75%", size: 450, d: 1.5 },
  ];

  return (
    <div className="relative w-screen h-screen flex items-center justify-center bg-white">
      {/* Main container */}
      <div
        className="
          relative
          w-full h-full
          lg:max-w-[1100px]
          lg:h-screen
          overflow-hidden
          rounded-none
          lg:rounded-2xl
          shadow-none
          lg:shadow-2xl
        "
      >
        <Image
          src={firstImg}
          alt="Revealed"
          fill
          priority
          className="object-cover"
        />

        <svg className="absolute inset-0 w-full h-full">
          <defs>
            {/* Bristle / paper texture */}
            <filter id="bristle-texture">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.8"
                numOctaves="5"
                result="noise"
              />
              <feColorMatrix type="saturate" values="0" />
              <feComposite operator="in" in="noise" in2="SourceGraphic" />
            </filter>

            {/* Liquid spread distortion */}
            <filter id="liquid-spread">
              <feTurbulence
                type="turbulence"
                baseFrequency="0.03"
                numOctaves="3"
                result="warp"
              />
              <feDisplacementMap in="SourceGraphic" in2="warp" scale="80" />
            </filter>

            <mask id="textured-mask">
              <g filter="url(#liquid-spread)">
                {drops.map((drop, i) => (
                  <motion.circle
                    key={i}
                    cx={drop.x}
                    cy={drop.y}
                    fill="white"
                    initial={{ r: 0 }}
                    animate={{ r: drop.size }}
                    transition={{
                      duration: 8,
                      delay: drop.d,
                      ease: "easeOut",
                    }}
                    filter="url(#bristle-texture)"
                    style={{ opacity: 0.9 }}
                  />
                ))}
              </g>
            </mask>
          </defs>

          {/* Cover layer */}
          <rect
            width="100%"
            height="100%"
            fill="white"
            mask="url(#textured-mask)"
            className="mix-blend-destination-out"
          />
        </svg>
      </div>
    </div>
  );
}
