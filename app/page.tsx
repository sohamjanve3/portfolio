import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { Header, Footer, GithubIcon, LinkedinIcon } from "@/components/Chrome";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-5">
        {/* Hero */}
        <section className="relative pt-20 pb-16 sm:pt-28">
          <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" />
          <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-strong" />
            Open to Product Manager roles
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            {profile.tagline}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              See the work
            </Link>
            <a
              href={profile.links.linkedin}
              aria-label="LinkedIn"
              className="rounded-full border border-border p-2.5 text-muted transition-colors hover:text-foreground"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={profile.links.github}
              aria-label="GitHub"
              className="rounded-full border border-border p-2.5 text-muted transition-colors hover:text-foreground"
            >
              <GithubIcon size={18} />
            </a>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-20 py-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
            <p className="text-sm text-faint">{projects.length} products · all shipped solo</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="card-hover group flex flex-col rounded-2xl border border-border bg-surface p-6"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-accent">
                    {p.category}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-faint transition-colors group-hover:text-accent"
                  />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.tagline}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4">
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-base font-semibold text-foreground">{m.value}</div>
                      <div className="text-[11px] uppercase tracking-wide text-faint">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="scroll-mt-20 py-12">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight">How I think</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.principles.map((pr, i) => (
              <div key={pr.title} className="rounded-2xl border border-border bg-surface p-6">
                <div className="mb-3 text-sm font-mono text-accent">0{i + 1}</div>
                <h3 className="font-semibold tracking-tight">{pr.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pr.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
