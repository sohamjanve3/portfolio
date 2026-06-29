# Portfolio — Soham Janve

A fast, scannable product-manager portfolio built with **Next.js 16 (App Router) + Tailwind v4**.
The site itself is a work sample: hand-built, statically generated, deploys free to Vercel.

## Structure

```
app/
  layout.tsx            # metadata + fonts
  globals.css           # theme tokens (dark)
  page.tsx              # home: hero, selected work, "how I think"
  work/[slug]/page.tsx  # case-study template (Problem → Role → Outcomes)
components/
  Chrome.tsx            # Header, Footer, inline GitHub/LinkedIn icons
lib/
  profile.ts            # YOUR details — name, links, principles (edit this)
  projects.ts           # all case-study content (edit this)
```

All content lives in `lib/profile.ts` and `lib/projects.ts`. No copy is hardcoded in components.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000  (preview here uses --port 3001)
npm run build        # production build
```

## Before you ship — a short checklist

1. **`lib/profile.ts`** — confirm name, role, tagline, email, LinkedIn, GitHub.
2. **Resume** — drop your PDF at `public/resume.pdf` (the Resume buttons point at `/resume.pdf`).
3. **Metrics** — `lib/projects.ts` uses honest, capability-based numbers reconstructed from each
   repo. Replace any with real usage data (users, time saved, conversion) as you get it — recruiters
   weight quantified outcomes most.
4. **Live/demo links** — add a `links: [{ label, href }]` array to any project in `lib/projects.ts`
   to surface a "View live" / "GitHub" button on its case study (e.g. AI Product Roast is public).

## Deploy (Vercel, free)

```bash
npm i -g vercel
vercel            # follow prompts; framework auto-detected as Next.js
```

Then add the production URL to your resume header, LinkedIn "Featured", and cold outreach.

## Notes

- Brand icons (GitHub/LinkedIn) are inlined as SVG in `components/Chrome.tsx` because
  `lucide-react` v1 removed brand glyphs. All other icons come from lucide.
- The font is the system sans stack (no network font fetch), so it builds offline.
