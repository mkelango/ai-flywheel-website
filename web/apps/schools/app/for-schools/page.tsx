import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, Container, SmartLink } from "@flywheel/ui/components/primitives";
import { DemoBand, IconTile, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { SchoolStepper } from "@/components/SchoolStepper";
import { OnePartnerBand, Tag, TermlyReport } from "@/components/ecosystem";
import { PARTNERSHIP } from "@/lib/data";
import { TYPICAL_SCHOOL } from "@/lib/ecosystem";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/for-schools");

const TINTS = ["#FFE39A", "#DCEBFB", "#D3EEEC", "#FDEBC8", "#FBDDEA", "#E3E6F6"];

export default function ForSchoolsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools" }]}
        eyebrow="For correspondents and principals"
        title="An AI programme for schools: start small, grow class by class."
        intro="Begin with a free check and a demo lesson for your own students. Pilot one grade band for a term, then grow into a partnership, a lab and Flywheel Day."
        actions={
          <>
            <Button href="/demo">Book a school demo</Button>
            <Button href="/check" variant="secondary">
              Take the School Flywheel Check
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="boardroom"
            alt="Instructor presenting to professionals at laptops around a boardroom table"
            chip="Six steps"
            card={
              <>
                <FloatEyebrow>Most schools begin with</FloatEyebrow>
                <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-ink">One grade band, for one term.</p>
              </>
            }
          />
        }
      />

      <section id="journey" className="scroll-mt-24 pb-16 md:pb-24">
        <Container>
          <SchoolStepper />
        </Container>
      </section>

      <OnePartnerBand />

      <section id="partnership" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="School Flywheel Partnership" title="What a partnership includes." line="One annual partnership for Classes 1–12, priced per student." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERSHIP.map((t, i) => (
              <IconTile key={t.title} icon={t.icon} title={t.title} line={t.line} tint={TINTS[i]} delay={i * 0.05} />
            ))}
          </div>
        </Container>
      </section>

      <section id="report" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead eyebrow="The termly report" title="Not attendance. What each class can do." line="By class, level and stage. It goes to your board, your parents and your next admissions brochure." className="!mb-6" />
            <SmartLink href="/partnership" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline">
              What else the partnership includes <ArrowRight className="size-4" aria-hidden />
            </SmartLink>
          </div>
          <TermlyReport />
        </Container>
      </section>

      <section id="pricing" className="scroll-mt-24 py-16 md:py-20">
        <Container>
          <div className="card flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <p className="flex items-center gap-2">
                <span className="eyebrow">Pricing</span> <Tag>Indicative</Tag>
              </p>
              <p className="mt-2 font-display text-2xl font-semibold text-ink md:text-3xl">From ₹2,000–3,000 per student a year.</p>
              <p className="mt-1 text-muted">{TYPICAL_SCHOOL} Excl. GST.</p>
            </div>
            <Button href="/pricing" variant="secondary" className="shrink-0">
              Prices and ways to pay <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/for-schools"]} title="Five honest answers" eyebrow="What principals ask us" />
      <RelatedLinks
        links={[
          { href: "/ecosystem", label: "Everything your school needs, from one partner" },
          { href: "/lab", label: "The school lab ladder" },
          { href: "/compact", label: "The Flywheel Compact" },
          { href: "/school-manager", label: "School Manager" },
          { href: "/teachers", label: "AI training for teachers" },
        ]}
      />
      <DemoBand title="Pilot one grade band next term." line="One term, one band, every teacher free to reach C1." />
    </>
  );
}
