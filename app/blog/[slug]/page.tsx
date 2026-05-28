import { notFound } from 'next/navigation';
import Link from 'next/link';
import { POSTS } from '../page';

type Props = {
  params: Promise<{ slug: string }>;
};

const BODIES: Record<string, string[]> = {
  'origin-flavor-guide': [
    '커피는 산지에 따라 맛이 극단적으로 달라집니다. 같은 추출 방법으로 내려도 에티오피아 예가체프는 자스민과 베르가못 향이 펼쳐지고, 콜롬비아 수프리모는 묵직한 초콜릿과 캐러멜의 무게감이 입안에 남죠. 이 차이는 토양·고도·가공 방식이 만들어내는 결과입니다.',
    '에티오피아는 커피의 발상지이자 야생 아라비카의 본고장입니다. 예가체프 G1은 보통 워시드 가공으로 처리되어, 깨끗하고 화사한 산미가 살아납니다. 가벼운 미디엄-라이트 로스팅이 가장 어울리고, V60 핸드드립으로 92도, 1:15 비율 추출을 권장합니다.',
    '콜롬비아 수프리모는 균형의 정석입니다. 미디엄 바디, 부드러운 산미, 초콜릿과 캐러멜의 단맛이 누구나 좋아할 프로필을 만들죠. 드립·에스프레소·모카포트 어느 방식에도 잘 맞아 입문자에게 자주 추천됩니다.',
    '케냐 AA는 와인 같은 산미와 베리향이 특징입니다. 산미를 좋아하는 분들에게 케냐는 \"중독되는 맛\"으로 통합니다. 약간 강한 산미 때문에 호불호는 있지만, 한 번 빠지면 다른 원두로 돌아오기 어렵죠.',
    '브라질은 부드러운 단맛과 견과류 풍미가 매력입니다. SWP(스위스 워터 프로세스) 디카페인 처리 후에도 풍미가 거의 유지되어, 디카페인 옵션으로도 인기가 높습니다.',
    '결국 \"내가 좋아하는 원두\"는 마셔봐야 알 수 있습니다. 디폴레는 드립백 5팩 모닝 셀렉션으로 5개 산지를 한 번에 비교해볼 수 있게 큐레이션했습니다. 시작은 그쪽으로 권하고 싶네요.',
  ],
  'drip-vs-handdrip': [
    '\"드립백이랑 핸드드립이랑 뭐가 달라요?\" 가장 자주 받는 질문입니다. 답은 간단합니다: 추출의 통제권을 누가 가지느냐의 차이입니다. 드립백은 편의를, 핸드드립은 컨트롤을 줍니다.',
    '드립백은 이미 분쇄된 원두가 종이 필터 안에 들어있고, 컵 위에 걸쳐 뜨거운 물을 부으면 끝입니다. 시간 90초, 물 200ml. 어디에서나 카페 수준의 한 잔이 나옵니다. 단점은 분쇄도·물 온도·물 줄기 같은 변수를 통제할 수 없다는 것.',
    '핸드드립은 정반대입니다. 분쇄도(굵기), 물 온도(85~95도), 추출 시간(2분 30초~3분), 물 줄기의 굵기와 속도까지 — 모든 변수를 직접 조절합니다. 잘 하면 같은 원두로도 카페보다 좋은 한 잔이 나오죠.',
    '집에서 핸드드립을 시작한다면 도구는 4가지면 충분합니다. V60 드리퍼, 종이 필터, 드립 주전자, 저울. 그리고 갓 갈은 원두 15g과 250ml의 물.',
    '핵심 비율은 1:15입니다. 원두 15g이면 물 225ml. 너무 진한 쪽이 좋다면 1:14, 가벼운 쪽이 좋다면 1:17까지 조정합니다. 물 온도는 라이트 로스트면 94도, 미디엄이면 92도, 다크면 88도 정도가 무난합니다.',
    '추출 단계: ① 30g의 물을 부어 30초간 뜸들이기 ② 60초까지 100g 추가 ③ 1분 30초까지 추가로 95g ④ 2분 30초 안에 모든 추출이 끝나도록 마무리. 처음엔 어렵게 느껴지지만 3번만 해보면 손에 익습니다.',
    '디폴레의 시그니처 블렌드는 두 방식 모두 잘 어울립니다. 출근길에 빠르게 마실 땐 드립백 5팩 모닝 셀렉션, 주말 여유롭게 한 잔 내릴 땐 200g 원두를 추천드려요.',
  ],
};

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Not Found' };
  return {
    title: `${post.title} | Depolé Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  const body = BODIES[slug];
  if (!post || !body) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/blog" className="text-sm text-bean-mid hover:text-accent mb-6 inline-block">
        ← Journal
      </Link>
      <div className="flex items-center gap-3 text-xs text-bean-mid/70 mb-4">
        <time>{post.date}</time>
        <span>·</span>
        <span>{post.readTime}</span>
      </div>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-bean mb-8 leading-tight">
        {post.title}
      </h1>
      <div className="space-y-6 text-bean-mid leading-relaxed">
        {body.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
      <div className="mt-16 p-6 bg-cream-dark rounded-xl text-center">
        <p className="font-serif text-xl font-bold text-bean mb-2">디폴레가 권하는 한 잔</p>
        <Link
          href="/shop"
          className="inline-block mt-2 px-7 py-3 bg-bean text-cream font-semibold rounded-full hover:bg-accent transition-colors"
        >
          원두 둘러보기 →
        </Link>
      </div>
    </article>
  );
}
