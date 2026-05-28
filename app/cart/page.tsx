'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { formatKRW } from '@/lib/products';

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl font-bold text-bean mb-4">장바구니가 비었어요</h1>
        <p className="text-bean-mid mb-8">디폴레의 원두를 둘러보세요.</p>
        <Link
          href="/shop"
          className="inline-block px-7 py-3.5 bg-bean text-cream font-semibold rounded-full hover:bg-accent transition-colors"
        >
          Shop 둘러보기 →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl font-bold text-bean mb-8">장바구니</h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex gap-4 p-4 bg-white border border-bean/10 rounded-xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <Link
                  href={`/shop/${item.slug}`}
                  className="font-serif text-lg font-bold text-bean hover:text-accent block mb-1"
                >
                  {item.name}
                </Link>
                <div className="text-sm text-bean-mid mb-3">{formatKRW(item.price)} × {item.quantity}</div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-bean/20 rounded-full overflow-hidden">
                    <button
                      onClick={() => setQty(item.slug, item.quantity - 1)}
                      className="w-8 h-8 text-bean hover:bg-cream-dark"
                    >−</button>
                    <div className="w-8 text-center text-sm">{item.quantity}</div>
                    <button
                      onClick={() => setQty(item.slug, item.quantity + 1)}
                      className="w-8 h-8 text-bean hover:bg-cream-dark"
                    >+</button>
                  </div>
                  <button
                    onClick={() => remove(item.slug)}
                    className="text-sm text-bean-mid/60 hover:text-red-600"
                  >
                    삭제
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-bean">{formatKRW(item.price * item.quantity)}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-bean text-cream rounded-xl p-6 h-fit sticky top-24">
          <h2 className="font-serif text-xl font-bold mb-6">주문 요약</h2>
          <div className="space-y-3 text-sm mb-6 pb-6 border-b border-cream/10">
            <div className="flex justify-between">
              <span>상품 금액</span>
              <span>{formatKRW(total)}</span>
            </div>
            <div className="flex justify-between">
              <span>배송비</span>
              <span>{total >= 30_000 ? '무료' : formatKRW(3_000)}</span>
            </div>
          </div>
          <div className="flex justify-between items-baseline mb-6">
            <span className="text-sm">총 결제 금액</span>
            <span className="text-2xl font-bold">{formatKRW(total + (total >= 30_000 ? 0 : 3_000))}</span>
          </div>
          <Link
            href="/checkout"
            className="block w-full text-center py-3.5 bg-accent text-cream font-semibold rounded-full hover:bg-accent-dark transition-colors"
          >
            결제하기 →
          </Link>
        </div>
      </div>
    </div>
  );
}
