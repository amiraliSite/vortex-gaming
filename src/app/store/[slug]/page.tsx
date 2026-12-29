import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { bySlug, products } from "@/lib/products";
import { ProductView } from "@/components/ProductView";
import { ProductCard } from "@/components/ProductCard";
import { SectionTitle } from "@/components/ui";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return {
    title: `${p.titleFa} (${p.title})`,
    description: p.desc.slice(0, 150),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  const related = products
    .filter(
      (x) =>
        x.slug !== p.slug &&
        (x.genre === p.genre || x.type === p.type)
    )
    .slice(0, 4);

  return (
    <>
      <ProductView slug={p.slug} />
      {related.length > 0 && (
        <section className="section !pt-4">
          <div className="wrap px-5">
            <SectionTitle
              kicker="پیشنهاد ورتکس"
              title="شاید این‌ها را هم بپسندی"
            />
            <div className="mt-9 grid gap-6 grid-cols-2 lg:grid-cols-4">
              {related.map((r, i) => (
                <ProductCard key={r.slug} p={r} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
      <div className="pb-16 text-center text-xs text-dim">
        کد محصول: <span className="font-en tracking-wider">VTX-{p.slug.toUpperCase()}</span>
      </div>
    </>
  );
}
