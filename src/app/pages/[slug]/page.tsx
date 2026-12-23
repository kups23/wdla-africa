import { Suspense } from "react";
import { notFound } from "next/navigation";
import { settings } from "@/lib/admin/store";
import { customPage } from "@/lib/admin/model";
import { SiteSections } from "@/components/HomeSections";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string>>;
};
async function Published({ params, searchParams }: Props) {
  const page = "pages/" + (await params).slug;
  if (!customPage(page)) notFound();
  const preview = Object.hasOwn(await searchParams, "cms-preview");
  const published = await settings.findOne({ _id: "published:" + page });
  if (!published && !preview) notFound();
  const title = published?.value[0].title || "New page";
  return (
    <>
      <main>
        <SiteSections page={page}>
          <PageHero
            titleLines={[title]}
            backgroundImage="/images/homeimage.png"
            breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
          />
        </SiteSections>
      </main>
      <Footer />
    </>
  );
}
export default function CustomPage(props: Props) {
  return (
    <Suspense fallback={null}>
      <Published {...props} />
    </Suspense>
  );
}
