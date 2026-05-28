import Link from 'next/link';
import { getBestsellers } from '@/lib/products';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const bestsellers = getBestsellers();

  return (
    <>
      <section className="relative bg-gradient-to-br from-cream via-cream-dark to-cream py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">
              주문 후 48시간 로스팅
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-tight text-bean mb-6">
              매일의 한 잔,<br />
              산지 그대로의 향
            </h1>
            <p className="text-lg text-bean-mid leading-relaxed mb-8 max-w-md">
              디폴레는 싱글오리진 원두를 정성껏 큐레이션합니다.
              에티오피아의 화사함부터 케냐의 묵직함까지,
              산지의 캐릭터를 그대로 담아 보내드려요.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-bean text-cream font-semibold rounded-full hover:bg-bean-mid transition-colors"
              >
                전체 원두 보기
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/shop/depole-signature-blend"
                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-bean text-bean font-semibold rounded-full hover:bg-bean hover:text-cream transition-colors"
              >
                시그니처 블렌드
              </Link>
            </div>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-bean">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80"
              alt="Pouring coffee"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-2">
                Bestsellers
              </div>
              <h2 className="font-serif text-4xl font-bold text-bean">이번 주의 베스트</h2>
            </div>
            <Link href="/shop" className="hidden md:inline-block text-sm font-semibold text-bean-mid hover:text-accent">
              모두 보기 →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-cream-dark">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-3">
            About Depolé
          </div>
          <h2 className="font-serif text-4xl font-bold text-bean mb-6">
            소규모 배치, 최대한 신선하게
          </h2>
          <p className="text-lg text-bean-mid leading-relaxed">
            디폴레는 망원동의 작은 로스터리에서 시작됐습니다.
            정해진 시간에 정해진 양만큼만 로스팅하고,
            주문이 들어오면 그날 바로 분쇄·포장해 발송합니다.
            맛의 정점에 있을 때 여러분 손에 닿는 게 우리의 유일한 기준입니다.
          </p>
        </div>
      </section>
    </>
  );
}
