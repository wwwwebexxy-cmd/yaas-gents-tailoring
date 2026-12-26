"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!textRef.current || !containerRef.current) return;
    gsap.to(textRef.current, {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative flex w-full items-center overflow-hidden border-y py-12 md:py-24 2xl:py-32" style={{ borderColor: "var(--card-border)" }}>
      <div ref={textRef} className="flex w-max whitespace-nowrap text-[15vw] font-black uppercase leading-none tracking-tighter text-transparent" style={{ WebkitTextStroke: "2px var(--primary)" }}>
        <span className="pr-8 md:pr-16 lg:pr-24 2xl:pr-32">YAAS GENTS TAILORING · PRECISE FIT · REFINED FINISH · LASTING COMFORT · </span>
        <span className="pr-8 md:pr-16 lg:pr-24 2xl:pr-32">YAAS GENTS TAILORING · PRECISE FIT · REFINED FINISH · LASTING COMFORT · </span>
      </div>
    </div>
  );
}
