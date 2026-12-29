"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { whatsappEnquiry, type Product } from "../data/brand";
import styles from "./CategoryPage.module.css";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [shouldPreloadGallery, setShouldPreloadGallery] = useState(false);
  const images = product.images.length > 0 ? product.images : [product.image];

  useEffect(() => {
    if (images.length < 2) return;

    const card = cardRef.current;
    if (!card) return;

    let cancelScheduledPreload: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;

    const schedulePreload = () => {
      if (typeof window.requestIdleCallback === "function") {
        const idleHandle = window.requestIdleCallback(
          () => setShouldPreloadGallery(true),
          { timeout: 800 },
        );
        cancelScheduledPreload = () => window.cancelIdleCallback(idleHandle);
        return;
      }

      const timerHandle = window.setTimeout(() => setShouldPreloadGallery(true), 150);
      cancelScheduledPreload = () => window.clearTimeout(timerHandle);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            observer?.disconnect();
            schedulePreload();
          }
        },
        { rootMargin: "250px 0px" },
      );
      observer.observe(card);
    } else {
      const bounds = card.getBoundingClientRect();
      if (bounds.top <= globalThis.innerHeight + 250 && bounds.bottom >= -250) {
        schedulePreload();
      }
    }

    return () => {
      observer?.disconnect();
      cancelScheduledPreload?.();
    };
  }, [images.length]);

  return (
    <article ref={cardRef} className={styles.productCard}>
      <Image
        src={images[activeImageIndex]}
        alt={product.alt}
        fill
        sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
        className={styles.productImage}
      />
      {shouldPreloadGallery && (
        <span className={styles.galleryPreload} aria-hidden="true">
          {images.map((image, imageIndex) => imageIndex === activeImageIndex ? null : (
            <Image
              key={image}
              src={image}
              alt=""
              fill
              sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
              loading="eager"
              fetchPriority="low"
            />
          ))}
        </span>
      )}
      <span className={styles.productNumber}>{String(index + 1).padStart(2, "0")}</span>
      <a
        href={whatsappEnquiry(product.name)}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.productLink}
        aria-label={`WhatsApp enquiry about ${product.name}`}
      >
        <div className={styles.cardContent}>
          <h3 className={styles.productName}>{product.name}</h3>
          <p className={styles.productArabic} lang="ar" dir="rtl">{product.arabicName}</p>
          <span className={styles.productCta}>
            WhatsApp Enquiry <span aria-hidden="true">&#8594;</span>
          </span>
        </div>
      </a>
      {images.length > 1 && (
        <div className={styles.imageControls} role="group" aria-label={`${product.name} product images`}>
          {images.map((image, imageIndex) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImageIndex(imageIndex)}
              aria-label={`Show ${product.name} image ${imageIndex + 1} of ${images.length}`}
              aria-pressed={activeImageIndex === imageIndex}
              className={`${styles.imageControl} ${activeImageIndex === imageIndex ? styles.activeImageControl : ""}`}
            />
          ))}
        </div>
      )}
    </article>
  );
}
