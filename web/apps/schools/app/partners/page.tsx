import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, CalendarClock, MapPin, Tent, Wrench } from "lucide-react";
import { Button, Container } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { siteHref } from "@flywheel/ui/sites";
import { DemoBand, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { StatusPill } from "@/components/ecosystem";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { PAID_PROMISE, WHEN } from "@/lib/ecosystem";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/partners");

const DOES = [
  { I: Wrench, t: "Sets up and supports", l: "Surveys your room, fits the lab, installs the Edge and kits, and answers when something breaks." },
  { I: CalendarClock, t: "Trains your teachers", l: "Runs C2 training on site, with coaching in class, for every band you teach." },
  { I: BadgeCheck, t: "Never awards a level", l: "Every level is issued by AI Flywheel, so a C2 means the same in every school." },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "Find a partner" }]}
        eyebrow="Flywheel partners"
        title="Find a Flywheel partner for your school."
        intro="An authorised partner near you fits the lab, trains your teachers and supports you, under the Flywheel Compact. We stay accountable for the curriculum and every level."
        actions={
          <>
            <Button href="/demo">Talk to us now</Button>
            <Button href={siteHref("flywheel", "/partner-program")} variant="secondary">
              Become a partner <ArrowRight className="size-4" aria-hidden />
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="workshop"
            alt="A presenter speaking to a room of adults at a workshop"
            chip={<StatusPill status={WHEN.partners} className="!bg-transparent !p-0 !ring-0" />}
            card={
              <>
                <FloatEyebrow>Our promise to schools</FloatEyebrow>
                <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink">{PAID_PROMISE}</p>
              </>
            }
          />
        }
      />

      <section id="find" className="scroll-mt-24 pb-16 md:pb-24">
        <Container>
          <div className="rounded-[32px] border-2 border-dashed border-line bg-surface p-8 text-center md:p-12">
            <MapPin className="mx-auto size-10 text-ink" aria-hidden />
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink md:text-3xl">No partners listed yet.</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg text-muted">The first authorised partners will be listed here from February 2027. Until then, we work with your school directly, from the demo lesson to the go-live.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button href="/demo">Book a school demo</Button>
              <Button href="/contact?topic=school" variant="secondary">
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface-2/60 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="What a partner does" title="Local hands. One standard." />
          <div className="grid gap-4 md:grid-cols-3">
            {DOES.map(({ I, t, l }, i) => (
              <Reveal key={t} delay={i * 0.06} className="card h-full p-6">
                <I className="size-7 text-ink" aria-hidden />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{t}</h3>
                <p className="mt-1 text-muted">{l}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-inverse p-8 text-inverse-ink">
            <BadgeCheck className="size-7 text-highlight" aria-hidden />
            <h2 className="mt-4 font-display text-2xl font-semibold">Become a Flywheel partner</h2>
            <p className="mt-2 opacity-80">For companies that install, train and support schools. Partners are certified and recertified each year on how well their schools do.</p>
            <Button href={siteHref("flywheel", "/partner-program")} variant="accent" className="mt-6">
              The partner programme <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
          <div className="card p-8">
            <Tent className="size-7 text-ink" aria-hidden />
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">Host a Kids camp</h2>
            <p className="mt-2 text-muted">Run AI Flywheel Kids camps for Classes 3–8 at your school or centre. We bring the training and the kit.</p>
            <Button href="/kids/host" variant="secondary" className="mt-6">
              Host a camp <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/partners"]} eyebrow="Questions schools ask" />
      <RelatedLinks
        links={[
          { href: "/compact", label: "The Flywheel Compact" },
          { href: "/ecosystem", label: "Everything your school needs, from one partner" },
          { href: "/kids/host", label: "Host a Kids AI camp at your school" },
        ]}
      />
      <DemoBand />
    </>
  );
}
