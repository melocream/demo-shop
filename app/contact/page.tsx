'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 400);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <div className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-2">
          Contact
        </div>
        <h1 className="font-serif text-5xl font-bold text-bean">문의하기</h1>
        <p className="text-bean-mid mt-3">선물 포장·대량 주문·도매 문의 환영합니다.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-10">
        <Info label="Email" value="hello@depole.coffee" />
        <Info label="전화" value="02-1234-5678" />
        <Info label="운영시간" value="화~일 10:00–19:00" />
      </div>

      {submitted ? (
        <div className="bg-white border border-accent/30 rounded-xl p-8 text-center">
          <div className="font-serif text-2xl font-bold text-bean mb-2">접수됐어요</div>
          <p className="text-bean-mid">24시간 이내에 답변드리겠습니다.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-bean/10 rounded-xl p-7 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-bean-mid mb-1.5 uppercase tracking-wider">
              이름 *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 border border-bean/15 rounded-lg focus:border-accent focus:outline-none bg-cream/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-bean-mid mb-1.5 uppercase tracking-wider">
              이메일 *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-bean/15 rounded-lg focus:border-accent focus:outline-none bg-cream/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-bean-mid mb-1.5 uppercase tracking-wider">
              문의 내용 *
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={6}
              className="w-full px-4 py-3 border border-bean/15 rounded-lg focus:border-accent focus:outline-none bg-cream/50"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-bean text-cream font-semibold rounded-full hover:bg-accent transition-colors"
          >
            보내기
          </button>
        </form>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-cream-dark rounded-xl p-5">
      <div className="text-xs uppercase tracking-wider text-bean-mid/70 mb-1">{label}</div>
      <div className="font-semibold text-bean">{value}</div>
    </div>
  );
}
