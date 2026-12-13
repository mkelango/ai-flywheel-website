import type { Metadata } from "next";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTable } from "@/components/ecosystem/EcoTable";
import { EcoTag, StatusChip } from "@/components/ecosystem/chips";
import { pageMeta } from "@/lib/seo";
import { EDGE_INSIDE, EDGE_VARIANTS, INDICATIVE_NOTE, KIT_RULES, KITS } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/machines");

const SUM = [
  { k: "One Edge S", v: "≈ ₹75,000" },
  { k: "Over five years", v: "≈ ₹15,000 a year" },
  { k: "A school of 600", v: "≈ ₹25 per student a year" },
];

export default function MachinesPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 04 · Flywheel Edge and the four kits"
        title="AI that works with the internet unplugged."
        intro="Flywheel Edge is an offline-first, sovereign classroom appliance. It works with the internet unplugged; children's work stays in the building."
        crumbs={ecoCrumbs("Flywheel Edge and kits")}
        aside={
          <div className="card p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">The arithmetic</p>
              <EcoTag>Indicative</EcoTag>
            </div>
            <dl className="mt-4 divide-y divide-line">
              {SUM.map((s) => (
                <div key={s.k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted">{s.k}</dt>
                  <dd className="font-display text-xl font-semibold text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted">No usage bill, no bandwidth dependency, no child-data question. Excl. GST.</p>
          </div>
        }
      >
        <StatusChip status={{ kind: "coming", label: "Coming Apr–Jun 2027" }} />
        <span className="text-sm text-muted">Edge v1 reference design. Kits Jul 2027 to Mar 2028.</span>
      </PageHero>
      <EcoNav active="/ecosystem/machines" />

      <Section id="edge" eyebrow="Flywheel Edge · three variants" title="One software image, three sizes." intro="A lesson written for Edge S runs unchanged on Edge C." className="scroll-mt-20">
        <EcoTable
          caption="Flywheel Edge variants, with indicative capability and price"
          columns={["Variant", "For", "Indicative capability", "Indicative price"]}
          rows={EDGE_VARIANTS.map((v) => [v.name, v.for, v.capability, <span key="p" className="whitespace-nowrap font-semibold text-ink">{v.price}</span>])}
        />
        <p className="mt-4 text-xs text-muted">{INDICATIVE_NOTE}</p>
      </Section>

      <Section id="inside" eyebrow="What ships inside" title="A box in the corner that makes the room intelligent." className="scroll-mt-20 border-t border-line">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EDGE_INSIDE.map((i) => (
            <li key={i.t} className="card p-5">
              <h3 className="font-semibold text-ink">{i.t}</h3>
              <p className="mt-1.5 text-sm text-muted">{i.d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">Keep the devices you own: shared laptops, older desktops, even phones connect to the Edge.</p>
      </Section>

      <Section id="kits" eyebrow="The four kits · one per stage" title="Know. Make. Do. Move." intro="Each kit comes in three bands. A teacher never has to work out which box goes with which lesson." className="scroll-mt-20 border-t border-line">
        <ul className="grid gap-4 md:grid-cols-2">
          {KITS.map((k) => (
            <li key={k.key} className="card overflow-hidden">
              <div className="h-1.5" style={{ background: k.color }} aria-hidden />
              <div className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {k.key} <span className="text-lg font-medium text-ink-2">· {k.name}</span>
                  </h3>
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">{k.stage}</span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  {[
                    ["Classes 1–8", k.junior],
                    ["Classes 9–12 & ITI", k.senior],
                    ["Campus", k.campus],
                  ].map(([b, d]) => (
                    <div key={b} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-3">
                      <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-muted sm:pt-0.5">{b}</dt>
                      <dd className="text-ink-2">{d}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-sm">
                  <span className="font-semibold text-ink">{k.price}</span>
                  <EcoTag>Indicative</EcoTag>
                  <span className="text-xs text-muted">across the three bands, excl. GST</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
          <StatusChip status={{ kind: "coming", label: "Coming Jul 2027–Mar 2028" }} /> Kit bills of materials are being finalised.
        </p>
      </Section>

      <Section id="rules" eyebrow="Four design rules" title="Why our kits are cheaper and more used." className="scroll-mt-20 border-t border-line">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {KIT_RULES.map((r, i) => (
            <li key={r.t} className="rounded-[var(--radius-card)] bg-surface-2 p-5">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="mt-2 font-semibold text-ink">{r.t}</h3>
              <p className="mt-1.5 text-sm text-muted">{r.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand eyebrow="Where the machines live" title="See the lab ladder." line="Every kit has a home in a lab, from a Spark Lab corner to a Centre of Excellence.">
        <Button href="/ecosystem/labs">See the labs</Button>
        <Button href="/contact?tag=partners" variant="secondary">
          Ask about Flywheel Edge
        </Button>
      </CtaBand>
    </>
  );
}
