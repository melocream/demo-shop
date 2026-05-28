import { PRODUCTS } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export const metadata = {
  title: 'Shop | Depolé',
  description: '디폴레의 전체 원두 라인업. 싱글오리진, 블렌드, 드립백.',
};

export default function ShopPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <div className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-2">
          전체 라인업
        </div>
        <h1 className="font-serif text-5xl font-bold text-bean">Shop</h1>
        <p className="text-bean-mid mt-3">{PRODUCTS.length}종의 원두 · 모두 200g 기준</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
