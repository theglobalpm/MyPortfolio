# GlobalPMTeky — Product Management Portfolio

A Next.js portfolio site built from the GlobalPMTeky PRD and ready to deploy on Vercel. It has a monochrome dark design with a mesh background, five case studies, product thinking, experience, research, a CV download, contact links, SEO and analytics.

All content lives in `content/`. To update the site you edit those files and push. You never need to touch the page code.

---

## 1. Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build; lists any placeholders you still need to fill in
```

You need Node.js 20.9 or newer.

## 2. Deploy to Vercel

**Option A: GitHub (recommended, so every push redeploys the site)**
1. Push this folder to a new GitHub repository.
2. At vercel.com, choose **Add New → Project** and import the repository. Vercel detects Next.js automatically, so you don't need to change any settings.
3. Click **Deploy**.

**Option B: CLI**
```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

**After the first deploy:**
- **Project → Settings → Environment Variables:** add `NEXT_PUBLIC_SITE_URL` = your final URL (for example `https://globalpmteky.com`). The sitemap, canonical URLs and social previews use it. Then redeploy.
- **Project → Analytics:** click **Enable**. Page views (including views of each case study page) work on every plan. The custom events (`cv_download`, `contact_click`, `linkedin_click`, `case_study_view`) need a plan that includes custom events. Vercel Analytics doesn't use cookies.
- **Project → Settings → Domains:** connect your domain if you have one. Vercel serves the site over HTTPS automatically.

## 3. Before launch checklist

`npm run build` prints a list of every placeholder that is still unfilled. Values containing `REPLACE` are hidden on the live site until you fill them in, so nothing broken appears in public.

| What | Where |
|---|---|
| Public name (GlobalPMTeky or your own name), email, LinkedIn | `content/site.json` |
| Your real CV | Replace `public/cv/GlobalPMTeky-CV.pdf` (keep the name, or change `cv.path`) |
| Employment periods, Juduh and Creative Bits AI details, verified achievements | `content/experience.json` |
| Previous qualifications, certifications, MBA research title | `content/education.json` |
| Tools you have really used (optional) | `content/capabilities.json` → `tools` |
| **Each case study:** `status`, `timeframe`, every claim, then `reviewed: true` | `content/case-studies/*.md` |

**About the case studies.** They were drafted from the PRD focus areas. Check every statement against what really happened and remove anything confidential. The statuses below are placeholders that show the four badge styles. Set each one to the project's true status:

- Performance Management: `in-progress`
- Billing & Payments: `released`
- Asset Management: `tested`
- Issue Tracker: `released`
- Subscriptions & Activation: `proposed`

While a case study has `reviewed: false`, it shows a "Draft" note. Outcomes are written as *measures being tracked*, never as results. Add `metrics` with `kind: validated` only for numbers you can evidence. Use `kind: target` for goals: they display with a dashed border and the label "Target — not yet achieved".

## 4. Editing content

```
content/
  site.json            name, headline, intro, email, LinkedIn, location, CV path
  experience.json      roles (most recent first)
  capabilities.json    skill categories and toolkit
  education.json       degrees, certifications, research interests, MBA research
  thinking.json        product-thinking principles and the 6-step methodology
  case-studies/*.md    one Markdown file per case study (front matter + 15 sections)
  articles/*.md        research and thought-leadership posts
```

- **Add a case study:** copy `case-studies/_template.md`, give the copy a name that doesn't start with `_`, and fill it in. Each `##` heading becomes a section and an entry in the sticky table of contents. Put images in `public/images/<project>/` and reference them like this: `![Alt text](/images/<project>/file.png)`.
- **Publish an article:** add `articles/my-post.md` with `title`, `date`, `summary`, `tags` and `draft: false`. Posts with `draft: true` are hidden.
- **Replace the CV:** overwrite the PDF and update `cv.updated` in `site.json`.

## 5. What's included

- **Pages:** Home, Case Studies (index and 5 detail pages), Product Thinking, Experience, Research (index and articles), Contact, and a 404 page.
- **SEO:** per-page titles and descriptions, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD (Person and Article) and a generated social-preview image.
- **Accessibility:** skip link, semantic headings, keyboard-visible focus, labelled controls and status badges, reduced-motion support, and an AA-contrast monochrome palette. Statuses are told apart by shape as well as label, never by colour.
- **Performance:** fully static pages, a self-hosted Geist font, a CSS-only background (no images), and only one third-party script (Vercel Analytics).
- **Security headers:** set in `next.config.mjs`.

## Tech

Next.js 16 (App Router) · React 19 · TypeScript · Geist font · gray-matter + marked for Markdown · @vercel/analytics.
