import { ArrowRight } from "lucide-react";

const contributors = [
  [
    "Business and Industry Leaders",
    "CEOs and senior executives sharing employer perspectives on skills, recruitment, technology, innovation and the changing world of work.",
  ],
  [
    "University and Education Leaders",
    "Vice-Chancellors, university presidents, academic leaders and education practitioners exploring institutional transformation, research, innovation and industry collaboration.",
  ],
  [
    "Government and Policy Leaders",
    "Policymakers and public-sector leaders examining the policy and institutional conditions needed to strengthen education-to-employment pathways.",
  ],
  [
    "Technology and Innovation Leaders",
    "Technology companies, entrepreneurs and innovators demonstrating how AI and digital solutions can support learning, skills development and workforce transformation.",
  ],
  [
    "Researchers and Development Practitioners",
    "Researchers, development organisations and practitioners bringing evidence and experience to discussions on skills, employment, enterprise and economic participation.",
  ],
];

const dialogues = [
  [
    "CEO Leadership Dialogue",
    "A conversation among business leaders on the role of employers in shaping skills development, recruitment, innovation and the future of work.",
  ],
  [
    "Vice-Chancellors’ Leadership Dialogue",
    "A conversation among university leaders on institutional transformation, research and innovation, university–industry partnerships and graduate outcomes.",
  ],
];

const heading =
  "text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight";
const label = "mb-4 text-xs font-bold uppercase tracking-[0.16em]";

export default function SpeakersOverview() {
  return (
    <>
      <section className="px-5 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-28 text-left text-[#0B1F33]">
        <h2 className={heading + " max-w-5xl"}>
          The people shaping Africa’s education-to-employment{" "}
          <span className="text-[#F5A623]">conversation.</span>
        </h2>
        <div className="mt-7 max-w-3xl space-y-4 text-neutral-600 sm:text-lg leading-relaxed">
          <p>
            Workforce Deal Lab Africa will bring together business leaders,
            university leaders, policymakers, researchers, technology
            innovators, employers and practitioners working to strengthen the
            relationship between education, skills and employment.
          </p>
          <p>
            Across three days, speakers and contributors will share evidence,
            experience and practical perspectives on the challenges and
            opportunities shaping Africa’s workforce.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4 text-sm font-bold text-[#0B1F33]">
          <a href="/speakers#express-interest-speaker" className="rounded-lg bg-[#F5A623] px-6 py-4 hover:bg-[#e09419] transition-colors">Register Interest</a>
          <a href="/speakers?mode=nominate#express-interest-speaker" className="rounded-lg bg-[#F5A623] px-6 py-4 hover:bg-[#e09419] transition-colors">
            Nominate a Speaker
          </a>
        </div>
      </section>

      <section className="bg-[#F7F6F1] px-6 py-20 lg:px-12 text-[#0B1F33]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <p className={label}>Who Will Take the Stage?</p>
            <h2 className={heading}>Leadership and practical perspectives</h2>
            <p className="mt-6 text-lg text-neutral-600">
              The WDLA programme will feature contributions from:
            </p>
          </div>
          <div className="lg:col-span-3 divide-y divide-neutral-300">
            {contributors.map(([title, description], index) => (
              <article
                key={title}
                className="flex gap-5 py-6 first:pt-0 last:pb-0"
              >
                <span className="mt-1 border-t-2 border-[#F5A623] pt-1 text-sm font-bold">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-600">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B1F33] px-6 py-20 text-white lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className={label + " text-[#F5A623]"}>Leadership Dialogues</p>
          <h2 className={heading + " max-w-4xl"}>
            Conversations that can move the agenda forward
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-300">
            WDLA will convene senior leaders from business and higher education
            to examine the decisions, partnerships and institutional changes
            needed to prepare Africa’s workforce for the future.
          </p>
          <div className="my-9 grid gap-6 md:grid-cols-2">
            {dialogues.map(([title, description]) => (
              <article
                key={title}
                className="rounded-2xl border-t-4 border-[#F5A623] bg-[#223446] p-7 last:border-[#8EB7AA]"
              >
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="mt-4 leading-relaxed text-neutral-200">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <p className="text-neutral-300">
            Further details and participating speakers will be announced as
            arrangements are confirmed.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 text-[#0B1F33] lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <div>
          <p className={label}>Speaker Announcements</p>
          <h2 className={heading}>Meet the speakers and contributors</h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600">
            Speaker announcements will be made as participation is confirmed.
            Check back for updates on the leaders, experts and practitioners
            joining the WDLA programme.
          </p>
          <p className="mt-6 inline-block rounded-lg bg-[#F5A623] px-6 py-3 text-2xl font-extrabold uppercase tracking-wide text-[#0B1F33] sm:text-3xl">
            Coming Soon
          </p>
        </div>
        <div className="space-y-5 rounded-2xl bg-[#F7F6F1] p-6 leading-relaxed sm:p-10">
          <h2 className="text-2xl font-bold">
            Interested in Speaking at WDLA?
          </h2>
          <p>
            We welcome expressions of interest from individuals with relevant
            experience, research, practical solutions or perspectives that can
            contribute to the summit&apos;s objectives.
          </p>
          <p>
            If you are interested in speaking, facilitating a discussion or
            contributing to a Partner Lab, tell us about your proposed
            contribution.
          </p>
          <a
            href="/speakers#express-interest-speaker"
            className="inline-flex items-center gap-3 rounded-lg bg-[#F5A623] px-5 py-4 text-sm font-bold hover:bg-[#e09419]"
          >
            Express Interest in Speaking <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
