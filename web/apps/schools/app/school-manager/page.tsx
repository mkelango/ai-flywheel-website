import type { Metadata } from "next";
import { Boxes, ClipboardList, Eye, FileCheck2, Gauge, RefreshCw, UserCog, Users } from "lucide-react";
import { Button, Container } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { DemoBand, PageHero, SectionHead } from "@/components/blocks";
import { LabArt } from "@/components/art";
import { SafetyLine, StatusPill } from "@/components/ecosystem";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { MANAGER_FEATURES, WHEN } from "@/lib/ecosystem";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/school-manager");

const ICONS = [Users, UserCog, FileCheck2, Boxes, RefreshCw, Gauge, Eye, ClipboardList];
const TINTS = ["#DCEBFB", "#FFE39A", "#D3EEEC", "#FBDDEA"];

export default function SchoolManagerPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "School Manager" }]}
        eyebrow="School Manager · for principals and IT"
        title="See every class. Set every limit. Sign off with confidence."
        intro="School Manager is the console for principals and IT coordinators: rosters, consent, kit setup, AI budgets and a classroom view, for Classes 1–12."
        actions={
          <>
            <Button href="/demo">Book a demo</Button>
            <Button href="#features" variant="secondary">
              What it does
            </Button>
          </>
        }
        art={
          <div className="relative">
            <LabArt className="mx-auto w-full max-w-md" />
            <div className="mt-4 flex justify-center">
              <StatusPill status={WHEN.manager} />
            </div>
          </div>
        }
      />

      <section id="features" className="scroll-mt-24 pb-16 md:pb-24">
        <Container>
          <SectionHead eyebrow="What it does" title="Everything IT needs to say yes." line="No school can hand 400 children unsupervised AI accounts. School Manager is how you don’t have to." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MANAGER_FEATURES.map((f, i) => {
              const I = ICONS[i];
              return (
                <li key={f.title}>
                  <Reveal delay={i * 0.04} className="card h-full p-6">
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl text-ink" style={{ background: TINTS[i % TINTS.length] }}>
                      <I className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">{f.title}</h3>
                    <p className="mt-1 text-[0.95rem] text-muted">{f.line}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <SafetyLine className="mt-6" />
        </Container>
      </section>

      <section className="bg-inverse py-16 text-inverse-ink md:py-20">
        <Container className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow mb-3 !text-inverse-ink/70">Per-class AI budgets</p>
            <h2 className="font-display text-3xl font-semibold leading-tight md:text-[2.4rem]">What will AI cost us next year? A number you set.</h2>
            <p className="mt-4 text-lg opacity-80">The principal sets how much AI each class can use. Classes 6–12 work inside it; at the cap, it stops. No surprise bill.</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white/[0.06] p-6 ring-1 ring-white/10">
            <p className="font-mono text-xs uppercase tracking-widest opacity-70">Example · Illustrative</p>
            <ul className="mt-4 space-y-3">
              {[
                ["Class 6A", 40],
                ["Class 8B", 65],
                ["Class 11 Builders Club", 90],
              ].map(([c, pct]) => (
                <li key={c as string}>
                  <div className="flex justify-between text-sm">
                    <span>{c}</span>
                    <span className="opacity-75">{pct}% of budget used</span>
                  </div>
                  <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/school-manager"]} eyebrow="Questions IT coordinators ask" />
      <RelatedLinks
        links={[
          { href: "/lab", label: "The school lab ladder" },
          { href: "/trust", label: "Trust centre" },
          { href: "/compact", label: "The 90-day go-live" },
        ]}
      />
      <DemoBand title="See School Manager on a call." line="We walk your IT coordinator through rosters, consent and budgets." />
    </>
  );
}
