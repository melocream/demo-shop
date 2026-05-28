'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { formatKRW } from '@/lib/products';

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const shipping = total >= 30_000 ? 0 : 3_000;
  const grand = total + shipping;
  const orderId = 'DEP-' + Date.now().toString().slice(-8);

  if (items.length === 0 && !submitting) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-bean mb-4">결제할 상품이 없어요</h1>
        <Link
          href="/shop"
          className="inline-block px-7 py-3 bg-bean text-cream font-semibold rounded-full hover:bg-accent transition-colors"
        >
          Shop으로 →
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // 더미 결제 처리 — 800ms 지연 후 성공 페이지로
    setTimeout(() => {
      const itemsSnapshot = items.map((i) => ({ ...i }));
      sessionStorage.setItem(
        'depole-last-order',
        JSON.stringify({
          orderId,
          items: itemsSnapshot,
          total: grand,
          shipping,
          name,
          email,
        })
      );
      clear();
      router.push('/checkout/success');
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl font-bold text-bean mb-8">결제</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-bean/10 rounded-xl p-6">
            <h2 className="font-serif text-xl font-bold text-bean mb-5">배송 정보</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="받는 분" value={name} setValue={setName} required />
              <Field label="연락처" value={phone} setValue={setPhone} type="tel" required />
              <Field label="이메일" value={email} setValue={setEmail} type="email" required wide />
              <Field label="주소" value={address} setValue={setAddress} required wide />
            </div>
          </div>

          <div className="bg-white border border-bean/10 rounded-xl p-6">
            <h2 className="font-serif text-xl font-bold text-bean mb-5">결제 수단</h2>
            <div className="space-y-2">
              {['신용카드', '계좌이체', '카카오페이'].map((method, idx) => (
                <label
                  key={method}
                  className="flex items-center gap-3 p-3 border border-bean/10 rounded-lg cursor-pointer hover:border-accent"
                >
                  <input
                    type="radio"
                    name="payment"
                    defaultChecked={idx === 0}
                    className="accent-accent"
                  />
                  <span className="text-sm font-medium text-bean">{method}</span>
                  <span className="ml-auto text-xs text-bean-mid/60">데모 환경 · 실제 결제 X</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-bean text-cream rounded-xl p-6 h-fit sticky top-24">
          <h2 className="font-serif text-xl font-bold mb-5">주문 상품</h2>
          <div className="space-y-3 mb-5 pb-5 border-b border-cream/10 text-sm">
            {items.map((i) => (
              <div key={i.slug} className="flex justify-between">
                <span className="truncate mr-3">{i.name} × {i.quantity}</span>
                <span className="flex-shrink-0">{formatKRW(i.price * i.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 mb-5 text-sm">
            <div className="flex justify-between">
              <span>상품</span>
              <span>{formatKRW(total)}</span>
            </div>
            <div className="flex justify-between">
              <span>배송비</span>
              <span>{shipping === 0 ? '무료' : formatKRW(shipping)}</span>
            </div>
          </div>
          <div className="flex justify-between items-baseline mb-6 pt-4 border-t border-cream/10">
            <span>총 결제</span>
            <span className="text-2xl font-bold">{formatKRW(grand)}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-accent text-cream font-semibold rounded-full hover:bg-accent-dark transition-colors disabled:opacity-50"
          >
            {submitting ? '처리 중...' : `${formatKRW(grand)} 결제하기`}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  setValue,
  type = 'text',
  required,
  wide,
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  type?: string;
  required?: boolean;
  wide?: boolean;
}) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label className="block text-xs font-semibold text-bean-mid mb-1.5 uppercase tracking-wider">
        {label}{required && <span className="text-accent ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required={required}
        className="w-full px-4 py-3 border border-bean/15 rounded-lg focus:border-accent focus:outline-none bg-cream/50"
      />
    </div>
  );
}
