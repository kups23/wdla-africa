const steps = [
  [
    "Submit an Enquiry",
    "Tell us about your organisation, areas of interest and the kind of contribution you would like to explore.",
  ],
  [
    "Explore Opportunities",
    "Our team will discuss how your organisation's work and priorities align with the summit.",
  ],
  [
    "Agree on a Contribution",
    "Where there is a mutual fit, we will agree on the proposed role, contribution, responsibilities and recognition.",
  ],
  [
    "Work Together",
    "Partners will work with the WDLA team on the agreed activities before, during or after the summit.",
  ],
];
export default function PartnershipProcess() {
  return (
    <section className="bg-[#F7F6F1] px-6 py-20 lg:px-12">
      <p className="text-xs font-bold uppercase tracking-widest">
        How Partnerships Work
      </p>
      <h2 className="mt-4 text-4xl font-bold lg:text-5xl">
        Start with a conversation.
      </h2>
      <p className="mt-6 max-w-3xl text-lg text-neutral-700">
        We do not offer standard sponsorship packages or assume that every
        organisation will contribute in the same way. Partnership discussions
        begin with an understanding of your organisation&apos;s priorities and
        what it can bring to WDLA.
      </p>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map(([title, description], i) => (
          <li key={title} className="rounded-2xl bg-white p-7">
            <span className="text-3xl font-bold text-[#F5A623]">0{i + 1}</span>
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-3 text-neutral-600 leading-relaxed">
              {description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
