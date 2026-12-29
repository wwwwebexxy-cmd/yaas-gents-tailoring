"use client";

import Image from "next/image";
import { useState } from "react";
import { whatsappEnquiry, type Product } from "../data/brand";
import styles from "./CategoryPage.module.css";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = product.images.length > 0 ? product.images : [product.image];

  return (
    <article className={styles.productCard}>
      <Image
        key={images[activeImageIndex]}
        src={images[activeImageIndex]}
        alt={product.alt}
        fill
        sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
        className={styles.productImage}
      />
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
