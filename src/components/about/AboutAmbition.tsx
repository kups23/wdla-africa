import Link from "next/link";

export default function AboutAmbition() {
  return (
    <section className="bg-white px-6 py-20 text-[#0B1F33] sm:px-8 sm:py-28 md:px-10 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            OUR LONGER-TERM <span className="text-[#F5A623]">AMBITION</span>
          </h2>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-neutral-700">
            <p>
              WDLA is intended to be more than an annual gathering. Our ambition is to
              support sustained relationships between African universities, employers,
              technology companies and other institutions.
            </p>
            <p>
              Through continued engagement and initiatives such as the proposed Africa
              University–Technology Partnership Initiative, we seek to help institutions
              identify partners, advance collaborations and turn shared priorities into
              practical action.
            </p>
          </div>
        </div>
        <div className="self-center border-l-4 border-[#F5A623] pl-6 lg:col-span-5 lg:pl-9">
          <p className="text-xl font-bold">19–21 May 2027 | Nairobi, Kenya</p>
          <p className="mt-4 mb-7 text-lg leading-relaxed text-neutral-700">
            Join us in shaping the future of education, skills and employment in Africa.
          </p>
          <div className="flex gap-2 text-center text-xs font-bold sm:text-sm lg:text-xs xl:text-[13px] 2xl:text-sm">
            <Link href="/register-interest" className="flex items-center justify-center rounded-lg bg-[#F5A623] px-2 py-4 2xl:px-5 hover:bg-[#e09419]">
              Register Your Interest
            </Link>
            <Link href="/partnerships" className="flex items-center justify-center rounded-lg border border-current px-2 py-4 2xl:px-5 hover:bg-[#0B1F33] hover:text-white">
              Explore Partnership Opportunities
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
