"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { brand } from "../data/brand";
import "./Preloader.css";

const Preloader = () => {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Check if the preloader has already been shown in this session
    const hasSeenPreloader = sessionStorage.getItem("hasSeenPreloader");
    
    if (hasSeenPreloader) {
      const hideTimer = window.setTimeout(() => setShowPreloader(false), 0);
      return () => window.clearTimeout(hideTimer);
    }

    // Prevent scrolling while preloader is active
    document.body.style.overflow = "hidden";
    
    // Keep the brand reveal brief so it does not delay access to the page.
    const startAnimationTimer = setTimeout(() => {
      setIsAnimating(true);
    }, 400);

    // Remove preloader from DOM after animation completes
    const removePreloaderTimer = setTimeout(() => {
      setShowPreloader(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("hasSeenPreloader", "true");
    }, 1900); // 400ms display + 1500ms curtain animation

    return () => {
      clearTimeout(startAnimationTimer);
      clearTimeout(removePreloaderTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!showPreloader) return null;

  return (
    <div className={`preloader-container ${isAnimating ? "is-animating" : ""}`}>
      {/* Curtain Panels */}
      <div className="curtain curtain-left"></div>
      <div className="curtain curtain-right"></div>
      
      {/* Logo Container */}
      <div className={`preloader-content ${isAnimating ? "fade-out" : ""}`}>
        <Image
          src={brand.logo}
          alt={`${brand.name} logo`}
          width={200}
          height={200}
          className="preloader-logo"
          sizes="(max-width: 768px) 240px, 340px"
          priority
        />
        <div className="loading-bar-container">
          <div className="loading-bar-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
