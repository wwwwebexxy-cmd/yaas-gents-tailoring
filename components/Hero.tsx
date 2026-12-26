"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { homeSlides } from "../data/brand";
import styles from "./Hero.module.css";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % homeSlides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className={styles.heroSection} aria-label="YAAS Gents Tailoring">
      <div className={styles.slides} aria-live="off">
        {homeSlides.map((slide, index) => (
          <div key={slide.label} className={`${styles.slide} ${index === activeIndex ? styles.activeSlide : ""}`}>
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={`${styles.slideImage} ${slide.label === "Sandals" ? styles.sandalsSlideImage : ""}`}
            />
          </div>
        ))}
        <div className={styles.shade} />
      </div>

      <div className={`container ${styles.heroContent}`}>
        <p className={styles.eyebrow}>Traditional tailoring · Dubai, UAE</p>
        <h1 className={styles.title}>YAAS GENTS TAILORING</h1>
        <p className={styles.subtitle}>Kanduras, perfumes and sandals, finished with care.</p>
        <a href="#products" className={styles.primaryBtn}>Explore Products</a>
        <div className={styles.slideControls} aria-label="Choose hero image">
          {homeSlides.map((slide, index) => (
            <button
              key={slide.label}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.label} slide`}
              aria-pressed={index === activeIndex}
              className={`${styles.slideDot} ${index === activeIndex ? styles.activeDot : ""}`}
            />
          ))}
        </div>
      </div>
      <div className={styles.wavyDivider} aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,50 C320,150 420,-50 740,50 C1060,150 1160,-50 1440,50 L1440,100 L0,100 Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}
