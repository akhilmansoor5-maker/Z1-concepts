import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Car Wash Gallery in Manjeri",
  description:
    "Photographs from Z1 Concepts, a car wash in Manjeri: studio bays, foam wash and vehicles on Manjeri-Pandikkad Road, Kizhakkethala.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title={"The work,\nas it happens."}
        copy="Photographs from Z1 Concepts on Instagram and Google Maps: the studio, the bays and vehicles in progress."
        image="/images/z1/ig-tagged.jpg"
        imageAlt="Red BMW being hand-washed in front of the Z1 Concepts studio wall"
      />
      <Gallery heading="Studio photographs." />
      <FinalCta
        heading="See it in person."
        copy="These photographs are from the Manjeri studio. Come by, or WhatsApp Z1 before you visit."
      />
    </>
  );
}
