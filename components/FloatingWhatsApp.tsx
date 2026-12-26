import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { brand } from "../data/brand";
import styles from "./FloatingWhatsApp.module.css";

export default function FloatingWhatsApp() {
  return (
    <div className={styles.floatingActions}>
      <a
        href={brand.map}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.floatingBtn} ${styles.locationBtn}`}
        aria-label="Open YAAS Gents Tailoring location"
      >
        <FaMapMarkerAlt className={styles.icon} />
      </a>
      <a
        href={`https://wa.me/${brand.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.floatingBtn} ${styles.whatsappBtn}`}
        aria-label={`Chat with YAAS on WhatsApp at ${brand.whatsapp}`}
      >
        <FaWhatsapp className={styles.icon} />
      </a>
    </div>
  );
}
