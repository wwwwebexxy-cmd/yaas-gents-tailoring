import Image from "next/image";
import Link from "next/link";
import { brand, whatsappEnquiry, type ProductCategory } from "../data/brand";
import styles from "./CategoryPage.module.css";

export default function CategoryPage({ category }: { category: ProductCategory }) {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src={category.heroImage}
          alt={category.heroAlt}
          fill
          priority
          sizes="100vw"
          className={`${styles.heroImage} ${
            category.slug === "kandura"
              ? styles.kanduraHeroImage
              : category.slug === "perfumes"
                ? styles.perfumesHeroImage
                : styles.sandalsHeroImage
          }`}
        />
        <div className={styles.heroShade} />
        <div className={`container ${styles.heroContent}`}>
          <Link href="/#products" className={styles.backLink}>&larr; All products</Link>
          <h1>{category.name}</h1>
          <p className={styles.heroCaption}>{category.caption}</p>
          <p className={styles.arabic} lang="ar" dir="rtl">{category.arabic}</p>
          <a href={whatsappEnquiry(category.name)} target="_blank" rel="noopener noreferrer" className={styles.enquiryButton}>
            WhatsApp Enquiry
          </a>
        </div>
      </section>

      <section className={styles.collection}>
        <div className={styles.collectionContainer}>
          <div className={styles.collectionIntro}>
            <p className={styles.eyebrow}>{brand.name} <span aria-hidden="true">/</span> The collection</p>
            <h2 className="section-title">Explore {category.name}</h2>
            <p className={styles.collectionNote}>Browse the collection and enquire directly on WhatsApp.</p>
          </div>
          <div className={styles.grid}>
            {category.products.map((product, index) => (
              <a
                key={product.name}
                href={whatsappEnquiry(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.productCard}
                aria-label={`WhatsApp enquiry about ${product.name}`}
              >
                <Image src={product.image} alt={product.alt} fill sizes="(max-width: 580px) 100vw, (max-width: 900px) 50vw, 33vw" className={styles.productImage} />
                <span className={styles.productNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.cardContent}>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productArabic} lang="ar" dir="rtl">{product.arabic}</p>
                  <span className={styles.productCta}>
                    WhatsApp Enquiry <span aria-hidden="true">&#8594;</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
