import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactContent from "@/components/contact/ContactContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Workforce Deal Lab Africa",
  description:
    "Have a question about attending, exhibiting, partnering or speaking? Contact the Workforce Deal Lab Africa team.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="contact">
        <PageHero
          backgroundImage="/images/program/cot.png"
          titleLines={["Contact"]}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <ContactContent />
        </SiteSections>
      </main>

      <Footer />
    </div>
  );
}
