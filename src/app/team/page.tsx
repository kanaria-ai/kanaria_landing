import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "만든 사람들",
  description:
    "카나리아헬스 공동창업진을 소개합니다. 바이오공학 연구자 박승민 박사와 대장항문 세부전문의 원대연 전문의가 함께 창업했습니다.",
  alternates: { canonical: "/team" },
  openGraph: {
    type: "website",
    url: "/team",
    locale: "ko_KR",
    siteName: "카나리아",
    title: "만든 사람들 | 카나리아헬스",
    description: "카나리아헬스 공동창업진을 소개합니다.",
  },
};

const founders = [
  {
    name: "박승민 박사",
    role: "공동창업자 · 바이오공학 연구",
    career: [
      "싱가포르 난양공대 바이오공학 조교수",
      "코넬대 응용물리학 박사",
      "스탠퍼드대 의대 비뇨의학과·영상의학과 연구 경력",
      "2023 이그노벨상 공중보건 부문 공동 수상",
    ],
  },
  {
    name: "원대연 전문의",
    role: "공동창업자 · 대장항문 임상",
    career: [
      "대장항문 세부전문의",
      "가톨릭대 의과대학 졸업",
      "서울성모병원 외과 임상조교수 역임",
      "스탠퍼드대 스마트 토일렛 연구 논문 공동 제1저자",
    ],
  },
];

export default function TeamPage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <section className="bg-brand-tint">
          <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:pb-28 md:pt-24">
            <h1 className="text-3xl font-extrabold leading-tight tracking-[-0.02em] md:text-5xl">
              카나리아를 만든 사람들
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              카나리아헬스는 바이오공학 연구자와 대장항문 전문의가 함께
              창업했어요.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <div className="grid gap-6 md:grid-cols-2">
            {founders.map((f, i) => (
              <Reveal key={f.name} delay={i * 110}>
                <article className="h-full rounded-[2rem] border border-line bg-white p-8 shadow-card md:p-10">
                  <p className="text-sm font-semibold text-muted">{f.role}</p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-[-0.02em] md:text-3xl">
                    {f.name}
                  </h2>
                  <ul className="mt-8 space-y-3.5 border-t border-line pt-8">
                    {f.career.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-3 text-[16px] leading-relaxed text-ink-2"
                      >
                        <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Cta />
      </main>
      <Footer />
    </>
  );
}
