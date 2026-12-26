"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { brand } from "../data/brand";
import styles from "./Contact.module.css";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.infoColumn}>
          <ScrollReveal direction="right" delay={0.1}>
            <h2 className="section-title text-gradient" style={{ textAlign: "left", margin: "0 0 1.5rem" }}>Visit or Contact Us</h2>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.2}>
            <a className={styles.infoBlock} href={`tel:${brand.phoneHref}`}>
              <span className={styles.icon}><FaPhoneAlt /></span>
              <span className={styles.infoText}>{brand.phone}</span>
            </a>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.3}>
            <a className={styles.infoBlock} href={`mailto:${brand.email}`}>
              <span className={styles.icon}><FaEnvelope /></span>
              <span className={styles.infoText}>{brand.email}</span>
            </a>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={0.4}>
            <div className={styles.infoBlock}>
              <span className={styles.icon}><FaMapMarkerAlt /></span>
              <span className={styles.infoText}>{brand.address}</span>
            </div>
          </ScrollReveal>
          <a className={styles.whatsappLink} href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp aria-hidden="true" /> WhatsApp {brand.whatsapp}
          </a>
        </div>

        <div className={styles.mapColumn}>
          <div className={styles.mapArtwork} aria-hidden="true">
            <span className={styles.mapPin}><FaMapMarkerAlt /></span>
            <span className={styles.mapLines} />
          </div>
          <div className={styles.mapContent}>
            <span className={styles.mapEyebrow}>Dubai, United Arab Emirates</span>
            <h3>Find YAAS Gents Tailoring</h3>
            <p>{brand.address}</p>
            <a href={brand.map} target="_blank" rel="noopener noreferrer" className={styles.mapButton}>Open location</a>
          </div>
        </div>
      </div>
    </section>
  );
}
