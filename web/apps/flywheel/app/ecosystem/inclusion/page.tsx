import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { StatusChip } from "@/components/ecosystem/chips";
import { pageMeta } from "@/lib/seo";
import { INCLUSION } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/inclusion");

const TERMS = [
  { en: "Agent", ta: "முகவர்" },
  { en: "Data", ta: "தரவு" },
  { en: "Model", ta: "மாதிரி" },
  { en: "Risk tier", ta: "அபாய நிலை" },
];

export default function InclusionPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 09 · Access, Language & Inclusion"
        title="Built for the hardest school, so every other school is easy."
        intro="A public system cannot buy what leaves a tenth of its children out. So we start with language, power and devices."
        crumbs={ecoCrumbs("Inclusion")}
        aside={
          <div className="card p-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">Plain words · with Tamil terms</p>
            <dl className="mt-4 divide-y divide-line">
              {TERMS.map((t) => (
                <div key={t.en} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="font-medium text-ink">{t.en}</dt>
                  <dd lang="ta" className="text-ink-2">
                    {t.ta}
                  </dd>
                </div>
              ))}
            </dl>
            <Link href="/glossary" className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink hover:text-primary-hover">
              Open the glossary <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        }
      >
        <StatusChip status={{ kind: "partial", label: "Partial / in progress" }} />
        <span className="text-sm text-muted">Tamil and English today.</span>
      </PageHero>
      <EcoNav active="/ecosystem/inclusion" />

      <Section id="how" eyebrow="Six commitments" title="Mother tongue first. Offline first." className="scroll-mt-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INCLUSION.map((i) => (
            <li key={i.t} className="card flex flex-col p-6">
              <StatusChip status={i.status} className="self-start" />
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{i.t}</h3>
              <p className="mt-2 text-sm text-muted">{i.d}</p>
              {"href" in i && i.href && (
                <Link href={i.href} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-medium text-ink hover:text-primary-hover">
                  See more <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm text-muted">A school with no devices is not left out: it starts on the unplugged track and teaches the same idea at the same level.</p>
      </Section>

      <CtaBand eyebrow="In Tamil" title="Start learning in Tamil today." line="The free C1 course runs in English and Tamil.">
        <Button href="/ta">
          <span lang="ta">தமிழில் தொடங்குங்கள்</span>
        </Button>
        <Button href="/ecosystem/labs" variant="secondary">
          The Mobile Flywheel Van
        </Button>
      </CtaBand>
    </>
  );
}
