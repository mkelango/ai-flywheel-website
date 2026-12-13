import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, Container, SmartLink } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { DemoBand, PageHero, SectionHead } from "@/components/blocks";
import { PricingEstimator } from "@/components/PricingEstimator";
import { PriceBook, Tag, WaysToPay } from "@/components/ecosystem";
import { PROGRAMMES, band } from "@/lib/data";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/pricing");

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "Pricing" }]}
        eyebrow="Pricing and ways to pay"
        title="AI curriculum price per student, per year."
        intro="Start at ₹2,000–3,000 per student a year for Classes 1–5. Teacher C1 is free and C2 is included. Indicative rupee bands, excl. GST; your school is quoted after a demo."
        updated
        actions={
          <>
            <Button href="#estimate">Estimate your year</Button>
            <Button href="#pay" variant="secondary">
              Five ways to pay
            </Button>
          </>
        }
      />

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMMES.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06} className="h-full">
                <SmartLink href={`/programmes/${p.slug}`} className="card card-hover flex h-full flex-col overflow-hidden">
                  <span className="block p-6" style={{ background: p.tint }}>
                    <span className="block font-display text-xl font-semibold text-ink">{p.short}</span>
                    <span className="block text-ink-2">{p.classes}</span>
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="font-display text-2xl font-semibold text-ink">{band(p.price)}</span>
                    <span className="text-sm text-muted">per student a year</span>
                    <span className="mt-4 text-[0.95rem] text-ink-2">{p.time}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-ink">
                      See the programme <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </SmartLink>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Tag>Indicative</Tag> Curriculum licence per student a year, excl. GST. Kits, teacher certification, the termly report and events included.
          </p>
        </Container>
      </section>

      <section id="price-book" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container className="max-w-4xl">
          <SectionHead eyebrow="Everything, priced" title="Curriculum, teachers, labs and credentials." line="One table, so nothing surprises your finance committee." />
          <PriceBook />
        </Container>
      </section>

      <section id="pay" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="Five ways to pay" title="Pay the way your school budgets." line="A yearly licence, a one-time build, a yearly service fee, or a state or CSR programme." />
          <WaysToPay />
        </Container>
      </section>

      <section id="estimate" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="Estimator" title="Estimate your year." line="Pick your class bands, student numbers and a lab. Nothing is sent." />
          <PricingEstimator />
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/pricing"]} />
      <RelatedLinks
        links={[
          { href: "/partnership", label: "School Flywheel Partnership" },
          { href: "/lab", label: "The school lab ladder" },
          { href: "/pilot", label: "AI pilot programme for schools" },
          { href: "/mission/csr", label: "CSR funding for AI education" },
        ]}
      />
      <DemoBand title="Get a quote for your school." line="After a 45-minute demo, on site or online." />
    </>
  );
}
