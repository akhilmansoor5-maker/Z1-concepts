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

const washFaqs = [
  faqs[1],
  faqs[2],
  faqs[4],
] as const;

export const metadata: Metadata = {
  title: "Car Wash in Manjeri",
  description:
    "Car washing services in Manjeri at Z1 Concepts, Kizhakkethala. Foam wash and exterior cleaning on Manjeri-Pandikkad Road. WhatsApp to book.",
  alternates: { canonical: "/car-wash-manjeri" },
};

export default function CarWashManjeriPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Car wash in Manjeri", path: "/car-wash-manjeri" },
          ]),
          serviceJsonLd({
            name: "Car wash in Manjeri",
            description:
              "Car washing and foam wash at Z1 Concepts, Kizhakkethala, Manjeri.",
            path: "/car-wash-manjeri",
          }),
        ]}
      />
      <PageHero
        kicker="Car wash"
        title={"Car wash\nin Manjeri."}
        copy="Professional car washing at Z1 Concepts, Kizhakkethala — foam wash and exterior cleaning in the studio bays on Manjeri-Pandikkad Road."
        image="/images/seo/z1-concepts-car-wash-manjeri.webp"
        imageAlt="Cars in the wash bays at Z1 Concepts, a car wash in Manjeri"
      />
      <section className="border-t border-black/10 bg-z1-black py-8 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <p className="z-kicker text-z1-red">The wash</p>
              <h2 className="z-display mt-3">Foam wash in the bay.</h2>
              <p className="z-copy mt-4 text-black/65">
                Z1 Concepts is a car wash in Manjeri. Exterior washing, including
                foam wash, is listed in the public service range. The work happens
                in the studio bays on Manjeri-Pandikkad Road, near Madheena Hotel.
              </p>
              <p className="z-copy mt-4 text-black/65">
                Bring the car in for a wash, or ask about{" "}
                <Link href="/interior-car-cleaning-manjeri" className="text-black underline underline-offset-4">
                  interior cleaning
                </Link>{" "}
                in the same visit. Protection and styling are available at the
                studio if you need more than car cleaning.
              </p>
              <ul className="mt-6 space-y-2 text-sm uppercase tracking-[0.16em] text-black/70">
                <li>Exterior car cleaning</li>
                <li>Foam wash</li>
                <li>Studio bays in Kizhakkethala</li>
              </ul>
              <div className="mt-8">
                <Button
                  href={getWhatsAppHref(
                    "Hello Z1 Concepts. I would like to book a car wash in Manjeri.",
                  )}
                >
                  WhatsApp a car wash
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative min-h-[16rem] overflow-hidden sm:min-h-[22rem]">
                <Image
                  src="/images/seo/z1-concepts-foam-wash.webp"
                  alt="Land Rover under foam wash at Z1 Concepts in Manjeri"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <Faq items={washFaqs} />
      <FinalCta
        heading="Book a car wash in Manjeri."
        copy="WhatsApp Z1 with the vehicle. The studio is on Manjeri-Pandikkad Road, Kizhakkethala."
        image="/images/seo/z1-concepts-car-wash-manjeri.webp"
        imageAlt="Z1 Concepts wash bays in Manjeri"
        primaryHref={getWhatsAppHref(
          "Hello Z1 Concepts. I would like to book a car wash in Manjeri.",
        )}
        primaryLabel="WhatsApp Z1"
      />
    </>
  );
}
