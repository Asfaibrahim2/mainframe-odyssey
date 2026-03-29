# Mainframe Odyssey

My entry for **Frontend Odyssey**, **Theme 3 — Inside a Computer**.

It’s a scrolling story that walks through what’s inside a PC (motherboard, PSU, CPU, RAM, GPU, storage, network). There’s a 3D background that changes per section, little insight cards you can flip, a quiz at the end, and you can switch the text between beginner / intermediate / advanced if you want more or less detail.

---

## Links for submission

I still need to paste my real URLs here after I deploy:

- GitHub repo: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`
- Live site (Vercel or whatever I use): `https://YOUR_DEPLOY_URL`

---

## Blurb for the organizers (~200–300 words)

You can copy this straight into the form if it fits their word limit.

Mainframe Odyssey is my take on Theme 3, Inside a Computer. I didn’t want it to feel like a boring slideshow of diagrams, so I built something you actually scroll through like a story. The idea is you move from the motherboard and power, through the CPU and RAM, then the GPU and storage, and end on networking before a short quiz.

Scroll does most of the work: when you move down the page, new text and UI fade in using GSAP, and there’s a parallax layer in the background so it doesn’t feel totally flat. Each chapter has a React Three Fiber scene behind the text (I lazy-loaded the 3D part so the first load isn’t as heavy). You can drag a “signal clarity” slider that affects both the glass UI and how bright the scene feels, flip insight cards for extra takeaways, and poke the little hotspot nodes in the 3D view for more detail. There’s a starter boot screen, typed text in places, and a bottom nav so you can jump sections; arrow keys also move between chapters on a keyboard.

I tried to keep accessibility in mind too: skip link, a live region that announces the chapter, and reduced motion respects system settings where I could. The stack is React, TypeScript, Vite, GSAP, Framer Motion, and three.js via R3F. Overall I wanted something that looks polished but still reads clearly — fun visuals, but the explanation comes first.

---

## How to run it on your machine

```bash
npm install
npm run dev
```

Then open whatever URL Vite prints (usually `http://localhost:5173`).

To check the production build locally:

```bash
npm run build
npm run preview
```

---

## Deploying (what I used / what works)

**Vercel:** Push the repo to GitHub, connect it on vercel.com, make sure it’s a Vite project. Build command `npm run build`, output folder `dist`. That’s it for a normal setup.

**Netlify:** Same idea — build `npm run build`, publish `dist`. There’s a `netlify.toml` in the repo that already sets that up.

**GitHub Pages:** You have to set `base` in `vite.config.ts` to match the repo name (see Vite docs), then build and upload `dist`. I didn’t use Pages for the main demo but it should work if you need it.

---

## Tech I used

React 19, TypeScript, Vite, GSAP + ScrollTrigger, Framer Motion, React Three Fiber / drei / three.js (postprocessing for bloom etc.).

---

## License

No proper license picked yet — this is mainly for the hackathon submission. I’ll add one later if I keep the repo public long term.
