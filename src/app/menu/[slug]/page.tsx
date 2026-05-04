import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MENU } from "@/lib/menu";
import { RatingStars } from "@/components/RatingStars";
import { AddToCartButton } from "@/components/AddToCartButton";

export function generateStaticParams() {
  return MENU.map((i) => ({ slug: i.slug }));
}

export default async function DishPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = MENU.find((i) => i.slug === slug);
  if (!item) notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="text-sm text-stone-600 hover:text-brand-600 mb-6 inline-block"
      >
        ← Back to menu
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.18em] text-brand-600 font-semibold">
            {item.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mt-2 mb-3">
            {item.name}
          </h1>
          <RatingStars rating={item.ratingAverage} count={item.ratingCount} size={18} />
          <p className="text-3xl font-bold text-stone-900 mt-5">
            ${item.price.toFixed(2)}
          </p>
          <p className="text-stone-700 leading-relaxed mt-5">{item.description}</p>
          {item.ingredients && item.ingredients.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500 mb-2">
                Ingredients
              </h3>
              <ul className="flex flex-wrap gap-2">
                {item.ingredients.map((ing) => (
                  <li
                    key={ing}
                    className="px-3 py-1 bg-stone-100 text-stone-700 text-sm rounded-full"
                  >
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-8">
            <AddToCartButton slug={item.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
