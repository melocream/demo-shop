import Link from 'next/link';

export const metadata = {
  title: 'Journal | Depolé',
  description: '디폴레가 원두와 추출에 대해 정리한 가이드.',
};

export const POSTS = [
  {
    slug: 'origin-flavor-guide',
    title: '원두 산지별 맛 가이드 — 에티오피아부터 콜롬비아까지',
    excerpt: '에티오피아 예가체프의 자스민향부터 콜롬비아 수프리모의 초콜릿 풍미까지. 6개 주요 산지의 맛 프로파일을 한눈에 비교합니다.',
    date: '2026-05-12',
    readTime: '6분',
  },
  {
    slug: 'drip-vs-handdrip',
    title: '드립백 vs 핸드드립 — 집에서 맛있게 내리는 법',
    excerpt: '드립백 한 잔과 V60 핸드드립 한 잔의 차이는? 추출 시간·물 온도·물 줄기까지, 집에서 카페 한 잔을 재현하는 실전 가이드.',
    date: '2026-05-08',
    readTime: '8분',
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-2">
          Journal
        </div>
        <h1 className="font-serif text-5xl font-bold text-bean">원두 이야기</h1>
        <p className="text-bean-mid mt-3">디폴레가 정리하는 커피 가이드</p>
      </div>

      <div className="space-y-6">
        {POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block bg-white border border-bean/10 rounded-xl p-7 hover:border-accent hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-3 text-xs text-bean-mid/70 mb-3">
              <time>{post.date}</time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-bean mb-3 hover:text-accent transition-colors">
              {post.title}
            </h2>
            <p className="text-bean-mid leading-relaxed">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
