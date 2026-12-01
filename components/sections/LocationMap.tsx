import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { getTelHref, getWhatsAppHref, site } from "@/lib/site";

export function LocationMap() {
  const tel = getTelHref();

  return (
    <section id="location" className="border-t border-black/10 bg-z1-charcoal py-8 sm:py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="z-kicker text-z1-red">Visit</p>
            <h2 className="z-display mt-3">Car wash near Madheena Hotel.</h2>
            <p className="z-copy mt-4 max-w-lg text-black/65">
              Z1 Concepts is a car wash in Manjeri on Manjeri-Pandikkad Road,
              Kizhakkethala, near Madheena Hotel.
            </p>
            <p className="mt-6 text-base leading-relaxed text-black">
              {site.location.fullAddress}
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.18em] text-black/45">
              Hours listed: {site.hours}
            </p>
            <div className="mt-8 flex flex-col gap-2 sm:flex-row">
              <Button href={getWhatsAppHref()} external size="md">
                WhatsApp Z1
              </Button>
              {tel ? (
                <Button href={tel} variant="outline" size="md">
                  Call {site.phone}
                </Button>
              ) : null}
              <Button href={site.mapsSearchUrl} external variant="outline" size="md">
                Directions
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative min-h-[16rem] overflow-hidden border border-black/15 sm:min-h-[22rem]">
              <iframe
                title="Z1 Concepts on Google Maps, Manjeri"
                src={site.mapsEmbedUrl}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
