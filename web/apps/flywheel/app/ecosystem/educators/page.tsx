import type { Metadata } from "next";
import Link from "next/link";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTable } from "@/components/ecosystem/EcoTable";
import { StatusChip } from "@/components/ecosystem/chips";
import { pageMeta } from "@/lib/seo";
import { EDUCATOR_LADDER } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/educators");

export default function EducatorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 08 · Educator & Leader Development"
        title="Teachers certified to teach it, not trained to attend."
        intro="Teacher capacity, not budget, decides whether a lab is used or locked. So every lab starts with certified teachers."
        crumbs={ecoCrumbs("Educators")}
        aside={
          <div className="card p-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">Minimum dose</p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">12 taught hours, plus coaching.</p>
            <p className="mt-1 text-sm text-muted">Not a two-hour orientation webinar.</p>
            <div className="mt-5 flex h-10 overflow-hidden rounded-lg text-xs font-medium" aria-hidden>
              <span className="flex basis-[70%] items-center bg-inverse px-3 text-inverse-ink">70 · the real turn</span>
              <span className="flex basis-[20%] items-center justify-center bg-primary text-on-primary">20</span>
              <span className="flex basis-[10%] items-center justify-center bg-highlight text-ink">10</span>
            </div>
            <p className="mt-2 text-xs text-muted">70-20-10: 70% from a real turn, 20% from coaches and peers, 10% from courses.</p>
          </div>
        }
      >
        <StatusChip status={{ kind: "partial", label: "Partial / in progress" }} />
        <Link href="/faculty" className="text-sm font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
          Faculty Flywheel runs today
        </Link>
      </PageHero>
      <EcoNav active="/ecosystem/educators" />

      <Section id="ladder" eyebrow="The ladder · who delivers, who certifies" title="Partners deliver. We certify." intro="A partner may prepare a teacher for a level. Only an AI Flywheel assessor awards it." className="scroll-mt-20">
        <EcoTable
          caption="Educator and leader programmes, who delivers them and who certifies them"
          columns={["Programme", "For", "What it is", "Delivered by", "Certified by"]}
          rows={EDUCATOR_LADDER.map((e) => [
            e.href ? (
              <Link key="n" href={e.href} className="underline decoration-line underline-offset-4 hover:decoration-ink">
                {e.name}
              </Link>
            ) : (
              e.name
            ),
            e.who,
            e.what,
            e.by,
            e.cert,
          ])}
        />
      </Section>

      <section className="border-t border-line bg-surface-2/50 py-14 md:py-16">
        <div className="container-site max-w-3xl">
          <p className="eyebrow mb-3">The rule</p>
          <p className="font-display text-2xl font-semibold leading-snug text-ink md:text-3xl">
            No lab ships before its teachers are certified: at C2, with a logged use case and a check taken without AI.
          </p>
        </div>
      </section>

      <CtaBand eyebrow="Train the trainers" title="Become a Flywheel Learning Partner." line="Deliver teacher and faculty certification to C2 and C3, and host Master Trainers.">
        <Button href="/partner-program/learning">Learning partners</Button>
        <Button href="/faculty" variant="secondary">
          Faculty Flywheel
        </Button>
      </CtaBand>
    </>
  );
}
