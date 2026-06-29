import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects, getProject } from "@/lib/projects";
import { Header, Footer } from "@/components/Chrome";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.name} — Case study`, description: p.tagline };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 pt-12">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={15} /> All work
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-border pb-8">
          <span className="text-xs font-medium uppercase tracking-wider text-accent">
            {project.category}
          </span>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-3 text-lg text-muted">{project.oneLiner}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-faint">Role</dt>
              <dd className="mt-0.5 text-sm">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-faint">Timeframe</dt>
              <dd className="mt-0.5 text-sm">{project.timeframe}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-faint">Stack</dt>
              <dd className="mt-0.5 text-sm">{project.stack.slice(0, 3).join(", ")}</dd>
            </div>
          </dl>

          {project.links && project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
                >
                  {l.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </header>

        {/* Key outcomes — front-loaded */}
        <section className="mt-8 rounded-2xl border border-accent-strong/30 bg-surface p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
            Key outcomes
          </h2>
          <div className="mt-4 flex flex-wrap gap-6">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-2xl font-semibold">{m.value}</div>
                <div className="text-xs uppercase tracking-wide text-faint">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Problem */}
        <Section title="The problem">
          <p className="leading-relaxed text-muted">{project.problem}</p>
        </Section>

        {/* Approach */}
        <Section title="What I did">
          <ul className="space-y-3">
            {project.approach.map((a, i) => (
              <li key={i} className="flex gap-3 leading-relaxed text-muted">
                <Check size={18} className="mt-1 shrink-0 text-accent" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Outcomes */}
        <Section title="Outcomes">
          <ul className="space-y-3">
            {project.outcomes.map((o, i) => (
              <li key={i} className="flex gap-3 leading-relaxed text-muted">
                <ArrowRight size={18} className="mt-1 shrink-0 text-accent" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Product thinking */}
        <Section title="Product thinking">
          <p className="rounded-2xl border border-border bg-surface p-6 leading-relaxed text-muted italic">
            {project.thinking}
          </p>
        </Section>

        {/* Full stack */}
        <Section title="Built with">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </Section>

        {/* Next project */}
        <Link
          href={`/work/${next.slug}`}
          className="card-hover mt-16 flex items-center justify-between rounded-2xl border border-border bg-surface p-6"
        >
          <div>
            <div className="text-xs uppercase tracking-wide text-faint">Next project</div>
            <div className="mt-1 text-lg font-semibold">{next.name}</div>
          </div>
          <ArrowRight className="text-accent" />
        </Link>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
