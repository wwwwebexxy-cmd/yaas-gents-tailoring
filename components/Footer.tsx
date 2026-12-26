import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { brand } from "../data/brand";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Image src={brand.logo} alt={`${brand.name} logo`} width={200} height={200} className={styles.logoImage} sizes="(max-width: 768px) 84px, 100px" />
          </div>
          <p className={styles.description}>Traditional men&apos;s tailoring in Dubai, UAE. Established in {brand.established}.</p>
          <p className={styles.address}>{brand.address}</p>
        </div>

        <div className={styles.linksGroup}>
          <h2 className={styles.columnTitle}>Explore</h2>
          <Link href="/#about" className={styles.link}>About</Link>
          <Link href="/#products" className={styles.link}>Products</Link>
          <Link href="/#contact" className={styles.link}>Contact</Link>
          <Link href="/kandura" className={styles.link}>Kandura</Link>
          <Link href="/perfumes" className={styles.link}>Perfumes</Link>
          <Link href="/sandals" className={styles.link}>Sandals</Link>
        </div>

        <div className={styles.linksGroup}>
          <h2 className={styles.columnTitle}>Get in touch</h2>
          <a href={`tel:${brand.phoneHref}`} className={styles.link}>{brand.phone}</a>
          <a href={`mailto:${brand.email}`} className={styles.link}>{brand.email}</a>
          <a href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className={styles.link}>WhatsApp</a>
          <div className={styles.socialLinks}>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram"><FaInstagram /></a>
            <a href={brand.facebook} target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook"><FaFacebookF /></a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} {brand.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
