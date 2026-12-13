import clsx from "clsx";
import { ArrowRight, BadgeCheck, Handshake, ShieldCheck } from "lucide-react";
import { Container, SmartLink } from "@flywheel/ui/components/primitives";
import { Reveal } from "@flywheel/ui/components/interactive";
import { STAGE_META } from "@/lib/data";
import { Tag } from "./Tag";
import { LAB_RULE, MOTION, ONE_PARTNER, PLANES, PRICE_BOOK, REPORT_SAMPLE, SCHEMES, TRUST_COMMITMENTS, TYPICAL_SCHOOL, WAYS_TO_PAY, type Status } from "@/lib/ecosystem";

export { Tag };

/** Live / In progress / Coming <date>, colour-coded with a dot (text carries the meaning). */
export function StatusPill({ status, className }: { status: Status; className?: string }) {
  const dot = status === "Live" ? "#13827F" : status === "In progress" ? "var(--accent)" : "var(--primary)";
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-pill bg-surface px-2.5 py-1 text-xs font-semibold text-ink ring-1 ring-line", className)}>
      <span className="size-2 rounded-full" style={{ background: dot }} aria-hidden />
      {status}
    </span>
  );
}

/** The twelve layers in four planes, as a school sees them. */
export function PlaneGrid() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {PLANES.map((p, i) => (
        <Reveal key={p.key} delay={i * 0.06} className="card h-full overflow-hidden">
          <div className="p-6" style={{ background: p.tint }}>
            <h3 className="font-display text-xl font-semibold text-ink">{p.name}</h3>
            <p className="mt-0.5 text-ink-2">{p.school}</p>
          </div>
          <ul className="divide-y divide-line">
            {p.layers.map((l) => (
              <li key={l.n} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="flex gap-3">
                  <span className="pt-0.5 font-mono text-xs text-muted">{l.n}</span>
                  <div>
                    <p className="font-semibold text-ink">{l.name}</p>
                    <p className="mt-0.5 text-[0.95rem] text-muted">{l.line}</p>
                  </div>
                </div>
                <StatusPill status={l.status} className="w-fit shrink-0 self-start" />
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}

/** The school motion as a static, linkable list (no script). */
export function MotionList({ current }: { current?: number }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {MOTION.map((m, i) => (
        <li key={m.n}>
          <Reveal delay={i * 0.04} className="h-full">
            <SmartLink
              href={m.href}
              aria-current={current === m.n ? "step" : undefined}
              className={clsx("card card-hover flex h-full gap-4 p-5", current === m.n && "ring-2 ring-primary")}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-highlight font-display font-semibold text-ink">{m.n}</span>
              <span className="flex flex-col">
                <span className="font-display font-semibold text-ink">{m.title}</span>
                <span className="mt-0.5 text-[0.95rem] text-muted">{m.line}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-ink">
                  {m.cta} <ArrowRight className="size-4" aria-hidden />
                </span>
              </span>
            </SmartLink>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/** Illustrative termly report: one class, by level and stage. */
export function TermlyReport() {
  const r = REPORT_SAMPLE;
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line p-5">
        <p className="font-display font-semibold text-ink">Term 2 report · {r.cls}</p>
        <Tag>Illustrative</Tag>
      </div>
      <dl className="divide-y divide-line">
        <div className="flex items-baseline justify-between gap-4 p-5">
          <dt className="text-ink-2">Students</dt>
          <dd className="font-display text-2xl font-semibold text-ink">{r.students}</dd>
        </div>
        {r.rows.map((row) => {
          const s = STAGE_META.find((x) => x.key === row.stage);
          return (
            <div key={row.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 p-5">
              <dt className="flex items-center gap-2 text-ink-2">
                <span className="size-2.5 rounded-full" style={{ background: s?.color ?? "var(--ink)" }} aria-hidden />
                {row.label}
              </dt>
              <dd className="font-display text-2xl font-semibold text-ink">{row.n}</dd>
              <span className="col-span-2 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                <span className="block h-full rounded-full" style={{ width: `${(row.n / r.students) * 100}%`, background: s?.color ?? "var(--ink)" }} />
              </span>
            </div>
          );
        })}
      </dl>
      <p className="border-t border-line p-5 text-sm text-muted">By class, level and stage. Never a ranking of children. No marks for Classes 1–2.</p>
    </div>
  );
}

/** The indicative price book, excl. GST. */
export function PriceBook() {
  return (
    <div>
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
        <table className="w-full min-w-[560px] text-left">
          <caption className="sr-only">Indicative prices for schools, excluding GST</caption>
          <thead>
            <tr className="border-b border-line text-sm text-muted">
              <th scope="col" className="p-4 font-semibold">Item</th>
              <th scope="col" className="p-4 font-semibold">For</th>
              <th scope="col" className="p-4 font-semibold">Indicative price</th>
            </tr>
          </thead>
          <tbody>
            {PRICE_BOOK.map((r) => (
              <tr key={r.item} className="border-b border-line last:border-0">
                <th scope="row" className="p-4 font-medium text-ink">{r.item}</th>
                <td className="p-4 text-ink-2">{r.who}</td>
                <td className="p-4">
                  <span className="font-display font-semibold text-ink">{r.price}</span>
                  <span className="block text-sm text-muted">{r.basis}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 rounded-[var(--radius-card)] bg-highlight/60 p-5 font-display text-lg font-semibold text-ink">{TYPICAL_SCHOOL}</p>
      <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
        <Tag>Indicative</Tag> Rupee bands, excl. GST. Your school is quoted after a demo.
      </p>
    </div>
  );
}

/** Five ways to pay, plus the scheme map. */
export function WaysToPay() {
  return (
    <>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {WAYS_TO_PAY.map((w, i) => (
          <Reveal key={w.title} delay={i * 0.05} className="card h-full p-5">
            <span className="font-mono text-xs text-muted">0{i + 1}</span>
            <h3 className="mt-1 font-display text-lg font-semibold text-ink">{w.title}</h3>
            <p className="mt-1 text-[0.95rem] text-ink-2">{w.line}</p>
            <p className="mt-3 text-sm text-muted">Best for: {w.best}</p>
          </Reveal>
        ))}
      </ol>
      <div className="mt-6 card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-ink">Which scheme could pay for this?</p>
          <p className="mt-1 text-muted">We help you map your plan to a scheme and prepare the paperwork. We do not claim to be empanelled under any of them.</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {SCHEMES.map((s) => (
            <li key={s} className="rounded-pill bg-surface-2 px-3 py-1.5 text-sm font-medium text-ink">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** The published trust commitments. */
export function TrustTable() {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
      <table className="w-full min-w-[560px] text-left">
        <caption className="sr-only">Our published trust commitments</caption>
        <thead>
          <tr className="border-b border-line text-sm text-muted">
            <th scope="col" className="p-4 font-semibold">Area</th>
            <th scope="col" className="p-4 font-semibold">Our commitment</th>
            <th scope="col" className="p-4 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {TRUST_COMMITMENTS.map((t) => (
            <tr key={t.area} className="border-b border-line last:border-0">
              <th scope="row" className="p-4 font-medium text-ink">{t.area}</th>
              <td className="p-4 text-ink-2">{t.promise}</td>
              <td className="p-4">
                <StatusPill status={t.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The rule printed on every lab specification sheet. */
export function LabRule({ className }: { className?: string }) {
  return (
    <div className={clsx("flex gap-4 rounded-[var(--radius-card)] bg-inverse p-6 text-inverse-ink md:p-8", className)}>
      <BadgeCheck className="mt-0.5 size-7 shrink-0 text-highlight" aria-hidden />
      <div>
        <p className="font-display text-xl font-semibold md:text-2xl">{LAB_RULE}</p>
        <p className="mt-2 opacity-80">A lab without certified teachers is a storeroom. So C1 is free for every teacher, and C2 is included in your partnership.</p>
      </div>
    </div>
  );
}

/** "One partnership, everything your school needs" band. */
export function OnePartnerBand({ dark = false }: { dark?: boolean }) {
  return (
    <section className={clsx("py-14 md:py-20", dark ? "bg-inverse text-inverse-ink" : "bg-surface-2/60")}>
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-3xl gap-4">
          <Handshake className={clsx("mt-1 size-8 shrink-0", dark ? "text-highlight" : "text-ink")} aria-hidden />
          <p className={clsx("font-display text-xl font-semibold leading-snug md:text-2xl", !dark && "text-ink")}>{ONE_PARTNER}</p>
        </div>
        <SmartLink href="/ecosystem" className={clsx("inline-flex min-h-11 shrink-0 items-center gap-1.5 font-semibold underline-offset-4 hover:underline", dark ? "text-highlight" : "text-ink")}>
          See everything included <ArrowRight className="size-4" aria-hidden />
        </SmartLink>
      </Container>
    </section>
  );
}

/** Short safety line for lab and manager pages. */
export function SafetyLine({ className }: { className?: string }) {
  return (
    <p className={clsx("inline-flex items-start gap-2 text-sm text-muted", className)}>
      <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden /> No AI accounts for Classes 1–5. Teacher-owned accounts to 18. Parent consent first. Data in India, never used to train models.
    </p>
  );
}
