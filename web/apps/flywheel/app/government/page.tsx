import type { Metadata } from "next";
import { ANSWERS } from "@/lib/answers";
import { QuickAnswers } from "@/components/QuickAnswers";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { siteHref } from "@flywheel/ui/sites";
import { PageHero } from "@/components/ui";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { DataTable } from "@/components/orgs/blocks";
import { STATE_LADDER, STATE_NEEDS } from "@/lib/government";

export const metadata: Metadata = pageMeta("/government");

const OFFERS: { offer: string; what: string; href?: string; external?: boolean }[] = [
  { offer: "The Economy Program", what: "State scale: the seven-rung ladder, reported by district, level and stage.", href: "/government/economy-program" },
  { offer: "Civil service programme", what: "C1 in all four stages and C3 Builder in CORE, in Tamil and English. Delivered alongside iGOT Karmayogi, not competing with it.", href: "/government/civil-service" },
  { offer: "Chief AI Officer programme", what: "C5 track: council, hub, census and Handoff Map (Foundation Playbook, Chapter 46).", href: "/government/chief-ai-officer" },
  { offer: "Public-sector use-case clinic", what: "Departments bring a service; teams run one DRIVE turn with CORE gates.", href: "/government/use-case-clinic" },
  { offer: "Mission schools", what: "School delivery for state missions runs on AI Flywheel at Schools.", href: siteHref("schools", "/mission"), external: true },
];

export default function GovernmentPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Flywheel for Government"
        title="AI for government: capability you can count."
        intro="For states, departments and missions in India: build the teachers first, then the labs, and publish the results by district, level and stage."
        crumbs={[{ label: "Home", href: "/" }, { label: "Government" }]}
        aside={
          <HeroPhoto
            photo="meetingNotes"
            alt="People taking notes in a meeting at a long wooden table, planning AI for government departments in India"
            card={
              <>
                <FloatEyebrow>Reporting</FloatEyebrow>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-ink">By district, level and stage. Not enrolments.</p>
                <p className="text-xs text-ink-2">An index that can go down as well as up</p>
              </>
            }
          />
        }
      >
        <Button href="/contact?tag=government" size="lg">
          Talk to the government team
        </Button>
        <Button href={siteHref("schools", "/mission")} variant="secondary" size="lg">
          Schools for state missions ↗
        </Button>
      </PageHero>

      <Section id="needs" eyebrow="What a state needs" title="In its own words, and what we supply." className="scroll-mt-20">
        <DataTable
          minWidth={600}
          head={["The state says", "We supply"]}
          rows={STATE_NEEDS.map((n) => [<span key="n" className="font-display text-base">&ldquo;{n.need}&rdquo;</span>, n.supply])}
        />
      </Section>

      <Section id="ladder" eyebrow="The state ladder" title="Seven rungs, climbed in order." intro="Capacity before infrastructure. The first rung gates everything else." className="scroll-mt-20 border-t border-line">
        <ol className="divide-y divide-line border-y border-line">
          {STATE_LADDER.map((r, i) => (
            <li key={r.t} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6">
              <span className="font-mono text-sm text-muted sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-lg font-semibold text-ink sm:col-span-4">{r.t}</h3>
              <p className="text-ink-2 sm:col-span-7">{r.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section id="standard" className="scroll-mt-20 border-t border-line py-16 md:py-20">
        <div className="container-site grid gap-6 md:grid-cols-3">
          <div className="card p-8">
            <p className="eyebrow">Positioning</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Become the standard the mission buys.</h2>
            <p className="mt-2 text-muted">We do not compete with national or state missions. We publish lab specifications and a curriculum map that a tender can be written against.</p>
          </div>
          <div className="card p-8">
            <p className="eyebrow">Measurement</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Practitioners and Builders, by district, this quarter.</h2>
            <p className="mt-2 text-muted">A number that can fall, that a department can be held to, and that is published, including the bad numbers.</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-surface-2 p-8">
            <p className="eyebrow">Delivery and neutrality</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Never more than we can deliver well.</h2>
            <p className="mt-2 text-muted">Schools per quarter are capped by certified Master Trainers. Strictly non-partisan: we name programmes and departments, never people or parties.</p>
          </div>
        </div>
      </section>

      <Section id="offers" eyebrow="Offers" title="Report people by level, not course enrolments." className="scroll-mt-20 border-t border-line">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line font-mono text-[0.7rem] uppercase tracking-wider text-muted">
              <tr>
                <th className="w-1/3 px-5 py-3 font-medium">Offer</th>
                <th className="px-5 py-3 font-medium">What it is</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {OFFERS.map((o) => (
                <tr key={o.offer} className="align-top">
                  <th scope="row" className="px-5 py-4 font-display text-base font-semibold text-ink">
                    {o.href ? (
                      o.external ? (
                        <a href={o.href} className="hover:text-primary-hover">
                          {o.offer} ↗
                        </a>
                      ) : (
                        <Link href={o.href} className="hover:text-primary-hover">
                          {o.offer} →
                        </Link>
                      )
                    ) : (
                      o.offer
                    )}
                  </th>
                  <td className="px-5 py-4 text-ink-2">{o.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/government/buying" className="inline-flex min-h-11 items-center font-medium text-ink hover:text-primary-hover">
            Buying: GeM, empanelment and MoU →
          </Link>
          <Link href="/ecosystem/funding" className="inline-flex min-h-11 items-center font-medium text-ink hover:text-primary-hover">
            Scheme funding →
          </Link>
          <Link href="/partner-program" className="inline-flex min-h-11 items-center font-medium text-ink hover:text-primary-hover">
            Delivery partners →
          </Link>
        </div>
      </Section>

      <QuickAnswers {...ANSWERS["/government"]} />
    </>
  );
}
