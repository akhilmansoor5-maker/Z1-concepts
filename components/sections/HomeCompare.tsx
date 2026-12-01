import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

export function HomeCompare() {
  return (
    <section className="border-t border-black/10 bg-z1-black py-8 sm:py-16">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="z-kicker text-z1-red">In the bay</p>
            <h2 className="z-display mt-3">Wash in progress, then finished.</h2>
            <p className="z-copy mt-4 max-w-lg text-black/60">
              Studio photographs from Z1: a car under foam, then a finished
              vehicle after work at the Manjeri bay. These are not a matched
              pair of the same car.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <BeforeAfterSlider
              beforeSrc="/images/z1/ig-july06.jpg"
              afterSrc="/images/z1/ig-july08.jpg"
              beforeAlt="Orange Suzuki Swift under foam during a wash at Z1 Concepts in Manjeri"
              afterAlt="Finished vehicle after studio work at Z1 Concepts, Manjeri"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
