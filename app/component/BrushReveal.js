"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import firstImg from '../../public/images/firstImg.jpeg';
export default function ZigZagBrushReveal() {
  // We define a path that zigzags: L->R, drops down, R->L, drops down...
  // This path is designed for a 600x400 viewBox
  const snakePath = `
    M 0,40 
    L 600,40 
    C 620,40 620,120 600,120 
    L 0,120 
    C -20,120 -20,200 0,200 
    L 600,200 
    C 620,200 620,280 600,280 
    L 0,280 
    C -20,280 -20,360 0,360 
    L 600,360
  `;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-100 p-10">
      <div className="relative w-[600px] h-[500px] bg-white rounded-lg shadow-2xl overflow-hidden">
        
        {/* 1. THE IMAGE (Revealed Layer) */}
        <Image
          src={firstImg}
          alt="Revealed"
          fill
          className="object-cover"
        />

        {/* 2. THE SVG MASKING LAYER */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 600 400"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Filter to create the rough "paint" bristles texture */}
            <filter id="brush-roughness">
              <feTurbulence type="fractalNoise" baseFrequency="0.10" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="80" />
            </filter>

            <mask id="zigzag-mask">
              <motion.path
                d={snakePath}
                fill="none"
                stroke="white"
                strokeWidth="200" // Width large enough to cover the "drop" between lines
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 3, // Slower duration so you can see the back-and-forth
                  ease: "linear",
                  repeat: Infinity,
                  repeatDelay: 1
                }}
                filter="url(#brush-roughness)"
              />
            </mask>
          </defs>

          {/* This rectangle covers the image and is "erased" by the zigzag mask */}
          <rect
            width="100%"
            height="100%"
            fill="white"
            mask="url(#zigzag-mask)"
            className="mix-blend-destination-out"
          />
        </svg>
      </div>
      
      <div className="mt-8 text-neutral-400 font-mono text-sm tracking-widest uppercase">
        Snake Pattern Brush Reveal
      </div>
    </div>
  );
}