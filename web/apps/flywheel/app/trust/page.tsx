import type { Metadata } from "next";
import Link from "next/link";
import { Button, Section, StatusTag } from "@flywheel/ui/components/primitives";
import { siteHref, SITES } from "@flywheel/ui/sites";
import { TRUST_PAGES } from "@/lib/company";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoTable } from "@/components/ecosystem/EcoTable";
import { pageMeta } from "@/lib/seo";
import { TRUST_COMMITMENTS } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/trust");

const FACTS = [
  { t: "Data in India", d: "AWS Mumbai region (Proposed)." },
  { t: "One login", d: "OIDC single sign-on (Proposed)." },
  { t: "Audit log", d: "Exportable for your auditors (Proposed)." },
  { t: "Consent first", d: "Analytics only after you agree." },
];

export default function TrustPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust centre"
        title="What we do with your data, and with AI."
        intro="Four pages, one standard: never a claim without evidence. Items not yet live are marked Proposed."
        crumbs={[{ label: "Home", href: "/" }, { label: "Trust centre" }]}
      />

      <Section eyebrow="At a glance" title="The short version.">
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.t} className="rounded-xl bg-surface-2 p-5">
              <dt className="font-semibold text-ink">{f.t}</dt>
              <dd className="mt-1 text-sm text-muted">{f.d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="commitments"
        eyebrow="The trust commitments we publish"
        title="Ten commitments, in plain words."
        intro="For every school, college and state in the AI Flywheel Education Ecosystem. Items not yet operating are marked Proposed."
        className="scroll-mt-20 border-t border-line"
      >
        <EcoTable
          caption="Published trust commitments"
          columns={["Area", "Our commitment", "Status"]}
          rows={TRUST_COMMITMENTS.map((c) => [c.area, c.commitment, c.status ? <StatusTag key="s" status={c.status} /> : <span key="s" className="text-xs text-muted">In force</span>])}
        />
        <p className="mt-6 text-sm text-muted">
          These sit inside layer 11 of{" "}
          <Link href="/ecosystem" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            the AI Flywheel Education Ecosystem
          </Link>
          : CORE governance, safety and sovereignty.
        </p>
      </Section>

      <Section eyebrow="The four pages" title="Read the detail." className="border-t border-line">
        <ul className="grid gap-4 sm:grid-cols-2">
          {TRUST_PAGES.map((p) => (
            <li key={p.slug}>
              <Link href={`/trust/${p.slug}`} className="card card-hover group block h-full p-6">
                <p className="eyebrow">{p.label}</p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-ink group-hover:text-primary-hover">{p.title}</p>
                <p className="mt-2 text-sm text-muted">{p.intro}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand eyebrow="Children's data" title="Schools have stricter rules." line={`No tracking on ${SITES.schools.name}. Forms there collect adult details only.`}>
        <Button href={siteHref("schools", "/trust")}>Schools trust centre ↗</Button>
        <Button href="/contact?tag=business" variant="secondary">
          Ask a question
        </Button>
      </CtaBand>
    </>
  );
}
