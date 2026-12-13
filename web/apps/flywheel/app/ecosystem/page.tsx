import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button, Section, SmartLink } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { QuickAnswers } from "@/components/QuickAnswers";
import { EcoNav } from "@/components/ecosystem/EcoNav";
import { LayerMap } from "@/components/ecosystem/LayerMap";
import { StatusDot, StatusKey } from "@/components/ecosystem/chips";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";
import { AUDIENCES, ECO_HONESTY, JOIN_STEPS, LAYERS, PLANES, type EcoStatusKind } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem");

const COUNTS: { kind: EcoStatusKind; label: string }[] = [
  { kind: "live", label: "Live" },
  { kind: "partial", label: "Partial / in progress" },
  { kind: "coming", label: "Coming, dated" },
];

const PROMISE = [
  "The credential is awarded by AI Flywheel alone.",
  "No lab is commissioned until its teachers are certified.",
  "Every price is a published, indicative band.",
];

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Flywheel Education Ecosystem · 12 layers, 4 planes"
        title={
          <>
            The AI Flywheel Education Ecosystem
            <span className="mt-4 block text-2xl font-medium leading-tight text-ink-2 md:text-4xl">Everything an institution needs to teach AI, from one partner.</span>
          </>
        }
        intro="Twelve layers in four planes, from curriculum to machines to certified teachers to finance."
        crumbs={[{ label: "Home", href: "/" }, { label: "Ecosystem" }]}
        aside={
          <div className="card p-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">Status · December 2026</p>
            <ul className="mt-4 space-y-3">
              {PLANES.map((p) => (
                <li key={p.key} className="flex items-center justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                  <span className="text-sm">
                    <span className="font-mono text-xs text-muted">{p.letter} · </span>
                    <span className="font-medium text-ink">{p.name}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    {LAYERS.filter((l) => l.plane === p.key).map((l) => (
                      <span key={l.n} title={`${l.n} ${l.name}: ${l.status.label}`} className="flex items-center gap-1 font-mono text-[0.65rem] text-muted">
                        <StatusDot kind={l.status.kind} />
                        {l.n}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
              {COUNTS.map((c) => (
                <div key={c.kind}>
                  <dt className="flex items-center gap-1.5 text-[0.7rem] text-muted">
                    <StatusDot kind={c.kind} /> {c.label}
                  </dt>
                  <dd className="font-display text-2xl font-semibold text-ink">{LAYERS.filter((l) => l.status.kind === c.kind).length}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <Button href="#map" size="lg">
          Explore the 12 layers
        </Button>
        <Button href="/contact?tag=partners" variant="secondary" size="lg">
          Talk to us
        </Button>
      </PageHero>
      <EcoNav active="/ecosystem" />

      <Section id="map" eyebrow="The map · 12 layers in 4 planes" title="Pick a layer to see what is in it." className="scroll-mt-20">
        <StatusKey className="-mt-6 mb-6 md:-mt-8" />
        <LayerMap />
      </Section>

      <section id="promise" className="scroll-mt-20 bg-inverse py-16 text-inverse-ink md:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-inverse-ink/60">The promise</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] md:text-[2.6rem]">One MoU. One accountable partner. One invoice.</h2>
            <p className="mt-4 max-w-xl text-lg text-inverse-ink/75">Everything a school, college or state needs, from curriculum to machines to certified teachers to finance.</p>
          </div>
          <div className="lg:col-span-5">
            <ul className="space-y-3">
              {PROMISE.map((p) => (
                <li key={p} className="rounded-[var(--radius-card)] border border-white/10 px-5 py-4 text-sm">
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/ecosystem/compact" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-highlight hover:underline">
              Read the Flywheel Compact <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <Section id="who" eyebrow="Who it is for" title="Schools, campuses and states." className="scroll-mt-20">
        <ul className="grid gap-4 md:grid-cols-3">
          {AUDIENCES.map((a) => (
            <li key={a.who}>
              <SmartLink href={a.href} className="card card-hover group flex h-full flex-col p-6">
                <span className="font-display text-2xl font-semibold text-ink">{a.who}</span>
                <span className="mt-2 text-sm text-muted">{a.line}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary-hover">
                  {a.cta}
                  {"external" in a ? <ArrowUpRight className="size-4" aria-hidden /> : <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />}
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Want to deliver it in your region?{" "}
          <Link href="/partner-program" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            Become a Flywheel partner
          </Link>
        </p>
      </Section>

      <Section id="join" eyebrow="How a school or campus joins" title="Six steps. No step is skipped." className="scroll-mt-20 border-t border-line">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {JOIN_STEPS.map((s, i) => {
            const body = (
              <>
                <span className="grid size-8 place-items-center rounded-full bg-inverse font-mono text-xs text-inverse-ink">{i + 1}</span>
                <span className="mt-4 font-display text-lg font-semibold text-ink">{s.t}</span>
                <span className="mt-1 text-sm text-muted">{s.d}</span>
              </>
            );
            return (
              <li key={s.t}>
                {s.href ? (
                  <Link href={s.href} className="card card-hover flex h-full flex-col p-4 md:p-5">
                    {body}
                  </Link>
                ) : (
                  <div className="card flex h-full flex-col p-4 md:p-5">{body}</div>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 max-w-2xl text-sm text-muted">{ECO_HONESTY}</p>
      </Section>

      <QuickAnswers {...ANSWERS["/ecosystem"]} />
    </>
  );
}
