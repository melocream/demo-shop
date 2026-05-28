import Link from 'next/link';
import Image from 'next/image';
import { formatKRW, type Product } from '@/lib/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group block bg-white border border-bean/10 rounded-xl overflow-hidden hover:border-accent hover:shadow-lg transition-all"
    >
      <div className="aspect-square bg-cream-dark relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.bestseller && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-accent text-cream text-xs font-semibold rounded-full">
            Bestseller
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="text-xs text-bean-mid/70 uppercase tracking-wider mb-1">
          {product.roast} Roast
        </div>
        <h3 className="font-serif text-lg font-bold text-bean mb-2 group-hover:text-accent transition-colors">
          {product.name}
        </h3>
        <div className="text-xs text-bean-mid mb-3">{product.origin}</div>
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-bean">{formatKRW(product.price)}</div>
          <div className="text-xs text-bean-mid/60">200g</div>
        </div>
      </div>
    </Link>
  );
}
