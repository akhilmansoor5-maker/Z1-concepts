import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { getTelHref, site } from "@/lib/site";

export function LocalSeo() {
  const tel = getTelHref();

  return (
    <section className="border-t border-black/10 bg-z1-charcoal py-8 sm:py-16">
      <Container>
        <Reveal>
          <p className="z-kicker text-z1-red">
            {site.location.region}, India
          </p>
          <h2 className="z-display mt-3 max-w-4xl lg:text-[clamp(1.9rem,4vw,2.75rem)] lg:leading-[0.95]">
            Car wash in Manjeri
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="z-copy max-w-2xl text-black/68 lg:text-lg">
                Z1 Concepts is a car wash in Manjeri for owners who want studio
                care: washing, interior cleaning, and related finish work on
                Manjeri-Pandikkad Road, Kizhakkethala.
              </p>
              <div className="relative mt-6 min-h-[14rem] overflow-hidden border border-black/15 sm:mt-8 sm:min-h-[20rem]">
                <iframe
                  title="Z1 Concepts on Google Maps, Manjeri"
                  src={site.mapsEmbedUrl}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            <div className="border-t border-black/15 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="text-sm uppercase tracking-[0.2em] text-black/45">Location</p>
              <p className="mt-3 text-xl leading-relaxed text-black">{site.location.fullAddress}</p>
              <p className="mt-8 text-sm uppercase tracking-[0.2em] text-black/45">Phone</p>
              {tel ? (
                <a
                  href={tel}
                  className="mt-3 inline-flex min-h-12 items-center text-xl text-black transition-colors hover:text-z1-red"
                >
                  {site.phone}
                </a>
              ) : (
                <p className="mt-3 text-xl text-black">{site.phone}</p>
              )}
              <p className="mt-8 text-sm uppercase tracking-[0.2em] text-black/45">Hours</p>
              <p className="mt-3 text-xl text-black">{site.hours}</p>
              <p className="mt-8 text-sm uppercase tracking-[0.2em] text-black/45">Instagram</p>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-12 items-center break-all text-xl text-black transition-colors hover:text-z1-red"
              >
                {site.instagram.handle}
              </a>
              <a
                href={site.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center text-sm uppercase tracking-[0.18em] text-z1-red hover:text-black"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
