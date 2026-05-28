'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart-context';

type Props = {
  slug: string;
  name: string;
  price: number;
  image: string;
  stock: number;
};

export default function AddToCartButton({ slug, name, price, image, stock }: Props) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add({ slug, name, price, image }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center border border-bean/20 rounded-full overflow-hidden">
        <button
          onClick={() => setQty(Math.max(1, qty - 1))}
          className="w-10 h-12 text-bean hover:bg-cream-dark transition-colors"
          aria-label="수량 감소"
        >
          −
        </button>
        <div className="w-10 text-center font-semibold text-bean">{qty}</div>
        <button
          onClick={() => setQty(Math.min(stock, qty + 1))}
          className="w-10 h-12 text-bean hover:bg-cream-dark transition-colors"
          aria-label="수량 증가"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAdd}
        disabled={stock === 0}
        className="px-7 h-12 bg-bean text-cream font-semibold rounded-full hover:bg-accent transition-colors disabled:opacity-50"
      >
        {added ? '✓ 장바구니에 담김' : stock === 0 ? '품절' : '장바구니 담기'}
      </button>
      <button
        onClick={() => {
          add({ slug, name, price, image }, qty);
          router.push('/cart');
        }}
        disabled={stock === 0}
        className="hidden sm:inline-block text-sm text-bean-mid hover:text-accent transition-colors disabled:opacity-50"
      >
        바로 구매 →
      </button>
    </div>
  );
}
