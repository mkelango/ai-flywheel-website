import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, Section, SmartLink } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { StatusChip } from "@/components/ecosystem/chips";
import { pageMeta } from "@/lib/seo";
import { COMMUNITY } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/community");

const LOOP = ["Club", "Challenge", "Capstone", "Credential", "Career"];

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 10 · Community, Challenge & Career"
        title="Something to show, someone to show it to."
        intro="Clubs and challenges make AI something a school is proud of. Industry projects and employer verify make it count for a career."
        crumbs={ecoCrumbs("Community and careers")}
        aside={
          <ol className="card flex flex-wrap items-center gap-2 p-6" aria-label="From club to career">
            {LOOP.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className="rounded-pill border border-line bg-surface-2 px-3 py-1.5 text-sm font-medium text-ink">{s}</span>
                {i < LOOP.length - 1 && <ArrowRight className="size-4 text-muted" aria-hidden />}
              </li>
            ))}
          </ol>
        }
      >
        <StatusChip status={{ kind: "partial", label: "Partial / in progress" }} />
        <span className="text-sm text-muted">Challenges exist today; the career layer is new.</span>
      </PageHero>
      <EcoNav active="/ecosystem/community" />

      <Section id="calendar" eyebrow="The calendar and the career end" title="From Flywheel Day to a first job." className="scroll-mt-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY.map((c) => {
            const inner = (
              <>
                <StatusChip status={c.status} className="self-start" />
                <span className="mt-4 font-display text-xl font-semibold text-ink">{c.t}</span>
                <span className="mt-2 text-sm text-muted">{c.d}</span>
                {"href" in c && c.href && (
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-primary-hover">
                    See more <ArrowRight className="size-4" aria-hidden />
                  </span>
                )}
              </>
            );
            return (
              <li key={c.t}>
                {"href" in c && c.href ? (
                  <SmartLink href={c.href} className="card card-hover flex h-full flex-col p-6">
                    {inner}
                  </SmartLink>
                ) : (
                  <div className="card flex h-full flex-col p-6">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBand eyebrow="For employers" title="Hire on evidence, not attendance." line="Check a credential in one click, and offer the industry projects that become C3 capstones.">
        <Button href="/employers">For employers</Button>
        <Button href="/summit" variant="secondary">
          Inevitable Summit · Feb 2027
        </Button>
      </CtaBand>
    </>
  );
}
