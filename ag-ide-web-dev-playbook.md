# AG IDE Web Dev Playbook

A single, deduplicated rules and workflow file for **Antigravity IDE**. It combines lean, spec-first engineering with a strict three-stage design pipeline (**Designer -> Animator -> Reviewer**) so every site feels custom-built, loads fast, and avoids generic AI templates.

## Core Stack & Deployment Defaults

| Site Type | Stack | Hosting |
| :--- | :--- | :--- |
| One-page static brochure | Plain HTML, CSS, JS (GSAP or Three.js via CDN) | GitHub Pages or Cloudflare Pages |
| Commercial, multi-page, or dynamic site | Astro (or Next.js) with npm packages | Cloudflare Pages or Workers Static Assets (Git-connected) |
| Custom domain & dynamic APIs | Astro + Workers API routes / embeds + optional Terraform `main.tf` | Cloudflare free commercial tier |

## Phase 0: Spec-First Planning

Lock down scope, page sections, user goals, and acceptance criteria before generating any code. Separating the spec from the coding loop prevents rework and filler.

* **Spec Kit:** `https://github.com/github/spec-kit`

### Checklist Before Coding

1. Write a short project spec covering audience, core offer, required pages/sections, and verified copy sources.
2. Define acceptance criteria (responsive breakpoints, target performance, contact or booking flow, domain).
3. Keep verified facts, pricing, and contact details explicit. Never invent testimonials, metrics, or placeholder star ratings.

## Phase 1: Lean Coding & Token Reduction

Keep agent edits tight and context windows compact. Only modify lines needed for the current task, avoid speculative abstractions, and do not stack multiple competing token tools on a small repo.

| Tool | Purpose | Reference |
| :--- | :--- | :--- |
| **PonyTail** | Avoid unnecessary lines and code bloat | `https://github.com/DietrichGebert/ponytail` |
| **OpenHuman** | Lean agent output (similar goal to PonyTail) | `https://github.com/tinyhumansai/openhuman` |
| **Graphify** | Reduce token usage on larger codebases | `https://github.com/safishamsi/graphify` |
| **HeadRoom** | Save context tokens for AI coding agents | `https://github.com/headroomlabs-ai/headroom` |

Default rule: start with one lean-coding tool and one verification step per task.

## Stage 1: The Designer (Before You Build)

Never jump straight into full-page code. Lock down visual taste, hierarchy, and real imagery first.

1. Propose **three distinct visual directions** tailored to the business (color palette, font pairing, layout structure, mood/texture) and pick one before coding.
2. Build the hero / above-the-fold section first to confirm visual tone before expanding to the rest of the page.
3. Use real photography and verified copy only.
4. Plan mobile, tablet, and desktop layouts from the start.

### Designer Skills (CLI)

* **Hallmark** (`usehallmark.com`): `npx skills add nutlope/hallmark -g`
* **Frontend Design:** `npx skills add anthropics/skills --skill frontend-design`
* **Taste:** `npx skills add Leonxlnx/taste-skill`
* **UI UX Pro Max:** `npx skills add nextlevelbuilder/ui-ux-pro-max-skill`
* **Superdesign:** `npx skills add superdesigndev/superdesign-skill`

### Designer Context & UI MCP Servers

Connect verified UI references instead of guessing component APIs or spacing.

* **21st.dev MCP (UI components):** `https://21st.dev/mcp`
* **designmd.ai MCP (design-system Markdown):** `https://designmd.ai/mcp`
* **Figma MCP Server (Figma-to-code context):** `https://developers.figma.com/docs/figma-mcp-server/`
* **Name That UI (UI pattern vocabulary):** `https://namethatui.com/`
* **AI for UI skills:** `https://aiforui.dev/skills`

Note: React-specific component libraries require a framework such as Astro or Next.js. Plain CSS, GSAP, and Three.js work anywhere via CDN.

## Stage 2: The Animator (While You Build)

Follow the **one moving moment per page** rule. Choose one signature interaction or scroll reveal that elevates the page, and keep every other element calm.

1. Describe **what will move and why** before writing animation code.
2. Use **GSAP** (CDN `<script>` for static HTML, or npm package in Astro/Next.js) for scroll reveals, pinned sections, and tactile hover states.
3. Use CSS transitions for minor micro-interactions and **Three.js** only when the page genuinely calls for 3D.
4. Test scrolling on mobile viewports for zero layout jumps, clipping, or flicker.

### Animator Skills & Motion Reference

* **GSAP skills (official):** `npx skills add greensock/gsap-skills`
* **genjutsu (`cast`, `paint`, `bunshin`):** `npx skills add https://genjutsu.athevon.dev -g`
* **Emil Kowalski's skills:** `npx skills add emilkowalski/skills`
* **Three.js skills:** `npx skills add cloudai-x/threejs-skills`
* **Kinetics (motion reference):** `https://kinetics.colorion.co/`

## Stage 3: The Reviewer & Browser Verification (After It's Built)

Audit the finished site in a real browser and strip out generic AI-generated tells before shipping.

1. Score visual quality across layout rhythm, typography contrast, color restraint, imagery authenticity, mobile usability, and motion subtlety.
2. Remove common AI tells: unprompted purple or rainbow gradient banners, excessive sparkle icons, repetitive emoji cards, weak button hierarchy, cluttered borders, and cramped mobile padding.
3. Keep strong sections intact and record concrete before/after fixes.
4. Verify layout, links, forms, interactions, and edge cases in an automated browser pass.

### Reviewer & Testing Tools

* **unslop-anything:** `npx unslop-anything` (`https://github.com/erkamyaman/unslop-anything`)
* **Impeccable:** `npx skills add pbakaus/impeccable`
* **Playwright MCP:** `https://playwright.dev/mcp/introduction`

## Execution Rules & Gotchas

* **Never mix layers while debugging:** Lock layout (Stage 1) before adding motion (Stage 2), and run review and browser checks (Stage 3) last.
* **No duplicate tooling:** Attach only the MCP servers needed for the current task.
* **IDE handoff standard:** Provide copy-ready file structure, exact package installs or CDN tags, and concise section specs.
* **Pre-ship gate:** Do not deploy until Stage 3 visual review and Playwright MCP checks pass on both mobile and desktop viewports.