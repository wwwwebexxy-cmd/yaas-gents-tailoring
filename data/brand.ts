export const brand = {
  name: "YAAS GENTS TAILORING",
  established: "2020",
  city: "Dubai, UAE",
  address: "Shop No. 05, Al Mansoori Building, Nad Al Hamar, Dubai",
  phone: "+971 4 232 8212",
  phoneHref: "+97142328212",
  whatsapp: "+971 54 379 0070",
  whatsappNumber: "971543790070",
  email: "yaasgentstailoring@gmail.com",
  instagram: "https://www.instagram.com/yaas_gents_",
  facebook: "https://www.facebook.com/yaasgents",
  map: "https://share.google/w0zobLq6ZmAd6Xdre",
  websiteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  logo: "/yaas.PNG",
  about: "Established in 2020 in Dubai, UAE, YAAS GENTS TAILORING is dedicated to the art of traditional men's tailoring. We specialize in a diverse collection of kanduras, including Emirati, Abbadi, Kuwaiti, Saudi, and Qatari styles, with a focus on precise fitting, refined finishing, and lasting comfort.\nTo complement your traditional attire, we also offer a selection of perfumes and sandals. At YAAS GENTS TAILORING, we celebrate Gulf heritage through timeless styles and attention to every detail.",
} as const;

export type CategorySlug = "kandura" | "perfumes" | "sandals";

export type Product = {
  name: string;
  arabic: string;
  image: string;
  alt: string;
};

export type ProductCategory = {
  slug: CategorySlug;
  name: string;
  arabic: string;
  caption: string;
  heroImage: string;
  heroAlt: string;
  products: Product[];
};

const kanduraProducts: Product[] = [
  { name: "Emirati", arabic: "إماراتي", image: "/yaas/kandura-emirati.webp", alt: "Emirati kandura in a warm Dubai tailoring atelier" },
  { name: "Abbadi", arabic: "عبادي", image: "/yaas/kandura-abbadi.webp", alt: "Abbadi kandura with refined tailoring" },
  { name: "Kuwaiti", arabic: "كويتي", image: "/yaas/kandura-kuwaiti.webp", alt: "Kuwaiti kandura in a premium tailor studio" },
  { name: "Saudi", arabic: "سعودي", image: "/yaas/kandura-saudi.webp", alt: "Saudi thobe with precise finishing" },
  { name: "Qatari", arabic: "قطري", image: "/yaas/kandura-qatari.webp", alt: "Qatari kandura in a neutral atelier" },
  { name: "Custom Kandura", arabic: "كندورة حسب الطلب", image: "/yaas/kandura-custom.webp", alt: "Custom kandura displayed in a tailoring workroom" },
];

export const categories: Record<CategorySlug, ProductCategory> = {
  kandura: {
    slug: "kandura",
    name: "Kandura",
    arabic: "كندورة",
    caption: "Refined Emirati tailoring, made to measure.",
    heroImage: "/yaas/hero-kandura-face.webp",
    heroAlt: "Emirati man with his face clearly visible, wearing a white kandura in a Dubai tailoring atelier",
    products: kanduraProducts,
  },
  perfumes: {
    slug: "perfumes",
    name: "Perfumes",
    arabic: "العطور",
    caption: "Distinctive scents, chosen for every occasion.",
    heroImage: "/yaas/hero-perfumes.webp",
    heroAlt: "Unbranded amber perfume bottles in a warm boutique",
    products: Array.from({ length: 6 }, (_, index) => ({
      name: `Perfume ${index + 1}`,
      arabic: `عطر ${["١", "٢", "٣", "٤", "٥", "٦"][index]}`,
      image: `/yaas/perfume-${index + 1}.webp`,
      alt: `Unbranded perfume bottle ${index + 1} in warm natural light`,
    })),
  },
  sandals: {
    slug: "sandals",
    name: "Sandals",
    arabic: "الصنادل",
    caption: "Crafted leather comfort for everyday wear.",
    heroImage: "/yaas/hero-sandals.webp",
    heroAlt: "Handcrafted brown leather men's sandals",
    products: Array.from({ length: 6 }, (_, index) => ({
      name: `Sandals ${index + 1}`,
      arabic: `صندل ${["١", "٢", "٣", "٤", "٥", "٦"][index]}`,
      image: `/yaas/sandals-${index + 1}.webp`,
      alt: `Traditional men's leather sandals ${index + 1}`,
    })),
  },
};

export const homeSlides = [
  { image: "/yaas/hero-kandura-face.webp", alt: "Emirati man in a white kandura with his face clearly visible in a warm tailoring studio", label: "Kandura" },
  { image: categories.perfumes.heroImage, alt: categories.perfumes.heroAlt, label: "Perfumes" },
  { image: categories.sandals.heroImage, alt: categories.sandals.heroAlt, label: "Sandals" },
];

export const serviceAreas = [
  { name: "Al Ain", image: "/yaas/location-al-ain.webp", alt: "Al Ain oasis and Jebel Hafeet in the warm evening light" },
  { name: "Abu Dhabi", image: "/yaas/location-abu-dhabi.webp", alt: "Sheikh Zayed Grand Mosque in Abu Dhabi at sunset" },
  { name: "Dubai", image: "/yaas/location-dubai.webp", alt: "Burj Khalifa and Dubai skyline beside the canal at sunset" },
  { name: "Sharjah", image: "/yaas/location-sharjah.webp", alt: "Sharjah waterfront and Al Noor Mosque at sunset" },
  { name: "Ajman & Umm Al Quwain", image: "/yaas/location-ajman-umm-al-quwain.webp", alt: "Quiet northern Emirates coast along the Arabian Gulf" },
  { name: "Ras Al Khaimah", image: "/yaas/location-ras-al-khaimah.webp", alt: "Hajar Mountains above the Ras Al Khaimah landscape" },
];

export function whatsappEnquiry(productName: string): string {
  const message = `Hi YAAS, I am interested in ${productName}`;
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
