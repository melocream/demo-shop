export type Product = {
  slug: string;
  name: string;
  origin: string;
  roast: 'Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  notes: string[];
  description: string;
  price: number;
  stock: number;
  image: string;
  bestseller?: boolean;
  faq: { q: string; a: string }[];
};

export const PRODUCTS: Product[] = [
  {
    slug: 'ethiopia-yirgacheffe',
    name: '에티오피아 예가체프',
    origin: '에티오피아 · 예가체프 · G1',
    roast: 'Light',
    notes: ['자스민', '베르가못', '꿀'],
    description:
      '예가체프 G1 등급의 워시드 가공 원두. 밝고 화사한 산미, 자스민과 시트러스의 향, 꿀 같은 단맛이 입안에 길게 남습니다. 핸드드립과 에어로프레스 추출에 최적화.',
    price: 24_000,
    stock: 32,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=80',
    bestseller: true,
    faq: [
      { q: '추천 추출 방법은?', a: '핸드드립(V60) 또는 에어로프레스. 92도, 1:15 비율.' },
      { q: '로스팅 일자는?', a: '주문 후 48시간 이내 로스팅하여 발송합니다.' },
    ],
  },
  {
    slug: 'colombia-supremo',
    name: '콜롬비아 수프리모',
    origin: '콜롬비아 · 우일라 · 수프리모',
    roast: 'Medium',
    notes: ['초콜릿', '캐러멜', '오렌지'],
    description:
      '균형 잡힌 바디감과 부드러운 초콜릿·캐러멜 풍미. 누구나 선호하는 클래식한 콜롬비안. 모카포트·드립·에스프레소 모두 잘 어울립니다.',
    price: 22_000,
    stock: 48,
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80',
    bestseller: true,
    faq: [
      { q: '에스프레소로도 가능한가요?', a: '네. 미디엄 로스트라 에스프레소·아메리카노 모두 균형 잘 잡힙니다.' },
      { q: '디카페인 버전이 있나요?', a: '디카페인은 별도 상품(브라질 산토스)으로 진행하고 있습니다.' },
    ],
  },
  {
    slug: 'kenya-aa',
    name: '케냐 AA',
    origin: '케냐 · 니에리 · AA Top',
    roast: 'Medium',
    notes: ['블랙커런트', '와인', '자몽'],
    description:
      '강렬한 베리향과 와인 같은 산미, 풍부한 바디. 케냐 AA Top 등급 특유의 복합적인 풍미를 그대로 살린 미디엄 로스팅.',
    price: 28_000,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?auto=format&fit=crop&w=1200&q=80',
    faq: [
      { q: '산미가 강한가요?', a: '네, 산미를 좋아하시는 분께 추천. 케냐 AA의 특징입니다.' },
    ],
  },
  {
    slug: 'brazil-santos-decaf',
    name: '디카페인 브라질 산토스',
    origin: '브라질 · 미나스제라이스 · 디카페인 SWP',
    roast: 'Medium-Dark',
    notes: ['헤이즐넛', '다크초콜릿', '카라멜'],
    description:
      '스위스 워터 프로세스(SWP)로 카페인을 99.9% 제거한 디카페인 원두. 견과류·다크초콜릿의 깊은 풍미를 그대로 유지합니다. 저녁에도 부담 없이.',
    price: 26_000,
    stock: 24,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1200&q=80',
    faq: [
      { q: '카페인이 얼마나 제거되나요?', a: 'SWP 방식으로 99.9% 제거. 임산부도 안심하고 드실 수 있습니다.' },
    ],
  },
  {
    slug: 'depole-signature-blend',
    name: '디폴레 시그니처 블렌드',
    origin: '에티오피아 + 콜롬비아 + 브라질',
    roast: 'Medium',
    notes: ['밀크초콜릿', '오렌지', '바닐라'],
    description:
      '디폴레의 시그니처 블렌드. 에티오피아의 산미, 콜롬비아의 바디, 브라질의 단맛을 황금비율로 배합했습니다. 모든 추출 방식에 최적화.',
    price: 23_000,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=1200&q=80',
    bestseller: true,
    faq: [
      { q: '드립이랑 에스프레소 중 어느 쪽이 더 좋나요?', a: '둘 다 균형 잘 잡힙니다. 처음 드신다면 드립을 추천드려요.' },
    ],
  },
  {
    slug: 'cold-brew-dark',
    name: '콜드브루 다크 로스트',
    origin: '인도네시아 만델링 + 브라질',
    roast: 'Dark',
    notes: ['다크초콜릿', '시가', '감초'],
    description:
      '콜드브루 전용으로 설계된 다크 로스트. 만델링의 무거운 바디와 브라질의 단맛이 콜드브루의 매끄러운 질감과 만납니다. 12시간 침출 권장.',
    price: 25_000,
    stock: 36,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80',
    faq: [
      { q: '뜨거운 커피로 마셔도 되나요?', a: '가능하나 콜드브루 전용으로 풍미가 최적화되어 있습니다.' },
    ],
  },
  {
    slug: 'drip-bag-morning-5',
    name: '드립백 5팩 · 모닝 셀렉션',
    origin: '5종 싱글오리진 어소트',
    roast: 'Light',
    notes: ['데일리'],
    description:
      '아침에 가볍게 마시기 좋은 라이트 로스트 5종 어소트. 에티오피아·콜롬비아·과테말라·케냐·코스타리카 각 1팩. 출근길·여행용으로 인기.',
    price: 15_000,
    stock: 80,
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80',
    bestseller: true,
    faq: [
      { q: '유통기한은?', a: '제조일로부터 6개월. 개봉 전 직사광선을 피해 보관하세요.' },
    ],
  },
  {
    slug: 'drip-bag-weekend-10',
    name: '드립백 10팩 · 위크엔드 세트',
    origin: '10종 프리미엄 어소트',
    roast: 'Medium',
    notes: ['선물용'],
    description:
      '주말의 여유를 위한 프리미엄 드립백 10팩. 디폴레 큐레이션 10종을 한 상자에. 선물 포장 무료, 카드 메시지 포함 가능.',
    price: 32_000,
    stock: 42,
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80',
    faq: [
      { q: '선물 포장 되나요?', a: '네, 모든 드립백 10팩은 기본 선물 포장으로 발송됩니다.' },
      { q: '카드 메시지 추가 가능한가요?', a: '주문 시 요청사항에 적어주세요. 무료입니다.' },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter((p) => p.bestseller);
}

export function formatKRW(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`;
}
