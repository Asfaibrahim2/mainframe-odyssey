# Mainframe Odyssey

**Frontend Odyssey · Theme 3 — Inside a Computer**  
An immersive, scroll-driven story through the PC: motherboard, power, CPU, RAM, GPU, storage, and networking—with 3D scenes, insight cards, and a conclusion quiz.

---

## Submit this hackathon (checklist)

Before you submit, **replace the placeholders** with your real links.

| Deliverable | Your link |
|-------------|-----------|
| **GitHub repository** | `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME` |
| **Live site** (Vercel, Netlify, or GitHub Pages) | `https://YOUR_DEPLOY_URL` |

**Suggested flow:** push this repo to GitHub → connect the repo to **Vercel** or **Netlify** (see below) → copy the production URL → paste both links into the submission form.

---

## Project description (200–300 words — copy for organizers)

**Mainframe Odyssey** is an interactive storytelling site built for **Theme 3: Inside a Computer**. Instead of a static explainer, users explore a **five-part narrative arc**—Hero, Introduction, Exploration, Insight, and Conclusion—while scrolling through how real hardware fits together: the motherboard as platform, the PSU as stable power, the CPU and RAM as thinking and workspace, the GPU as massively parallel work, storage as persistence, and the network as the machine’s bridge to the world.

**Scroll** is the main mechanic: **GSAP ScrollTrigger** reveals chapter content as you move; a **Framer Motion** parallax field responds to scroll progress; a top **progress bar** and sticky **story-beat rail** (on large screens) keep orientation. Each chapter pairs short text at **three depth levels** (beginner, intermediate, advanced) with a **React Three Fiber** scene—lazy-loaded so the first load stays lighter—and **Insight** flip cards for deliberate “aha” moments.

**Interaction** goes beyond reading: a **signal clarity** slider ties UI glass and 3D lighting together; **visual boost** dials up motion for demos; **blueprint nodes** in the 3D view expose detail on click or hover; the bottom **HUD** jumps between sections; **arrow keys** move chapter to chapter; a short **quiz** closes the story. **Accessibility** is considered with a skip link, polite live updates for the current chapter, visible focus states, and reduced-motion-friendly treatment for parallax, the hero neural loop, and flip cards.

**Design process:** lock the story spine and learning goals first, match each beat to a simple 3D metaphor, then layer motion only where it supports comprehension—cool visuals, but readability and narrative come first.

---

## Mandatory requirements (Frontend Odyssey)

| Requirement | Met by |
|-------------|--------|
| ≥5 sections, cohesive narrative | Prologue + 7 chapters + quiz; **five-beat** rail maps Hero → Conclusion |
| ≥2 scroll-based effects | Scroll-triggered **reveals** + scroll-linked **parallax** (+ progress bar) |
| ≥3 interactive elements | Depth toggle, clarity slider, visual boost, insight cards, HUD, 3D nodes, quiz, keyboard nav |
| ≥3 animations | Boot loader, typing, parallax, GSAP staggers, scanline, neural loop, 3D motion, flip cards |
| Responsive layout | Reflows header, HUD, quiz grid; rail hidden on small viewports |
| Allowed stack | React, TypeScript, GSAP, Three.js / R3F, Framer Motion, CSS |

---

## Deploy (pick one)

### Vercel (recommended)

1. Push this project to GitHub.  
2. [vercel.com](https://vercel.com) → **Add New Project** → import the repo.  
3. Framework: **Vite** (auto-detected).  
4. Build command: `npm run build` · Output directory: `dist`  
5. Deploy → copy the **Production** URL into the table above.

### Netlify

1. Push to GitHub.  
2. [netlify.com](https://netlify.com) → import repo.  
3. Build: `npm run build` · Publish: `dist`  
4. (Optional) `netlify.toml` in this repo already sets build/publish and asset caching.

### GitHub Pages (project site)

1. In `vite.config.ts`, set `base` to your repo path, e.g. `base: '/YOUR_REPO_NAME/'`.  
2. `npm run build`  
3. Deploy the `dist` folder with your usual Pages action or branch.

---

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

**Production build & preview:**

```bash
npm run build
npm run preview
```

---

## Tech stack

React 19 · TypeScript · Vite · GSAP + ScrollTrigger · Framer Motion · React Three Fiber · drei · postprocessing · Three.js

---

## License

Submission for **Frontend Odyssey**; adjust or add a license when you publish publicly.
