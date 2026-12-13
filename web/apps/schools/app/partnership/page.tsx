import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, Container } from "@flywheel/ui/components/primitives";
import { DemoBand, IconTile, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { MotionList, OnePartnerBand, TermlyReport } from "@/components/ecosystem";
import { INCLUDED } from "@/lib/offer";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/partnership");

const TINTS = ["#FFE39A", "#DCEBFB", "#D3EEEC", "#FDEBC8", "#FBDDEA", "#E3E6F6"];

export default function PartnershipPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Partnership" }]}
        eyebrow="School Flywheel Partnership"
        title="The School Flywheel Partnership: everything, in one."
        intro="The School Flywheel Partnership is one annual partnership for Classes 1–12, priced per student a year."
        actions={
          <>
            <Button href="/pricing">
              See pricing per student <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href="/pilot" variant="secondary">
              Start with a pilot
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="team"
            alt="Four colleagues smiling at a laptop screen together"
            chip="Classes 1–12"
            card={
              <>
                <FloatEyebrow>One annual partnership</FloatEyebrow>
                <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-ink">Priced per student, a year.</p>
              </>
            }
          />
        }
      />

      <section className="pb-16 md:pb-24">
        <Container>
          <h2 className="sr-only">What the partnership includes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((t, i) => (
              <IconTile key={t.title} icon={t.icon} title={t.title} line={t.line} tint={TINTS[i]} delay={i * 0.05} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="The termly report" title="Progress you can show your board and parents." line="By class, level (C1–C3) and stage. Never a ranking of children." className="!mb-0" />
          <TermlyReport />
        </Container>
      </section>

      <OnePartnerBand dark />

      <section className="py-16 md:py-24">
        <Container>
          <h2 className="mb-8 font-display text-2xl font-semibold text-ink md:text-3xl">Where the partnership sits: step 4 of 6.</h2>
          <MotionList current={4} />
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/partnership"]} />
      <RelatedLinks
        links={[
          { href: "/pricing", label: "AI curriculum price per student" },
          { href: "/teachers/flywheel", label: "Flywheel Certified Educator C1–C3" },
          { href: "/compact", label: "The Flywheel Compact" },
          { href: "/events", label: "Flywheel Day and the inter-school AI challenge" },
          { href: "/lab", label: "The school lab ladder" },
        ]}
      />
      <DemoBand title="See what a partnership looks like for your school." line="We bring the curriculum map, a sample kit and a price estimate." />
    </>
  );
}
