import Link from "next/link";
import Image from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { getWhatsAppHref } from "@/lib/site";

const items = [
  {
    name: "Car wash",
    href: "/car-wash-manjeri",
    copy: "Exterior washing at the Manjeri bays, including foam wash.",
    image: "/images/seo/z1-concepts-car-wash-manjeri.webp",
    imageAlt: "Cars being washed in the Z1 Concepts bays in Manjeri",
  },
  {
    name: "Interior cleaning",
    href: "/interior-car-cleaning-manjeri",
    copy: "Cabin cleaning as listed in the public service range.",
    image: "/images/z1/ig-june26.jpg",
    imageAlt: "Finished vehicle after studio work at Z1 Concepts",
  },
  {
    name: "Studio range",
    href: "/services",
    copy: "Polishing, coatings and related finishing at the same address.",
    image: "/images/z1/ig-tagged.jpg",
    imageAlt: "Red BMW being washed at the Z1 Concepts studio",
  },
] as const;

export function WashServices() {
  return (
    <section id="car-wash" className="border-t border-black/10 bg-z1-black py-8 sm:py-16">
      <Container>
        <Reveal>
          <p className="z-kicker text-z1-red">Car washing services</p>
          <h2 className="z-display mt-3 max-w-2xl">Car cleaning in Manjeri.</h2>
          <p className="z-copy mt-4 max-w-xl text-black/60">
            Foam wash and interior cleaning at Kizhakkethala. Protection and
            styling sit in the same studio if the car needs more than a wash.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.href} delay={index * 0.05}>
              <Link
                href={item.href}
                className="group block overflow-hidden border border-black/15 bg-z1-charcoal"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-2xl uppercase tracking-tight text-black">
                    {item.name}
                  </h3>
                  <p className="z-copy mt-2 text-black/55">{item.copy}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-6">
          <Button
            href={getWhatsAppHref(
              "Hello Z1 Concepts. I would like to book a car wash in Manjeri.",
            )}
            variant="outline"
            size="md"
          >
            WhatsApp a wash
          </Button>
        </div>
      </Container>
    </section>
  );
}
