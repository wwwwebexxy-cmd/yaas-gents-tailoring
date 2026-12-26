import Image from "next/image";
import Link from "next/link";
import { categories, type CategorySlug } from "../data/brand";
import ScrollReveal from "./ScrollReveal";
import styles from "./ServiceCarousel.module.css";

const productOrder: CategorySlug[] = ["kandura", "perfumes", "sandals"];

export default function ServiceCarousel() {
  return (
    <section className={styles.section} id="products">
      <div className="container">
        <ScrollReveal direction="up" delay={0.1}>
          <p className={styles.eyebrow}>Made with care in Dubai</p>
          <h2 className="section-title text-gradient">Our Products</h2>
          <p className="section-subtitle">Traditional attire and thoughtful finishing touches for your everyday wardrobe.</p>
        </ScrollReveal>

        <div className={styles.grid}>
          {productOrder.map((slug, index) => {
            const category = categories[slug];
            const cardImage = category.products[0]?.image ?? category.heroImage;
            return (
              <ScrollReveal key={slug} direction="up" delay={0.12 * (index + 1)}>
                <Link href={`/${category.slug}`} className={styles.card} aria-label={`${category.name} (${category.arabic}) products`}>
                  <Image src={cardImage} alt={category.heroAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className={styles.cardImage} />
                  <span className={styles.cardShade} />
                  <span className={styles.cardText}>
                    <span className={styles.cardTitle}>{category.name}</span>
                    <span className={styles.arabic} lang="ar" dir="rtl">{category.arabic}</span>
                    <span className={styles.cardAction}>Explore collection <span aria-hidden="true">→</span></span>
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
