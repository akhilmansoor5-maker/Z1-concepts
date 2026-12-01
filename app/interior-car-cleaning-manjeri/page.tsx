import type { Metadata } from "next";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import {
  breadcrumbJsonLd,
  faqs,
  getWhatsAppHref,
  serviceJsonLd,
} from "@/lib/site";

const interiorFaqs = [
  faqs[3],
  faqs[0],
  faqs[4],
] as const;

export const metadata: Metadata = {
  title: "Interior Car Cleaning in Manjeri",
  description:
    "Interior car cleaning in Manjeri at Z1 Concepts, Kizhakkethala. Cabin care alongside the car wash on Manjeri-Pandikkad Road. WhatsApp to enquire.",
  alternates: { canonical: "/interior-car-cleaning-manjeri" },
};

export default function InteriorCleaningPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Interior car cleaning", path: "/interior-car-cleaning-manjeri" },
          ]),
          serviceJsonLd({
            name: "Interior car cleaning in Manjeri",
            description:
              "Interior cleaning at Z1 Concepts, Kizhakkethala, Manjeri.",
            path: "/interior-car-cleaning-manjeri",
          }),
        ]}
      />
      <PageHero
        kicker="Interior"
        title={"Interior car\ncleaning."}
        copy="Cabin cleaning at Z1 Concepts in Manjeri, listed alongside the car wash at Kizhakkethala."
        image="/images/z1/ig-june26.jpg"
        imageAlt="Finished car after studio work at Z1 Concepts in Manjeri"
      />
      <section className="border-t border-black/10 bg-z1-black py-8 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <p className="z-kicker text-z1-red">Cabin care</p>
              <h2 className="z-display mt-3">Interior cleaning in Manjeri.</h2>
              <p className="z-copy mt-4 text-black/65">
                Interior cleaning is on the public service list at Z1 Concepts.
                Pair it with a{" "}
                <Link href="/car-wash-manjeri" className="text-black underline underline-offset-4">
                  car wash in Manjeri
                </Link>{" "}
                when the outside and the cabin both need attention. Ask the
                studio what the visit should cover.
              </p>
              <p className="z-copy mt-4 text-black/65">
                The studio is on Manjeri-Pandikkad Road, near Madheena Hotel,
                Kizhakkethala. WhatsApp before you come.
              </p>
              <div className="mt-8">
                <Button
                  href={getWhatsAppHref(
                    "Hello Z1 Concepts. I would like to enquire about interior car cleaning in Manjeri.",
                  )}
                >
                  WhatsApp interior cleaning
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative min-h-[16rem] overflow-hidden sm:min-h-[22rem]">
                <Image
                  src="/images/z1/maps-shop-4.jpg"
                  alt="Vehicles in the Z1 Concepts workshop bays in Manjeri"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <Faq items={interiorFaqs} heading="Interior cleaning, answered." />
      <FinalCta
        heading="Ask about interior cleaning."
        copy="Message Z1 with the vehicle. Car wash and cabin care are in the same Manjeri studio."
        primaryHref={getWhatsAppHref(
          "Hello Z1 Concepts. I would like to enquire about interior car cleaning in Manjeri.",
        )}
        primaryLabel="WhatsApp Z1"
      />
    </>
  );
}
