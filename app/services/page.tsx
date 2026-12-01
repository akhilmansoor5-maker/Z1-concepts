import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCarousel } from "@/components/sections/ServiceCarousel";
import { detailingServices, getWhatsAppHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Car Washing Services in Manjeri",
  description:
    "Car washing services in Manjeri at Z1 Concepts: wash, polish, interior cleaning and related studio work at Kizhakkethala. WhatsApp to enquire.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Detail"
        title={"Automotive detailing.\nIn Manjeri."}
        copy="Wash, detail, polish and interior care at the Z1 Concepts studio, plus glass, underbody and silencer coating as listed in the public service range."
        image="/images/z1/maps-shop-2.jpg"
        imageAlt="BMW models being washed inside the Z1 Concepts detailing bay"
        videoSrc="/videos/detailing.mp4"
      />
      <ServiceCarousel
        kicker="The range"
        heading="Detailing services."
        copy="Car washing, interior cleaning, polish and related work. Start with a car wash in Manjeri, then add cabin care if needed."
        items={detailingServices}
      />
      <FinalCta
        heading="Book a detailing visit."
        copy="Wash, polish, interior care and related finishing. Message the studio with the vehicle."
        image="/images/z1/maps-shop-2.jpg"
        imageAlt="BMW models being washed inside the Z1 Concepts detailing bay"
        primaryHref={getWhatsAppHref(
          "Hello Z1 Concepts. I would like to enquire about detailing for my car.",
        )}
        primaryLabel="WhatsApp detailing"
      />
    </>
  );
}
