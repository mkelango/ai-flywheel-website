import type { Metadata } from "next";
import { ArrowRight, Check, ShieldCheck, Truck, WifiOff } from "lucide-react";
import { Button, Container, SmartLink } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { DemoBand, PageHero, SectionHead } from "@/components/blocks";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { LabRule, StatusPill, Tag } from "@/components/ecosystem";
import { EDGE_POINTS, KITS, LABS, LAB_SAFETY, SPARK_TIERS, VAN, WHEN } from "@/lib/ecosystem";
import { STAGE_META } from "@/lib/data";
import { QuickAnswers, RelatedLinks } from "@/components/seo";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/lab");

export default function LabPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "For Schools", href: "/for-schools" }, { label: "Lab ladder" }]}
        eyebrow="The school lab ladder"
        title="An AI lab for every stage of your school."
        intro="Spark Lab for Classes 1–8, Builders Lab for Classes 9–12 and ITI, and a van for schools that will never get a room. Every lab works with the internet unplugged."
        updated
        actions={
          <>
            <Button href="/demo">Book a lab visit</Button>
            <Button href="#ladder" variant="secondary">
              Compare the labs
            </Button>
          </>
        }
        art={
          <HeroPhoto
            photo="roboticsLab"
            alt="Engineer at a laptop inside a robotics workcell, the kind of robot arm a Builders Lab for Classes 9–12 includes"
            chip={
              <>
                <WifiOff className="size-4" aria-hidden /> Works offline
              </>
            }
            card={
              <>
                <FloatEyebrow>Build · or a yearly service fee</FloatEyebrow>
                <dl className="mt-2.5 divide-y divide-line">
                  {LABS.map((l) => (
                    <div key={l.key} className="py-1.5">
                      <dt className="flex items-center gap-2 font-semibold text-ink">
                        <span className="size-2.5 rounded-full ring-1 ring-ink/25" style={{ background: l.tint }} aria-hidden />
                        {l.name} <span className="font-normal text-muted">· {l.classes}</span>
                      </dt>
                      <dd className="text-sm text-ink-2">
                        {l.build} · or {l.laas}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-xs text-muted">Indicative, excl. GST.</p>
              </>
            }
          />
        }
      />

      <section id="ladder" className="scroll-mt-24 pb-16 md:pb-24">
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            {LABS.map((l, i) => (
              <Reveal key={l.key} delay={i * 0.08} className="card card-hover flex h-full flex-col overflow-hidden">
                <div className="p-7" style={{ background: l.tint }}>
                  <p className="font-mono text-xs uppercase tracking-widest text-ink-2">{l.classes}</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-ink">{l.name}</h2>
                  <p className="mt-1 text-ink-2">{l.line}</p>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <ul className="space-y-2">
                    {l.has.map((k) => (
                      <li key={k} className="flex gap-2.5 text-[0.95rem] text-ink-2">
                        <Check className="mt-1 size-4 shrink-0 text-physical" aria-hidden /> {k}
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-6 grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Build</dt>
                      <dd className="font-display text-xl font-semibold text-ink">{l.build}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Or Lab-as-a-Service</dt>
                      <dd className="font-display text-xl font-semibold text-ink">{l.laas}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Teachers before it opens</dt>
                      <dd className="text-ink-2">{l.teachers}</dd>
                    </div>
                  </dl>
                  <SmartLink href={`/lab/${l.key}`} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 font-semibold text-ink underline-offset-4 hover:underline">
                    {l.name} specification <ArrowRight className="size-4" aria-hidden />
                  </SmartLink>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <div className="card p-6">
              <p className="font-display text-lg font-semibold text-ink">Spark Lab comes in three fit-outs</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {SPARK_TIERS.map((t) => (
                  <li key={t.name} className="rounded-2xl bg-surface-2/70 p-4">
                    <p className="font-semibold text-ink">{t.name}</p>
                    <p className="text-sm text-muted">{t.classes}</p>
                    <p className="mt-1.5 text-[0.95rem] text-ink-2">{t.line}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card flex flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Truck className="size-7 text-ink" aria-hidden />
                <StatusPill status={VAN.status} />
              </div>
              <p className="mt-3 font-display text-lg font-semibold text-ink">{VAN.name}</p>
              <p className="mt-1 text-ink-2">{VAN.line}</p>
            </div>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Tag>Indicative</Tag> Rupee bands, excl. GST. Lab-as-a-Service is a yearly fee over 3–5 years with kit, refresh, support, teacher certification and reporting. Full specification sheets {WHEN.specSheets.replace("Coming ", "")}.
          </p>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <LabRule />
        </Container>
      </section>

      <section id="edge" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow="Flywheel Edge" title="AI that works with the internet unplugged." line="A small box in the corner of the lab runs the AI, so lessons don’t stop when the internet does." className="!mb-6" />
            <StatusPill status={WHEN.edge} />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {EDGE_POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="card h-full p-5">
                <p className="font-display font-semibold text-ink">{p.title}</p>
                <p className="mt-1 text-[0.95rem] text-muted">{p.line}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="kits" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Four kits, one per stage" title="KNOW, MAKE, DO, MOVE." line="Every item is in a kit because a lesson needs it." className="!mb-0" />
            <StatusPill status={WHEN.kits} className="w-fit" />
          </div>
          <div className="mt-10 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">The four kits by class band</caption>
              <thead>
                <tr className="border-b border-line text-sm text-muted">
                  <th scope="col" className="p-4 font-semibold">Kit</th>
                  <th scope="col" className="p-4 font-semibold">Classes 1–8 (junior)</th>
                  <th scope="col" className="p-4 font-semibold">Classes 9–12 and ITI (senior)</th>
                </tr>
              </thead>
              <tbody>
                {KITS.map((k) => {
                  const s = STAGE_META.find((x) => x.key === k.key)!;
                  return (
                    <tr key={k.key} className="border-b border-line align-top last:border-0">
                      <th scope="row" className="p-4">
                        <span className="flex items-center gap-2 font-display font-semibold text-ink">
                          <span className="size-3 rounded-full" style={{ background: s.color }} aria-hidden />
                          {k.name}
                        </span>
                        <span className="mt-0.5 block text-sm font-normal text-muted">{k.what}</span>
                      </th>
                      <td className="p-4 text-[0.95rem] text-ink-2">{k.junior}</td>
                      <td className="p-4 text-[0.95rem] text-ink-2">{k.senior}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-5 rounded-[var(--radius-card)] bg-highlight/50 p-5 text-ink">
            <span className="font-semibold">Already have a robotics lab?</span> Good. If your kit is on our compatibility list, we run the curriculum on it. You add the lessons, the assessment and certified teachers, not another box of robots.
          </p>
        </Container>
      </section>

      <section id="safety" className="scroll-mt-24 bg-surface-2/60 py-16 md:py-24">
        <Container>
          <SectionHead eyebrow="Safety specifications" title="Safe rooms, as well as safe data." line="Every lab’s safety rules are part of its specification." />
          <div className="grid gap-4 md:grid-cols-2">
            {LABS.map((l) => (
              <div key={l.key} className="card p-6">
                <p className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <ShieldCheck className="size-5" aria-hidden /> {l.name} · {l.classes}
                </p>
                <ul className="mt-4 space-y-2">
                  {LAB_SAFETY[l.key].map((s) => (
                    <li key={s} className="flex gap-2.5 text-ink-2">
                      <Check className="mt-1 size-4 shrink-0 text-physical" aria-hidden /> {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-muted">And the same child-safety rules as every lesson: no AI accounts for Classes 1–5, teacher-owned accounts to 18, parent consent first.</p>
        </Container>
      </section>

      <QuickAnswers items={ANSWERS["/lab"]} />
      <RelatedLinks
        links={[
          { href: "/lab/spark", label: "Spark Lab specification, Classes 1–8" },
          { href: "/lab/builders", label: "Builders Lab specification, Classes 9–12" },
          { href: "/school-manager", label: "School Manager" },
          { href: "/pricing", label: "Prices and ways to pay" },
          { href: "/compact", label: "The 90-day go-live" },
        ]}
      />
      <DemoBand title="Visit a lab, or let us visit yours." line="We look at your rooms, power and network, then quote." />
    </>
  );
}
