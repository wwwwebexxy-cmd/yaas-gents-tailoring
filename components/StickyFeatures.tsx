import Image from "next/image";
import { serviceAreas } from "../data/brand";
import ScrollReveal from "./ScrollReveal";
import styles from "./StickyFeatures.module.css";

const reasons = [
  "Precise fitting",
  "Refined finishing",
  "Lasting comfort",
  "Emirati, Abbadi, Kuwaiti, Saudi and Qatari kandura styles",
  "Attention to every detail",
  "Perfumes and sandals to complete the look",
];

export default function StickyFeatures() {
  return (
    <section id="features" className={styles.sectionContainer}>
      <div className="container">
        <ScrollReveal direction="up" delay={0.1}>
          <p className={styles.eyebrow}>The YAAS difference</p>
          <h2 className="section-title text-gradient">Why Choose Us</h2>
        </ScrollReveal>

        <div className={styles.reasons}>
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason} direction="up" delay={index * 0.06}>
              <div className={styles.reasonCard}>
                <span className={styles.check} aria-hidden="true">✓</span>
                <span>{reason}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.25}>
          <div className={styles.areaHeading}>
            <h3>Visit us in Dubai</h3>
            <p>Shop No. 05, Al Mansoori Building, Nad Al Hamar, Dubai</p>
          </div>
          <div className={styles.sliderContainer} role="region" aria-label="Places in the UAE">
            <div className={styles.sliderTrack}>
              {[...serviceAreas, ...serviceAreas].map((area, index) => (
                <article key={`${area.name}-${index}`} className={styles.slideCard} aria-hidden={index >= serviceAreas.length}>
                  <Image src={area.image} alt={index >= serviceAreas.length ? "" : area.alt} width={1440} height={960} className={styles.slideImage} sizes="(max-width: 600px) 78vw, (max-width: 900px) 320px, 360px" />
                  <h4 className={styles.slideTitle}>{area.name}</h4>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
