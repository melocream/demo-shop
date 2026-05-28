'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatKRW } from '@/lib/products';

type Order = {
  orderId: string;
  items: Array<{ slug: string; name: string; price: number; quantity: number }>;
  total: number;
  shipping: number;
  name: string;
  email: string;
};

export default function SuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('depole-last-order');
      if (raw) setOrder(JSON.parse(raw));
    } catch {}
  }, []);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-bean mb-4">주문 정보가 없습니다</h1>
        <Link
          href="/shop"
          className="inline-block px-7 py-3 bg-bean text-cream font-semibold rounded-full"
        >
          Shop으로 →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-full mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-accent">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h1 className="font-serif text-4xl font-bold text-bean mb-3">주문이 완료됐어요</h1>
        <p className="text-bean-mid">
          {order.name}님, 곧 로스팅이 시작됩니다.<br />
          {order.email} 으로 주문 확인 메일을 보내드렸어요.
        </p>
      </div>

      <div className="bg-white border border-bean/10 rounded-xl p-6 mb-8">
        <div className="flex justify-between items-baseline mb-5 pb-5 border-b border-bean/10">
          <div>
            <div className="text-xs text-bean-mid uppercase tracking-wider mb-1">주문번호</div>
            <div className="font-mono font-bold text-bean">{order.orderId}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-bean-mid uppercase tracking-wider mb-1">총 결제 금액</div>
            <div className="text-2xl font-bold text-bean">{formatKRW(order.total)}</div>
          </div>
        </div>

        <h2 className="font-serif text-lg font-bold text-bean mb-4">주문 상품</h2>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.slug} className="flex justify-between text-sm">
              <span>{item.name} × {item.quantity}</span>
              <span className="font-semibold">{formatKRW(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link
          href="/shop"
          className="px-7 py-3 bg-bean text-cream font-semibold rounded-full hover:bg-accent transition-colors"
        >
          쇼핑 계속하기
        </Link>
        <Link
          href="/"
          className="px-7 py-3 border border-bean text-bean font-semibold rounded-full hover:bg-bean hover:text-cream transition-colors"
        >
          홈으로
        </Link>
      </div>
    </div>
  );
}
