import Image from "next/image";

interface CommitmentCard {
  title: string;
  subtitle: string;
  image: string;
}

const LEFT_COLUMN_CARDS: CommitmentCard[] = [
  {
    title: "Entrepreneur and Employers",
    subtitle: "Creating jobs and markets",
    image: "/images/commitment/card1.png",
  },
  {
    title: "Engineers and Technologists",
    subtitle: "Building Africa’s digital future",
    image: "/images/commitment/card2.png",
  },
];

const RIGHT_COLUMN_CARDS: CommitmentCard[] = [
  {
    title: "Researchers and Scientists",
    subtitle: "Producing the evidence",
    image: "/images/commitment/card3.png",
  },
  {
    title: "Students and Educators",
    subtitle: "Learning and leading",
    image: "/images/commitment/card4.png",
  },
];

function CommitmentPhotoCard({ card }: { card: CommitmentCard }) {
  return (
    <article className="relative rounded-2xl overflow-hidden aspect-[4/4.6] border border-[#F599D3]/80 shadow-md bg-neutral-100">
      <Image
        src={card.image}
        alt={card.title}
        fill
        className="object-cover object-top"
        sizes="(max-width: 640px) 48vw, 240px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-left">
        <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug tracking-tight">
          {card.title}
        </h3>
        <p className="text-[11px] sm:text-xs text-white/90 mt-1 font-normal">
          {card.subtitle}
        </p>
      </div>
    </article>
  );
}

export default function CrossCuttingCommitment() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column: Eyebrow, Heading & Copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono font-semibold text-[#7D9B93] uppercase tracking-[0.14em] mb-5">
              A CROSS-CUTTING COMMITMENT
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-bold text-neutral-950 leading-[1.1] tracking-tight mb-6 max-w-xl">
              Advance <span className="text-[#F599D3]">gender equality</span> and women&apos;s
              economic participation
            </h2>
            <div className="space-y-5 text-base sm:text-lg text-neutral-700 leading-[1.65] font-normal max-w-xl">
              <p>
                Africa&apos;s education-to-employment challenge cannot be fully addressed without
                addressing the barriers that continue to limit the participation and economic
                opportunities of women and girls.
              </p>
              <p>
                At Workforce Deal Lab Africa, we believe that women and girls must have equitable
                opportunities to access quality education, develop relevant skills, participate in
                the digital economy, secure meaningful employment, build enterprises and take
                leadership roles across industries.
              </p>
            </div>
          </div>

          {/* Right Column: Staggered 2-Column Image Cards (card1/card2 aligned to top; card3/card4 shifted down) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-[490px] mx-auto lg:ml-auto lg:mr-0">
              {/* Left Sub-Column: starts aligned on the same line as eyebrow */}
              <div className="space-y-4 sm:space-y-5">
                {LEFT_COLUMN_CARDS.map((card) => (
                  <CommitmentPhotoCard key={card.title} card={card} />
                ))}
              </div>

              {/* Right Sub-Column: placed lower down (staggered offset) */}
              <div className="space-y-4 sm:space-y-5 mt-12 sm:mt-20">
                {RIGHT_COLUMN_CARDS.map((card) => (
                  <CommitmentPhotoCard key={card.title} card={card} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
