import type { Metadata } from "next";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTag, StatusChip } from "@/components/ecosystem/chips";
import { pageMeta } from "@/lib/seo";
import { MANAGER_FEATURES } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/manager");

const SAMPLE = [
  { c: "Class 6A", used: 38, state: "Live" },
  { c: "Class 7B", used: 72, state: "Locked" },
  { c: "Class 9C", used: 54, state: "Live" },
];

export default function ManagerPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 07 · Deploy, Manage & Control"
        title="School & Campus Manager."
        intro="The console that turns AI in the classroom from interesting to approved: for the principal, the teacher and the IT coordinator."
        crumbs={ecoCrumbs("School & Campus Manager")}
        aside={
          <div className="card p-5 font-mono text-[0.78rem]">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="uppercase tracking-widest text-muted">Token budgets · this week</span>
              <EcoTag>Illustrative</EcoTag>
            </div>
            <ul className="space-y-3">
              {SAMPLE.map((s) => (
                <li key={s.c}>
                  <div className="flex items-center justify-between text-ink">
                    <span>{s.c}</span>
                    <span className="text-muted">
                      {s.used}% · {s.state}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-pill bg-surface-2">
                    <div className="h-full bg-primary" style={{ width: `${s.used}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-3 text-muted">consent ledger → 412 of 418 recorded</p>
          </div>
        }
      >
        <StatusChip status={{ kind: "coming", label: "Coming Jul–Sep 2027" }} />
        <span className="text-sm text-muted">Version 1, set up by your partner at go-live.</span>
      </PageHero>
      <EcoNav active="/ecosystem/manager" />

      <Section id="features" eyebrow="What it does" title="Eight jobs, one console." className="scroll-mt-20">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MANAGER_FEATURES.map((f) => (
            <li key={f.t} className="card p-5">
              <h3 className="font-semibold text-ink">{f.t}</h3>
              <p className="mt-1.5 text-sm text-muted">{f.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="fits" eyebrow="Works with what you run" title="We never ask you to replace a system." intro="Connectors to your LMS, ERP and board portal, with LTI and SCORM where a university needs them. Data stays in India." className="scroll-mt-20 border-t border-line" />

      <CtaBand eyebrow="Child safety, built in" title="Read the trust commitments." line="No student AI accounts below Class 6. Verifiable parental consent before any data.">
        <Button href="/trust#commitments">Trust commitments</Button>
        <Button href="/ecosystem/compact" variant="secondary">
          The 90-day go-live
        </Button>
      </CtaBand>
    </>
  );
}
