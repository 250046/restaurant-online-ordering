import { MENU } from "@/lib/menu";
import { MenuItemCard } from "@/components/MenuItemCard";
import type { Category } from "@/lib/types";

const SECTIONS: { id: Category; label: string }[] = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Mains" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <section className="rounded-3xl overflow-hidden relative h-[280px] md:h-[380px] my-6 md:my-10 bg-stone-900">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/50 to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-8 md:px-14 max-w-2xl text-white">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-brand-200 mb-3 font-medium">
            Seasonal · Local · Wood-fired
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 leading-tight">
            A taste of the Mediterranean, delivered.
          </h1>
          <p className="text-stone-200 text-base sm:text-lg max-w-lg">
            Order from our chef&apos;s seasonal menu for delivery or pickup in 30 minutes.
          </p>
        </div>
      </section>

      {SECTIONS.map((section) => {
        const items = MENU.filter((i) => i.category === section.id);
        if (items.length === 0) return null;
        return (
          <section key={section.id} className="mb-14">
            <h2 className="text-2xl font-bold text-stone-900 mb-6">{section.label}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <MenuItemCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
