import Reveal from "./Reveal";

const founders = [
  {
    name: "박승민 박사",
    role: "공동창업자 · 바이오공학 연구",
    career: [
      "싱가포르 난양공대 바이오공학 조교수",
      "스탠퍼드대 의대 비뇨의학과·영상의학과 강사",
      "코넬대 응용물리학 박사",
      "서울대 물리학 학사",
      "2023 이그노벨상 공중보건 부문 수상",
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

export default function Team() {
  return (
    <section id="team" className="scroll-mt-20 bg-brand-tint">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <Reveal>
          <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.02em] md:text-5xl">
            카나리아를 만든 사람들
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            카나리아헬스는 바이오공학 연구자와 대장항문 전문의가 함께
            창업했어요.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 110}>
              <article className="h-full rounded-[2rem] bg-white p-8 shadow-card md:p-10">
                <p className="text-sm font-semibold text-muted">{f.role}</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug tracking-[-0.02em] md:text-3xl">
                  {f.name}
                </h3>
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
      </div>
    </section>
  );
}
