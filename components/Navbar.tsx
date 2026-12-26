"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { brand } from "../data/brand";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Link href="/#home" onClick={closeMenu} aria-label={`${brand.name} home`}>
            <Image src={brand.logo} alt={`${brand.name} logo`} width={200} height={200} priority className={styles.logoImage} sizes="(max-width: 768px) 60px, 65px" />
          </Link>
        </div>

        <button
          className={styles.mobileToggle}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          {isOpen ? "×" : "☰"}
        </button>

        <div id="primary-navigation" className={`${styles.navLinks} ${isOpen ? styles.navLinksOpen : ""}`}>
          <Link href="/#home" className={styles.navLink} onClick={closeMenu}>Home</Link>
          <Link href="/#about" className={styles.navLink} onClick={closeMenu}>About</Link>
          <Link href="/#products" className={styles.navLink} onClick={closeMenu}>Products</Link>
          <Link href="/#contact" className={styles.navLink} onClick={closeMenu}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}
