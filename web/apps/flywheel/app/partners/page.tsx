import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CardGrid, CtaBand } from "@/components/orgs/blocks";
import { PartnerFinder } from "@/components/partners/PartnerFinder";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/partners", {
  title: "Find a Flywheel Partner",
  description: "Find a certified Flywheel partner near your school, college or department. First partners are listed after onboarding, from February 2027. Partner campuses listed only with permission.",
});

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Find a Flywheel partner."
        intro="One accountable local partner per institution, certified by us on eight capabilities and audited every year."
        crumbs={[{ label: "Home", href: "/" }, { label: "Partners" }]}
      >
        <Button href="/partner-program" size="lg">
          Become a partner
        </Button>
      </PageHero>

      <Section id="find" eyebrow="Partner finder" title="Search by state and type.">
        <PartnerFinder />
      </Section>

      <Section id="campuses" eyebrow="Partner campuses" title="Real partners only." className="border-t border-line">
        <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line px-6 py-14 text-center">
          <Building2 className="size-8 text-muted" aria-hidden />
          <p className="mt-4 font-display text-xl font-semibold text-ink">Partner logos appear only with written permission.</p>
          <p className="mt-2 max-w-md text-sm text-muted">Each partner campus gets its own page here once it agrees in writing. No placeholder logos, no borrowed names.</p>
        </div>
      </Section>

      <Section id="other" eyebrow="Other ways to partner" title="People, campuses and products." className="border-t border-line">
        <CardGrid
          items={[
            { t: "Knowledge Partners", d: "Individual trainers at Leader (C4) or above who co-teach our cohorts.", href: "/partners/knowledge" },
            { t: "Campus Partnership", d: "One annual MoU. A Centre of Excellence can train other campuses in its region.", href: "/campus-partnership" },
            { t: "Ecosystem Partners", d: "Get hardware, content or tools certified onto the compatibility list.", href: "/partner-program/ecosystem" },
          ]}
        />
      </Section>

      <CtaBand title="Become a Flywheel partner." line="Opens February 2027 at the Inevitable Summit. Founding partners by application." href="/partner-program" label="See the programme" secondary={{ href: "/contact?tag=partners", label: "Talk to the partner team" }} />
    </>
  );
}
