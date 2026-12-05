import type { Metadata } from "next";
import { Suspense } from "react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import GalleryCategoryClient from "@/components/GalleryCategoryClient";

export function generateStaticParams() {
  return CREATIVE_CATEGORIES.map((cat) => ({
    slug: cat.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CREATIVE_CATEGORIES.find((c) => c.id === slug);

  if (!cat) {
    return {
      title: "Creative Gallery | Prashant Sisodhiya",
    };
  }

  return {
    title: `${cat.title} (${cat.items.length} Works) | Prashant Sisodhiya`,
    description: cat.description,
    openGraph: {
      title: `${cat.title} | Prashant Sisodhiya`,
      description: cat.description,
      images: [{ url: cat.coverImage }],
    },
  };
}

export default async function GallerySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<div className="min-h-screen pt-28 px-8 text-center font-mono text-xs text-gray-400">Loading gallery exhibition...</div>}>
      <GalleryCategoryClient slug={slug} />
    </Suspense>
  );
}
