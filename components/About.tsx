import { brand } from "../data/brand";
import ScrollReveal from "./ScrollReveal";
import styles from "./About.module.css";

export default function About() {
  const paragraphs = brand.about.split("\n");

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.videoColumn}>
          <ScrollReveal direction="right" className={styles.videoPlaceholder}>
            <video
              className={styles.videoElement}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="YAAS Gents Tailoring"
            >
              <source src="/yaas/about-video.mp4" type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </ScrollReveal>
        </div>
        <div className={styles.textContent}>
          <ScrollReveal direction="up" delay={0.1}>
            <p className={styles.eyebrow}>Our story</p>
            <h2 className="section-title text-gradient" style={{ textAlign: "left", margin: 0 }}>About Us</h2>
          </ScrollReveal>
          {paragraphs.map((paragraph, index) => (
            <ScrollReveal key={paragraph} direction="up" delay={0.2 + index * 0.1}>
              <p className={styles.paragraph}>{paragraph}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
