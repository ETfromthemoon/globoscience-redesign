import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../_components/header";
import Footer from "../_components/footer";
import BackToTop from "../_components/back-to-top";
import ScrollProgress from "../_components/scroll-progress";
import Contact from "../_components/contact";
import SpecializedContentPage from "../_components/specialized-content-pages";
import { sitePageBySlug, sitePages } from "../../content/site-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...sitePages.map(({ slug }) => ({ slug })), { slug: "contact" }];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "contact") return { title: "Contact", description: "Begin a confidential strategic briefing with GloboScience." };
  const page = sitePageBySlug[slug];
  if (!page) return {};
  return { title: page.navLabel, description: page.summary, alternates: { canonical: `/${page.slug}` } };
}

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = sitePageBySlug[slug];
  if (!page && slug !== "contact") notFound();

  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        {slug === "contact" ? (
          <div className="pt-[68px]"><Contact asPage /></div>
        ) : (
          <SpecializedContentPage page={page} />
        )}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
