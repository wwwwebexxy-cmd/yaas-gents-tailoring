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
  id: string;
  name: string;
  arabicName: string;
  image: string;
  images: string[];
  category: CategorySlug;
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
  { id: "abbadi", name: "Abbadi", arabicName: "عبادي", image: "/yaas/Abbadi.PNG", images: ["/yaas/Abbadi.PNG"], category: "kandura", alt: "White Abbadi kandura on a warm beige background" },
  { id: "arabi-kandura", name: "Arabi Kandura", arabicName: "كندورة عربية", image: "/yaas/Arabi Kandura.PNG", images: ["/yaas/Arabi Kandura.PNG"], category: "kandura", alt: "White Arabi kandura with a tassel on a warm beige background" },
  { id: "qatari", name: "Qatari", arabicName: "قطري", image: "/yaas/Qatari.PNG", images: ["/yaas/Qatari.PNG"], category: "kandura", alt: "Qatari kandura on a warm beige background" },
  { id: "kuwaiti", name: "Kuwaiti", arabicName: "كويتي", image: "/yaas/Quwaiti.PNG", images: ["/yaas/Quwaiti.PNG"], category: "kandura", alt: "Kuwaiti kandura on a warm beige background" },
  { id: "saudi", name: "Saudi", arabicName: "سعودي", image: "/yaas/Saudi.PNG", images: ["/yaas/Saudi.PNG"], category: "kandura", alt: "Blue Saudi kandura on a warm beige background" },
];

const perfumeProducts: Product[] = [
  { id: "aami", name: "Aami", arabicName: "عامي", image: "/yaas/Perfums/Aami front.PNG", images: ["/yaas/Perfums/Aami front.PNG", "/yaas/Perfums/Aami.PNG"], category: "perfumes", alt: "YAAS Aami perfume bottle and gift bag" },
  { id: "majd-al-arab", name: "Majd Al Arab", arabicName: "مجد العرب", image: "/yaas/Perfums/Majd Al Arab.PNG", images: ["/yaas/Perfums/Majd Al Arab.PNG", "/yaas/majd al arab1.PNG"], category: "perfumes", alt: "YAAS Majd Al Arab perfume bottle" },
  { id: "majd-al-oud", name: "Majd Al Oud", arabicName: "مجد العود", image: "/yaas/Perfums/Majd Al Oud.PNG", images: ["/yaas/Perfums/Majd Al Oud.PNG"], category: "perfumes", alt: "YAAS Majd Al Oud perfume bottle" },
  { id: "oud-awash", name: "Oud Awash", arabicName: "عود عواش", image: "/yaas/Perfums/Oud Awash.PNG", images: ["/yaas/Perfums/Oud Awash.PNG", "/yaas/Oud awash1.PNG"], category: "perfumes", alt: "YAAS Oud Awash perfume bottle" },
  { id: "oud-hamar", name: "Oud Hamar", arabicName: "عود حمر", image: "/yaas/Perfums/Oud Hamar.PNG", images: ["/yaas/Perfums/Oud Hamar.PNG", "/yaas/Oud hamar1.PNG"], category: "perfumes", alt: "YAAS Oud Hamar perfume bottle" },
];

const sandalProducts: Product[] = [
  { id: "sandal", name: "Men's Leather Sandal", arabicName: "صندل رجالي جلدي", image: "/yaas/sandal.PNG", images: ["/yaas/sandal.PNG", "/yaas/sandals.PNG", "/yaas/sandal2.PNG"], category: "sandals", alt: "Grey leather men's sandal with a gold buckle" },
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
    products: perfumeProducts,
  },
  sandals: {
    slug: "sandals",
    name: "Sandals",
    arabic: "الصنادل",
    caption: "Crafted leather comfort for everyday wear.",
    heroImage: "/yaas/hero-sandals.webp",
    heroAlt: "Handcrafted brown leather men's sandals",
    products: sandalProducts,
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
