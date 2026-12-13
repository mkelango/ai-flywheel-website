import type { Metadata } from "next";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTable } from "@/components/ecosystem/EcoTable";
import { pageMeta } from "@/lib/seo";
import { COMPACT, GO_LIVE, SIGNATORIES } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/compact");

export default function CompactPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust & Trade · The Flywheel Compact"
        title="What both sides commit to. Live in 90 days."
        intro="Most contracts list what the vendor supplies. The Compact lists what both sides will do, because the usual failure is not the equipment. It is a period that never reached the timetable."
        crumbs={ecoCrumbs("The Flywheel Compact")}
        aside={
          <div className="rounded-[var(--radius-card)] bg-inverse p-6 text-inverse-ink">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-inverse-ink/60">Never delegated</p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug">The credential is awarded by AI Flywheel alone.</p>
            <p className="mt-3 text-sm text-inverse-ink/70">Our partner is paid in full at G6, when the first credentials are issued, not when the kit arrives.</p>
          </div>
        }
      >
        <Button href="#go-live">See the 90-day go-live</Button>
      </PageHero>
      <EcoNav active="/ecosystem/compact" />

      <Section id="commitments" eyebrow="Six mutual commitments" title="You commit. We commit." className="scroll-mt-20">
        <EcoTable
          caption="The six mutual commitments of the Flywheel Compact"
          columns={["#", "The institution commits to", "We and our partner commit to"]}
          rows={COMPACT.map((c, i) => [<span key="n" className="font-mono text-sm text-muted">0{i + 1}</span>, c.you, c.us])}
        />
      </Section>

      <Section id="go-live" eyebrow="The 90-day go-live · six gates" title="G1 Readiness to G6 Live." intro="Some steps overlap; no gate is skipped. Live means the first credentials are issued." className="scroll-mt-20 border-t border-line">
        <ol className="space-y-3">
          {GO_LIVE.map((g) => (
            <li key={g.gate} className="card relative grid gap-3 p-5 md:grid-cols-[4.5rem_2.5rem_1fr_1fr] md:items-start md:gap-5">
              <span className="font-mono text-xs text-muted md:pt-1.5">Days {g.days}</span>
              <span className="relative z-10 grid size-10 place-items-center rounded-full bg-agentic font-mono text-xs font-semibold text-ink">{g.gate}</span>
              <p className="text-sm text-ink-2">{g.what}</p>
              <div className="text-sm">
                <p className="font-semibold text-ink">
                  {g.gate} · {g.name}
                </p>
                <p className="text-muted">{g.pass}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="signatures" eyebrow="Who signs what" title="Four documents, clear owners." className="scroll-mt-20 border-t border-line">
        <EcoTable caption="Who signs each document" columns={["Document", "Signed by"]} rows={SIGNATORIES.map((s) => [s.doc, s.who])} />
      </Section>

      <CtaBand eyebrow="Ready to start" title="Begin with a free Flywheel Check." line="Then a demo lesson, a one-term pilot, and the Compact.">
        <Button href="/check">Take the Check</Button>
        <Button href="/contact?tag=partners" variant="secondary">
          Talk to us
        </Button>
      </CtaBand>
    </>
  );
}
