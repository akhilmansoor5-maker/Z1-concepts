import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

type FaqProps = {
  items: readonly { question: string; answer: string }[];
  heading?: string;
};

export function Faq({ items, heading = "Car wash in Manjeri, answered." }: FaqProps) {
  return (
    <section className="border-t border-black/10 bg-z1-black py-8 sm:py-16">
      <Container>
        <Reveal>
          <p className="z-kicker text-z1-red">Questions</p>
          <h2 className="z-display mt-3 max-w-2xl">{heading}</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {items.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.04}>
              <article className="py-5">
                <h3 className="font-display text-xl uppercase tracking-tight text-black">
                  {item.question}
                </h3>
                <p className="z-copy mt-2 max-w-3xl text-black/60">{item.answer}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
