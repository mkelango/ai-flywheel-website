import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Button, Container, SmartLink } from "@flywheel/ui/components/primitives";
import { DemoBand, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { LabRule, SafetyLine, StatusPill, Tag } from "@/components/ecosystem";
import { RelatedLinks } from "@/components/seo";
import { LABS, LAB_SAFETY, SPARK_TIERS, SPEC_ROWS, WHEN, type LabKey } from "@/lib/ecosystem";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ lab: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LABS.map((l) => ({ lab: l.key }));
}

const getLab = (key: string) => LABS.find((l) => l.key === key);

const TITLE: Record<LabKey, string> = {
  spark: "Spark Lab: an AI lab for Classes 1–8.",
  builders: "Builders Lab: AI and robotics for Classes 9–12 and ITI.",
};

const INTRO: Record<LabKey, string> = {
  spark: "Unplugged cards, floor robots, rovers and a small AI box, in 200–500 sq ft or a shared classroom. Your school’s existing devices are fine.",
  builders: "A robot arm, a ROS-ready rover, a vision cell and an agent bench with a physical kill switch, for real capstone projects in Classes 9–12.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getLab((await params).lab);
  if (!l) return {};
  return pageMeta(`/lab/${l.key}`);
}

export default async function LabSpecPage({ params }: Props) {
  const l = getLab((await params).lab);
  if (!l) notFound();
  const other = LABS.find((x) => x.key !== l.key)!;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "Lab ladder", href: "/lab" }, { label: l.name }]}
        eyebrow={`${l.name} · ${l.classes}`}
        title={TITLE[l.key]}
        intro={INTRO[l.key]}
        updated
        actions={
          <>
            <Button href="/demo">Book a lab visit</Button>
            <Button href="#spec" variant="secondary">
              Read the specification
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="drawings"
            alt="Engineering drawings and a ruler on a desk, like the layout plans in a lab specification sheet"
            chip={l.edge}
            card={
              <>
                <FloatEyebrow>Indicative, excl. GST</FloatEyebrow>
                <dl className="mt-2.5 space-y-1.5">
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-2">Build</dt>
                    <dd className="font-display font-semibold text-ink">{l.build}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-2">Or a service fee</dt>
                    <dd className="font-display font-semibold text-ink">{l.laas}</dd>
                  </div>
                </dl>
              </>
            }
          />
        }
      />

      <section className="pb-16 md:pb-20">
        <Container>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["For", l.classes],
                ["Room", l.room],
                ["Teachers before it opens", l.teachers],
                ["Learners can reach", l.certifies],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="card p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-1 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          {l.key === "spark" && (
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {SPARK_TIERS.map((t) => (
                <li key={t.name} className="rounded-[var(--radius-card)] p-5" style={{ background: l.tint }}>
                  <p className="font-display text-lg font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-ink-2">{t.classes}</p>
                  <p className="mt-1.5 text-ink-2">{t.line}</p>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <section id="spec" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container className="max-w-4xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Specification sheet" title={`${l.name}, line by line.`} line="Published openly, so you can plan the room and compare quotes." className="!mb-0" />
            <div className="flex flex-wrap gap-2">
              <Tag>Draft</Tag>
              <StatusPill status={WHEN.specSheets} />
            </div>
          </div>
          <dl className="mt-10 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
            {SPEC_ROWS.map((r) => (
              <div key={r.label} className="grid gap-1 p-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-display font-semibold text-ink">{r.label}</dt>
                <dd className="text-ink-2">{r[l.key]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">Figures are design targets, tested with the first reference builds. The full sheet, with layout, power and branding, follows {WHEN.specSheets.replace("Coming ", "")}.</p>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6 md:p-7">
            <h2 className="font-display text-2xl font-semibold text-ink">Safety</h2>
            <ul className="mt-4 space-y-2">
              {LAB_SAFETY[l.key].map((s) => (
                <li key={s} className="flex gap-2.5 text-ink-2">
                  <Check className="mt-1 size-4 shrink-0 text-physical" aria-hidden /> {s}
                </li>
              ))}
            </ul>
            <SafetyLine className="mt-5" />
          </div>
          <LabRule />
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <SmartLink href={`/lab/${other.key}`} className="card card-hover flex items-center justify-between gap-4 p-6">
            <span>
              <span className="block font-mono text-xs uppercase tracking-widest text-muted">{l.key === "spark" ? "Next rung" : "First rung"}</span>
              <span className="mt-1 block font-display text-xl font-semibold text-ink">
                {other.name} · {other.classes}
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-ink" aria-hidden />
          </SmartLink>
        </Container>
      </section>

      <RelatedLinks
        links={[
          { href: "/lab", label: "The school lab ladder" },
          { href: "/pricing", label: "Prices and ways to pay" },
          { href: "/compact", label: "The Flywheel Compact and 90-day go-live" },
          { href: "/teachers/flywheel", label: "Flywheel Certified Educator" },
        ]}
      />
      <DemoBand title="Let us look at your room." line="We check space, power and network, then quote a build or a yearly service fee." />
    </>
  );
}
