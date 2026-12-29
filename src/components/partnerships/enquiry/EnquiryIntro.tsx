import { Feature, Highlights } from "@/components/SummitFeatures";
export default function EnquiryIntro() {
  return (
    <Feature
      label={"Partnership Enquiry"}
      title={"Tell us how your organisation would like to contribute."}
    >
      <p className="mt-5 text-lg leading-relaxed opacity-90">
        Workforce Deal Lab Africa welcomes organisations interested in
        contributing to the summit through expertise, research, technology,
        institutional networks, programme support, in-kind resources or other
        forms of collaboration.
      </p>
      <p className="mt-5 text-lg leading-relaxed opacity-90">
        Whether you represent a university, company, technology provider,
        development organisation, research institution or professional network,
        we would like to understand your interests and explore where there may
        be opportunities to work together.
      </p>
      <h3 className="mt-12 text-2xl font-bold">What Happens Next</h3>
      <Highlights
        items={[
          {
            title: "Submit Your Enquiry",
            description:
              "Tell us about your organisation and the areas in which you are interested.",
          },
          {
            title: "Initial Review",
            description:
              "The WDLA team reviews your enquiry and considers how your organisation's work aligns with the summit.",
          },
          {
            title: "Follow-Up Conversation",
            description:
              "Where there is a potential fit, our team will contact you to discuss possible contributions and next steps.",
          },
        ]}
      />
    </Feature>
  );
}
