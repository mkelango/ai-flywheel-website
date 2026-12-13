import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { siteHref } from "@flywheel/ui/sites";
import { PageHero } from "@/components/ui";
import { CardGrid, StepList } from "@/components/orgs/blocks";
import { RightCell, RuledList, TierColumns } from "@/components/partners/bits";
import { PartnerApplyForm } from "@/components/partners/PartnerApplyForm";
import { APPLY_STEPS, getPartnerType, PARTNER_TYPES, PROGRAMME_STATUS, rightsFor } from "@/lib/partners";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ type: string }> };

export function generateStaticParams() {
  return PARTNER_TYPES.map((t) => ({ type: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getPartnerType((await params).type);
  if (!t) return {};
  return pageMeta(`/partner-program/${t.slug}`, { title: `${t.name} (${t.code})`, description: t.description });
}

export default async function PartnerTypePage({ params }: Props) {
  const t = getPartnerType((await params).type);
  if (!t) notFound();
  const rights = rightsFor(t.code).filter((r) => r.value !== "–");
  const others = PARTNER_TYPES.filter((x) => x.slug !== t.slug);

  return (
    <>
      <PageHero
        eyebrow={`Partner Programme · ${t.code} · ${t.scope}`}
        title={`${t.name}.`}
        intro={t.line}
        crumbs={[{ label: "Home", href: "/" }, { label: "Partner Programme", href: "/partner-program" }, { label: t.name }]}
      >
        {t.invitation ? (
          <Button href="/contact?tag=partners" size="lg">
            Register your interest
          </Button>
        ) : (
          <Button href="#apply" size="lg">
            Apply as a founding partner
          </Button>
        )}
        <Button href="/partner-program" variant="secondary" size="lg">
          The whole programme
        </Button>
      </PageHero>

      <Section id="role" eyebrow="The role" title="What you do, and what you may not.">
        <div className="grid gap-10 md:grid-cols-2">
          <RuledList title="What you do" items={t.does} />
          <RuledList title="What you may not do" items={t.mayNot} tone="no" />
        </div>
        <div className="mt-10">
          <CardGrid
            cols={2}
            items={[
              { t: "Who fits", d: t.who, kicker: "Who you are" },
              { t: "What you earn on", d: `${t.earnsOn.join("; ")}.${t.slug === "ecosystem" ? "" : " Margin releases at G6, when the first credentials are issued."}`, kicker: "Revenue streams" },
            ]}
          />
        </div>
      </Section>

      {t.slug === "ecosystem" && (
        <Section id="compatibility" eyebrow="The compatibility list" title="Certified once. Specified everywhere." className="border-t border-line">
          <StepList
            cols={4}
            steps={[
              { t: "Submit", d: "Send your robot, kit, content or tool with its documentation." },
              { t: "Test", d: "We test it against the lab specification and our safety rules." },
              { t: "List", d: "Certified products join the compatibility list and lab specifications." },
              { t: "Renew", d: "Listings are reviewed every year, like every tier." },
            ]}
          />
          <div className="mt-8">
            <Button href={siteHref("studio", "/for-partners")} variant="secondary">
              Certify a product on Studio ↗
            </Button>
          </div>
        </Section>
      )}

      {t.slug === "country" ? (
        <Section id="country" eyebrow="By invitation" title="You bring the market. We bring the standard." className="border-t border-line">
          <div className="grid gap-10 md:grid-cols-2">
            <RuledList title="You get" items={["Lead rights in one market, tied to annual volume and quality, never open-ended", "The full stack: framework, curriculum, platform, Edge and kit specifications, lab designs", "The right to appoint sub-partners under our tiers", "Localisation support and co-branding"]} />
            <RuledList title="You give" items={["Institutions live past G6 every year, and certified Master Trainers resident in-country", "Investment in local-language content and, where volume justifies it, local assembly", "Our tier criteria, enforced on sub-partners and audited by us", "The framework, the assessment and the credential, never altered"]} />
          </div>
          <p className="mt-8 max-w-2xl text-sm text-muted">{t.invitation} A country partner sells our reputation before our product, so we appoint none until it is proven at home.</p>
        </Section>
      ) : (
        <Section id="rights" eyebrow="Your rights" title={`What a ${t.code} may do.`} className="border-t border-line">
          <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
            {rights.map((r) => (
              <li key={r.right} className="flex min-h-12 items-center justify-between gap-4 px-5 py-3">
                <span className="text-ink">{r.right}</span>
                <RightCell value={r.value} />
              </li>
            ))}
            {t.extraRights?.map((r) => (
              <li key={r} className="flex min-h-12 items-center justify-between gap-4 px-5 py-3">
                <span className="text-ink">{r}</span>
                <RightCell value="✓" />
              </li>
            ))}
            <li className="flex min-h-12 items-center justify-between gap-4 bg-surface-2/60 px-5 py-3">
              <span className="font-medium text-ink">Award any credential</span>
              <RightCell value="–" />
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            A tier name means the right opens at that tier.{" "}
            <Link href="/partner-program#rights" className="font-medium text-ink underline underline-offset-4">
              Compare all five types
            </Link>
          </p>
        </Section>
      )}

      <Section id="tiers" eyebrow="Your tier path" title="Registered, then Certified, then Elite." intro={t.tierNote} className="border-t border-line">
        <TierColumns />
      </Section>

      {!t.invitation && (
        <Section id="apply" eyebrow="How to apply" title="Thirteen weeks from application to listing." intro={PROGRAMME_STATUS.line} className="scroll-mt-20 border-t border-line">
          <StepList steps={APPLY_STEPS} />
          <div className="mt-12">
            <PartnerApplyForm defaultType={t.slug} />
          </div>
        </Section>
      )}

      <section className="border-t border-line py-12 md:py-16">
        <div className="container-site">
          <p className="eyebrow mb-4">Other partner types</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((x) => (
              <li key={x.slug}>
                <Link href={`/partner-program/${x.slug}`} className="card card-hover flex h-full flex-col p-5">
                  <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{x.code}</span>
                  <span className="mt-1 font-display text-lg font-semibold text-ink">{x.name}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-ink">
                    Open <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
