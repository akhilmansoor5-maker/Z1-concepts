import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

const reasons = [
  {
    title: "A studio on Pandikkad Road",
    copy: "The car wash is in Kizhakkethala, Manjeri, near Madheena Hotel — not a pop-up bay.",
  },
  {
    title: "Wash, then more if needed",
    copy: "Foam wash and interior cleaning first. PPF, coatings and wrapping are in the same building when you ask for them.",
  },
  {
    title: "Book on WhatsApp",
    copy: "Message the studio with the vehicle. Call the listed number if you prefer to speak.",
  },
  {
    title: "Public Google reviews",
    copy: "Customers have left Google reviews for washing and related work at Z1. Read them on the listing before you visit.",
  },
] as const;

export function WhyChoose() {
  return (
    <section className="border-t border-black/10 bg-z1-charcoal py-8 sm:py-16">
      <Container>
        <Reveal>
          <p className="z-kicker text-z1-red">Why Z1</p>
          <h2 className="z-display mt-3 max-w-2xl">Why choose this car wash.</h2>
        </Reveal>
        <div className="mt-8 grid gap-px bg-black/10 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 0.04} className="bg-z1-charcoal p-5 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-z1-red">
                0{index + 1}
              </p>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-tight text-black">
                {reason.title}
              </h3>
              <p className="z-copy mt-3 text-black/55">{reason.copy}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
