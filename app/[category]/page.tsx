import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryPage from "../../components/CategoryPage";
import { brand, categories, type CategorySlug } from "../../data/brand";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categories[slug as CategorySlug];
  if (!category) return { title: { absolute: brand.name } };

  return {
    title: category.name,
    description: `${category.name} at ${brand.name}, Dubai. Contact us on WhatsApp for an enquiry.`,
    ...(brand.websiteUrl
      ? { alternates: { canonical: new URL(`/${category.slug}`, brand.websiteUrl).toString() } }
      : {}),
  };
}

export default async function Page({ params }: PageProps) {
  const { category: slug } = await params;
  const category = categories[slug as CategorySlug];
  if (!category) notFound();
  return <CategoryPage category={category} />;
}
