import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { Button, Container } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { DemoBand, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { COMPACT, GO_LIVE, PAID_PROMISE } from "@/lib/ecosystem";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/compact");

export default function CompactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "The Flywheel Compact" }]}
        eyebrow="The Flywheel Compact"
        title="Six promises each way, and a lab live in 90 days."
        intro="Most contracts list what a vendor supplies. The Compact lists what your school, your partner and we each do, because a programme fails when the period isn’t timetabled, not when a robot is missing."
        actions={
          <>
            <Button href="#commitments">Read the six commitments</Button>
            <Button href="#go-live" variant="secondary">
              The 90-day go-live
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="appleBlocks"
            alt="An apple resting on a stack of books beside wooden alphabet blocks"
            chip="Three-way: school, partner, us"
            card={
              <>
                <FloatEyebrow>Our promise to schools</FloatEyebrow>
                <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink">{PAID_PROMISE}</p>
              </>
            }
          />
        }
      />

      <section id="commitments" className="scroll-mt-24 pb-16 md:pb-24">
        <Container>
          <SectionHead eyebrow="Six mutual commitments" title="What you commit to, and what we commit back." />
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
            <div className="hidden grid-cols-[1fr_1fr] border-b border-line bg-surface-2/70 md:grid">
              <p className="p-4 pl-6 text-sm font-semibold text-muted">Your school commits to</p>
              <p className="p-4 text-sm font-semibold text-muted">We and your partner commit to</p>
            </div>
            <ol className="divide-y divide-line">
              {COMPACT.map((c) => (
                <li key={c.n} className="grid gap-3 p-5 md:grid-cols-[1fr_1fr] md:gap-0 md:p-0">
                  <div className="md:p-5 md:pl-6">
                    <p className="flex items-baseline gap-3 font-display text-lg font-semibold text-ink">
                      <span className="font-mono text-xs text-muted">{c.n}</span> {c.title}
                    </p>
                    <p className="mt-1 text-ink-2">
                      <span className="font-semibold text-ink md:hidden">You: </span>
                      {c.school}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-highlight/40 p-4 md:rounded-none md:p-5">
                    <p className="text-ink-2">
                      <span className="font-semibold text-ink md:hidden">We: </span>
                      {c.us}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-4 text-muted">Signed by your school, your partner and AI Flywheel. Only AI Flywheel issues levels and credentials; that is never handed to anyone else.</p>
        </Container>
      </section>

      <section id="go-live" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="The 90-day go-live" title="Six gates, G1 to G6." line="Each gate has a test. If it isn’t passed, the next step waits." />
          <ol className="relative space-y-3 border-l-2 border-dashed border-line pl-6">
            {GO_LIVE.map((g, i) => (
              <li key={g.days} className="relative">
                <span className="absolute -left-[33px] top-5 size-4 rounded-full border-4 border-bg bg-accent" aria-hidden />
                <Reveal delay={i * 0.04} className="card grid gap-3 p-5 md:grid-cols-[9rem_1fr_1fr] md:gap-6">
                  <div>
                    <p className="font-mono text-sm text-muted">{g.days}</p>
                    <p className="mt-1 font-display text-lg font-semibold text-ink">
                      {g.gate && <span className="mr-1.5 rounded-md bg-ink px-1.5 py-0.5 font-mono text-xs text-inverse-ink">{g.gate}</span>}
                      {g.name}
                    </p>
                  </div>
                  <p className="text-ink-2">{g.what}</p>
                  {g.pass && (
                    <p className="flex gap-2 text-ink">
                      <BadgeCheck className="mt-0.5 size-5 shrink-0 text-physical" aria-hidden />
                      <span>
                        <span className="sr-only">To pass: </span>
                        {g.pass}
                      </span>
                    </p>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="rounded-[32px] bg-inverse px-6 py-12 text-center text-inverse-ink md:px-12">
            <p className="eyebrow mb-3 !text-inverse-ink/70">Our promise to your school</p>
            <p className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight md:text-[2.4rem]">{PAID_PROMISE}</p>
            <p className="mx-auto mt-4 max-w-xl text-lg opacity-80">So your partner cares that your teachers are certified and your students reach a level, not just that the lab is fitted.</p>
          </div>
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/compact"]} eyebrow="Questions principals ask" />
      <RelatedLinks
        links={[
          { href: "/ecosystem", label: "Everything your school needs, from one partner" },
          { href: "/partners", label: "Find a Flywheel partner" },
          { href: "/lab", label: "The school lab ladder" },
          { href: "/teachers/flywheel", label: "Flywheel Certified Educator" },
        ]}
      />
      <DemoBand title="Read the Compact with your team." line="We walk your principal and owner through it after a demo lesson." />
    </>
  );
}
