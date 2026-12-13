import type { Metadata } from "next";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { CardGrid, DataTable } from "@/components/orgs/blocks";
import { QuickAnswers } from "@/components/QuickAnswers";
import { RightsMatrix, TierColumns } from "@/components/partners/bits";
import { PartnerApplyForm } from "@/components/partners/PartnerApplyForm";
import { AUDIT_TOUCHES, CAPABILITIES, ENABLEMENT_KIT, ONBOARDING, PARTNER_GIVES, PARTNER_PROMISE, PARTNER_TYPES, PRINCIPLES, PROGRAMME_STATUS } from "@/lib/partners";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/partner-program", {
  title: "Flywheel Partner Programme",
  description:
    "Five partner types, three tiers, eight certified capabilities. Deliver the AI Flywheel Education Ecosystem in your region. Opens February 2027; founding partners by application.",
});

const ANSWERS = [
  {
    q: "What is the Flywheel Partner Programme?",
    a: "The way schools, colleges and states buy the AI Flywheel Education Ecosystem from one accountable local company. Partners sell, install, teach and support; AI Flywheel sets the standard and alone assesses and awards every level. It opens in February 2027 at the Inevitable Summit, with founding partners chosen by application.",
  },
  {
    q: "Which partner type is right for my company?",
    a: "Authorised Partners sell the curriculum licence and Spark Labs in a district. Premium Partners add Builders Labs, Campus Studio Labs, Lab-as-a-Service and state tenders. Learning Partners certify teachers and faculty. Ecosystem Partners certify their products onto the compatibility list. Country Partners are by invitation, from 2028.",
  },
  {
    q: "How do partners earn?",
    a: "On licences, lab builds, installation, Lab-as-a-Service, delivery fees, spares, support and refresh, depending on type and tier. Margin releases at G6, when the first credentials are issued. No partner earns on credentials, so no partner has a reason to want more of them awarded.",
  },
  {
    q: "How is a tier earned and kept?",
    a: "On outcomes, never on revenue: institutions live past G6, go-live within 90 days, teacher certification, renewal and zero safety or privacy incidents. Every tier is re-earned each year, and one confirmed governance breach resets it.",
  },
];

export default function PartnerProgramPage() {
  return (
    <>
      <PageHero
        eyebrow="Flywheel Partner Programme"
        title="Become a Flywheel partner."
        intro={PARTNER_PROMISE}
        crumbs={[{ label: "Home", href: "/" }, { label: "Partner Programme" }]}
        aside={
          <HeroPhoto
            photo="highFive"
            alt="Two colleagues celebrating a signed partnership in a bright office"
            card={
              <>
                <FloatEyebrow>Programme status</FloatEyebrow>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-ink">Opens {PROGRAMME_STATUS.opens}</p>
                <p className="text-xs text-ink-2">At {PROGRAMME_STATUS.where}. Founding partners by application.</p>
              </>
            }
          />
        }
      >
        <Button href="#apply" size="lg">
          Apply as a founding partner
        </Button>
        <Button href="/contact?tag=partners" variant="secondary" size="lg">
          Talk to the partner team
        </Button>
      </PageHero>

      <Section id="why" eyebrow="Why partner" title="What we give partners that money cannot." className="scroll-mt-20">
        <CardGrid items={PARTNER_GIVES} cols={4} />
      </Section>

      <Section id="principles" eyebrow="Six principles" title="The rules we hold ourselves to first." className="scroll-mt-20 border-t border-line">
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} className="border-t-2 border-ink pt-5">
              <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{p.t}</h3>
              <p className="mt-1 text-sm text-muted">{p.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="types" eyebrow="Five partner types" title="Type says what you do. Tier says how well." className="scroll-mt-20 border-t border-line">
        <CardGrid
          cols={3}
          items={PARTNER_TYPES.map((t) => ({ t: t.name, d: t.line, kicker: `${t.code} · ${t.scope}`, href: `/partner-program/${t.slug}` }))}
        />
      </Section>

      <Section id="tiers" eyebrow="Three tiers" title="Registered, Certified, Elite." intro="Every tier is earned on outcomes and re-earned every year. None has a revenue target." className="scroll-mt-20 border-t border-line">
        <TierColumns />
      </Section>

      <Section id="rights" eyebrow="Rights matrix" title="What each type may do." className="scroll-mt-20 border-t border-line">
        <RightsMatrix />
        <p className="mt-4 max-w-2xl text-sm text-muted">
          The last row never changes. No partner, at any tier, in any country, awards a level. Delivery, preparation and coaching, yes. Assessment and award, never.
        </p>
      </Section>

      <Section id="capabilities" eyebrow="Eight capabilities" title="What we certify, and how we check." className="scroll-mt-20 border-t border-line">
        <DataTable
          minWidth={820}
          head={["Capability", "What competent looks like", "How we certify it", "How we audit it"]}
          rows={CAPABILITIES.map((c, i) => [
            <span key="c" className="whitespace-nowrap">
              <span className="mr-2 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {c.t}
            </span>,
            c.d,
            c.certify,
            c.audit,
          ])}
        />
        <p className="mt-4 max-w-2xl text-sm text-muted">The annual audit is five touches in one day: {AUDIT_TOUCHES.join("; ").toLowerCase()}.</p>
      </Section>

      <Section id="onboarding" eyebrow="Enablement and onboarding" title="Thirteen weeks, on purpose." className="scroll-mt-20 border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-ink">The enablement kit</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {ENABLEMENT_KIT.map((k) => (
                <li key={k} className="py-3 text-ink-2">
                  {k}
                </li>
              ))}
            </ul>
          </div>
          <ol className="lg:col-span-7">
            {ONBOARDING.map((o) => (
              <li key={o.week} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-4 first:border-t-2 first:border-ink">
                <span className="font-mono text-xs uppercase tracking-wider text-muted">{o.week}</span>
                <div>
                  <p className="font-semibold text-ink">{o.t}</p>
                  <p className="mt-0.5 text-sm text-muted">{o.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="apply" eyebrow="Apply" title="Founding partners, by application." intro={`${PROGRAMME_STATUS.line} We choose the first partners for capability, not coverage.`} className="scroll-mt-20 border-t border-line">
        <PartnerApplyForm />
      </Section>

      <QuickAnswers title="The programme, answered." items={ANSWERS} />
    </>
  );
}
