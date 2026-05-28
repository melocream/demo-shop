import { notFound } from 'next/navigation';
import { PRODUCTS, getProduct, formatKRW } from '@/lib/products';
import AddToCartButton from '@/components/AddToCartButton';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Not Found' };
  return {
    title: `${product.name} | Depolé`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="aspect-square rounded-2xl overflow-hidden bg-cream-dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-3">
            {product.roast} Roast · 200g
          </div>
          <h1 className="font-serif text-4xl font-bold text-bean mb-3">{product.name}</h1>
          <div className="text-sm text-bean-mid mb-6">{product.origin}</div>

          <div className="flex flex-wrap gap-2 mb-6">
            {product.notes.map((note) => (
              <span
                key={note}
                className="px-3 py-1 bg-cream-dark border border-bean/10 rounded-full text-xs text-bean-mid"
              >
                {note}
              </span>
            ))}
          </div>

          <p className="text-bean-mid leading-relaxed mb-8">{product.description}</p>

          <div className="text-3xl font-bold text-bean mb-6">{formatKRW(product.price)}</div>

          <div className="flex items-center gap-4 mb-8">
            <AddToCartButton
              slug={product.slug}
              name={product.name}
              price={product.price}
              image={product.image}
              stock={product.stock}
            />
            <div className="text-sm text-bean-mid/70">
              재고 <span className="font-semibold text-bean">{product.stock}</span>
            </div>
          </div>

          <div className="border-t border-bean/10 pt-8">
            <h3 className="font-serif text-xl font-bold text-bean mb-4">자주 묻는 질문</h3>
            <div className="space-y-4">
              {product.faq.map((item, idx) => (
                <details key={idx} className="group border-b border-bean/10 pb-3">
                  <summary className="cursor-pointer font-semibold text-bean flex justify-between items-center">
                    {item.q}
                    <span className="text-accent group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-bean-mid mt-2 text-sm leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
