import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Handshake, UserCheck } from "lucide-react";
import { Button, Container, SmartLink } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { siteHref } from "@flywheel/ui/sites";
import { DemoBand, IconTile, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { MotionList, PlaneGrid, StatusPill } from "@/components/ecosystem";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { END_TO_END, PAID_PROMISE } from "@/lib/ecosystem";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/ecosystem");

const TINTS = ["#FFE39A", "#DCEBFB", "#D3EEEC", "#FDEBC8", "#FBDDEA", "#E3E6F6"];

const PARTNER_POINTS = [
  { I: UserCheck, t: "A named owner on each side", l: "Your owner, a named partner engineer near you and one AI Flywheel contact." },
  { I: BadgeCheck, t: "We award every level ourselves", l: "A partner teaches and installs. Only AI Flywheel issues a level, so it means the same in every school." },
  { I: Handshake, t: "Paid on results, not boxes", l: PAID_PROMISE },
];

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "Ecosystem" }]}
        eyebrow="AI Flywheel Education Ecosystem"
        title="Everything your school needs, from one partner."
        intro="Curriculum for Classes 1–12, a lab, certified teachers, safety, reporting and a way to pay, from one accountable local partner."
        updated
        actions={
          <>
            <Button href="/demo">Book a school demo</Button>
            <Button href="#planes" variant="secondary">
              See what’s included
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="overheadDesks"
            alt="Hands at work on desks seen from above, with notebooks and laptops"
            chip="Classes 1–12"
            card={
              <>
                <FloatEyebrow>One partnership</FloatEyebrow>
                <p className="mt-1.5 font-display text-xl font-semibold leading-snug text-ink">Twelve parts, one accountable partner.</p>
              </>
            }
          />
        }
      />

      <section id="planes" className="scroll-mt-24 pb-16 md:pb-24">
        <Container>
          <SectionHead eyebrow="Four planes, twelve layers" title="What your school gets, and when." line="Status as of December 2026. We mark what is live, what is in progress and what is coming." />
          <PlaneGrid />
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Status key">
            <li><StatusPill status="Live" /></li>
            <li><StatusPill status="In progress" /></li>
            <li><StatusPill status="Coming Apr–Jun 2027" /></li>
          </ul>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="End to end" title="What one partnership includes." line="Priced per student a year. The lab is optional and can be a yearly service fee." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {END_TO_END.map((t, i) => (
              <IconTile key={t.title} icon={t.icon} title={t.title} line={t.line} tint={TINTS[i]} delay={i * 0.05} />
            ))}
          </div>
          <SmartLink href="/pricing" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline">
            Prices and five ways to pay <ArrowRight className="size-4" aria-hidden />
          </SmartLink>
        </Container>
      </section>

      <section id="motion" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="How schools start" title="Six steps. Most start with one grade band." line="Nobody buys a Builders Lab on the first visit, and nobody should." />
          <MotionList />
        </Container>
      </section>

      <section className="bg-inverse py-16 text-inverse-ink md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow mb-3 !text-inverse-ink/70">One accountable local partner</p>
            <h2 className="font-display text-3xl font-semibold leading-tight md:text-[2.6rem]">One door for everything. One person to call.</h2>
            <p className="mt-4 text-lg opacity-80">The Flywheel Compact sets out what your school, your partner and we each commit to, and a 90-day go-live.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/compact" variant="accent">
                Read the Compact <ArrowRight className="size-4" aria-hidden />
              </Button>
              <Button href="/partners" variant="ghost" className="!text-inverse-ink hover:!bg-white/10">
                Find a partner
              </Button>
            </div>
          </div>
          <ul className="grid gap-3">
            {PARTNER_POINTS.map(({ I, t, l }, i) => (
              <li key={t}>
                <Reveal delay={i * 0.06} className="flex gap-4 rounded-[var(--radius-card)] bg-white/[0.06] p-5 ring-1 ring-white/10">
                  <I className="mt-0.5 size-6 shrink-0 text-highlight" aria-hidden />
                  <span>
                    <span className="block font-semibold">{t}</span>
                    <span className="mt-0.5 block opacity-75">{l}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/ecosystem"]} eyebrow="Questions principals ask" />
      <RelatedLinks
        links={[
          { href: "/lab", label: "The school lab ladder" },
          { href: "/school-manager", label: "School Manager for principals and IT" },
          { href: "/compact", label: "The Flywheel Compact and 90-day go-live" },
          { href: siteHref("flywheel", "/ecosystem"), label: "The full ecosystem, for colleges and states" },
        ]}
      />
      <DemoBand title="Start with a demo lesson for your own students." line="45 minutes, on site or online. No obligation." />
    </>
  );
}
