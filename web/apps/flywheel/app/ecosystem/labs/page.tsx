import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { QuickAnswers } from "@/components/QuickAnswers";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTag, StatusChip } from "@/components/ecosystem/chips";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";
import { CAMPUS_LABS, COMMISSIONING_RULE, INDICATIVE_NOTE, LAB_LADDER } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/labs");

export default function LabsPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 05 · Labs & Spaces"
        title="A lab ladder, from a classroom corner to a state centre."
        intro="Five rungs, each a complete product: a layout, a bill of materials, a power and safety plan, and a named teacher-certification requirement."
        crumbs={ecoCrumbs("Labs")}
        aside={
          <div className="rounded-[var(--radius-card)] bg-inverse p-6 text-inverse-ink">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-inverse-ink/60">The rule we do not bend</p>
            <p className="mt-3 font-display text-2xl font-semibold leading-snug">{COMMISSIONING_RULE}</p>
            <p className="mt-3 text-sm text-inverse-ink/70">A lab without certified teachers is not an incomplete delivery. It is not a delivery.</p>
          </div>
        }
      >
        <StatusChip status={{ kind: "coming", label: "Coming Jan–Mar 2027" }} />
        <span className="text-sm text-muted">Specification sheets, published openly.</span>
      </PageHero>
      <EcoNav active="/ecosystem/labs" />

      <Section id="ladder" eyebrow="The ladder · five rungs" title="Start small. Climb when the results make the case." className="scroll-mt-20">
        <ol className="space-y-4">
          {LAB_LADDER.map((r, i) => (
            <li key={r.name} className="card grid gap-5 p-5 md:p-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-muted">Rung {i + 1}</span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{r.name}</h3>
                {r.tiers && <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-wider text-ink-2">{r.tiers}</p>}
                <p className="mt-2 text-sm text-muted">{r.for}</p>
                <div className="mt-3">
                  <StatusChip status={r.status} />
                </div>
                {r.href && (
                  <Link href={r.href} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink hover:text-primary-hover">
                    Compare Campus Labs <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
              <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:col-span-8">
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">Footprint</dt>
                  <dd className="mt-0.5 text-ink-2">{r.footprint}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">Certifies learners to</dt>
                  <dd className="mt-0.5 text-ink-2">{r.certifies}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">What is inside</dt>
                  <dd className="mt-0.5 text-ink-2">{r.inside}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">Teachers certified first</dt>
                  <dd className="mt-0.5 text-ink-2">{r.teachers}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    Build · Lab-as-a-Service a year <EcoTag>Indicative</EcoTag>
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink">
                    {r.build} · {r.laas}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted">
          {INDICATIVE_NOTE} Lab-as-a-Service is the annual all-inclusive fee over a five-year term: kit, refresh, curriculum, teacher certification, support and reporting.
        </p>
      </Section>

      <Section id="campus" eyebrow="Campus Studio Labs · one per stage" title="Agentic opens first." intro="Placement pressure is highest there. Model and Generative follow; Robotic comes last." className="scroll-mt-20 border-t border-line">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPUS_LABS.map((l) => (
            <li key={l.name}>
              <Link href={l.href} className="card card-hover group flex h-full flex-col overflow-hidden">
                <span className="h-1.5" style={{ background: l.color }} aria-hidden />
                <span className="flex flex-1 flex-col p-5">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">{l.stage}</span>
                    {l.note && <span className="rounded-pill bg-surface-2 px-2 py-0.5 text-[0.7rem] font-medium text-ink">{l.note}</span>}
                  </span>
                  <span className="mt-2 font-display text-xl font-semibold text-ink">{l.name}</span>
                  <span className="mt-1 text-xs text-muted">{l.area}</span>
                  <span className="mt-3 text-sm text-ink-2">{l.kit}</span>
                  <span className="mt-auto pt-4 text-sm font-semibold text-ink">{l.price}</span>
                  <span className="text-[0.7rem] text-muted">Build · LaaS, indicative, excl. GST</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section id="open-specs" className="scroll-mt-20 border-t border-line py-16 md:py-20">
        <div className="container-site grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-3">Specifications published openly</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">Write your tender against our sheet.</h2>
            <p className="mt-3 text-muted">Layout, bill of materials, power, safety and commissioning checklist for every rung, public from January–March 2027.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Button href="/contact?tag=partners">Ask for a lab quote</Button>
            <Button href="/ecosystem/funding" variant="secondary">
              How to pay
            </Button>
          </div>
        </div>
      </section>

      <QuickAnswers {...ANSWERS["/ecosystem/labs"]} />
    </>
  );
}
