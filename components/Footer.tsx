import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-bean text-cream/90 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <div className="font-serif text-2xl font-bold mb-3">
            Depolé<span className="text-accent">.</span>
          </div>
          <p className="text-sm text-cream/70 leading-relaxed">
            싱글오리진 원두를 주문 후 48시간 이내에 로스팅합니다.
            <br />
            서울 · 마포구 망원동
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold mb-4 uppercase tracking-wider">Shop</div>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link href="/shop" className="hover:text-accent">전체 원두</Link></li>
            <li><Link href="/shop?category=single" className="hover:text-accent">싱글오리진</Link></li>
            <li><Link href="/shop?category=blend" className="hover:text-accent">블렌드</Link></li>
            <li><Link href="/shop?category=dripbag" className="hover:text-accent">드립백</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold mb-4 uppercase tracking-wider">Info</div>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><Link href="/blog" className="hover:text-accent">Journal</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="max-w-6xl mx-auto px-6 py-4 text-xs text-cream/50 flex justify-between">
          <div>© 2026 Depolé Coffee Roasters</div>
          <div>For demo purposes only</div>
        </div>
      </div>
    </footer>
  );
}
