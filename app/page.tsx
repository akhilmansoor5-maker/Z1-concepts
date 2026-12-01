import type { Metadata } from "next";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { CoreCategories } from "@/components/sections/CoreCategories";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { HomeCompare } from "@/components/sections/HomeCompare";
import { LocationMap } from "@/components/sections/LocationMap";
import { Reviews } from "@/components/sections/Reviews";
import { WashServices } from "@/components/sections/WashServices";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, faqs, getWhatsAppHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: site.seoTitle,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
          faqJsonLd(faqs),
        ]}
      />
      <Hero />
      <BrandStatement />
      <WashServices />
      <WhyChoose />
      <CoreCategories />
      <Gallery
        heading="From the studio."
        limit={6}
        ctaHref="/gallery"
        ctaLabel="Open gallery"
      />
      <HomeCompare />
      <Reviews />
      <Faq items={faqs} />
      <LocationMap />
      <FinalCta
        heading="Book a car wash in Manjeri."
        copy={"Z1 Concepts, Kizhakkethala, near Madheena Hotel.\nWhatsApp or call before you visit."}
        image="/images/z1/maps-shop-1.jpg"
        imageAlt="Z1 Concepts car wash studio on Manjeri-Pandikkad Road"
        primaryHref={getWhatsAppHref()}
        primaryLabel="WhatsApp Z1"
      />
    </>
  );
}
