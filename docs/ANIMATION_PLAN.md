# Website animation plan (copycat-crowd-marketing)

This is a hand-off for the agent doing the work, such as Antigravity. The goal is to make the
website feel alive and match the game's cartoon style (bouncy, squashy, playful), without making it
slow and without hurting SEO.

> ## READ THIS FIRST: the progress tracker (if you hit a limit or stop)
>
> - **When you start a session**, open the **PROGRESS** table at the bottom of this file.
>   - Continue from the first task that is not `DONE`.
>   - If a task is `IN PROGRESS`, run `git status` and `git diff`, then finish that task or redo it.
>     Never start a second task while one is `IN PROGRESS`.
> - **For each task:**
>   1. Set its status to `IN PROGRESS` and save this file.
>   2. Do the task.
>   3. Run the task's check.
>   4. Set its status to `DONE`, fill in the date and a short note, and save this file.
>   5. Commit the code together with this file:
>      `git add -A src docs && git commit -m "anim: <task id> <title>"`.
> - **One task = one commit.** If you stop mid-task, the last commit is always a working state and
>   the table shows exactly where to continue.
> - **If a task can't be done**, set it to `BLOCKED`, write why in Notes, and move to the next task.
> - **The owner reads only this table to see what is finished.** Keep it accurate.

---

## 0. Setup (do once)

- **Repo:** `E:/Hasan_work/copycat-crowd-marketing`.
- **Branch:** `feature/site-animations`. Work and commit only on this branch.
  - Never commit to `main` and never merge; the owner merges.
  - **Do not push** unless the owner asks.
- **Commands:**
  - `npm run dev` (http://localhost:3005) to look at the site.
  - `npm run build` to check the site builds without errors.
- **Security:** do **not** run any script that isn't in `package.json` (no `node init`, no
  `node service`, no `npx <unknown>`). This repo had malware before. Install nothing new except
  what is listed in rule R6.
- **Uncommitted changes:** if `git status` shows changes you didn't make (for example in
  `src/components/HowItWorks.tsx`), **don't commit them and don't revert them**. Leave them alone
  and say so in the Notes of task A0.

## 1. Rules (every task)

| # | Rule | Why |
|---|---|---|
| R1 | **Content is visible without JavaScript.** Scroll-reveal may start hidden **only** when JS has added the `js-anim` class to `<html>`. Never `opacity:0` in plain CSS or in server-rendered `style`. | Google and AI crawlers must see all text. This was the SEO fix. |
| R2 | **Respect reduced motion.** Everything goes inside `@media (prefers-reduced-motion: no-preference)`, or is turned off in `@media (prefers-reduced-motion: reduce)`. In JS, check `matchMedia('(prefers-reduced-motion: reduce)')`. | Accessibility. Some people get motion sick. |
| R3 | **Animate only `transform` and `opacity`** (and `filter` for small elements). Never `width`, `height`, `top`, `left`, `margin` or `box-shadow` in a loop. | Keeps 60 fps on cheap Android phones. |
| R4 | **No layout shift.** An animation must not move other content. Reserve space first. | Core Web Vitals (CLS) affect Google ranking. |
| R5 | **Short and snappy.** UI feedback takes 120–250 ms; entrances take 400–700 ms; a stagger is 60–90 ms per item. Use `cubic-bezier(.34,1.56,.64,1)` for "bouncy pop" and `ease-out` for fades. No entrance animation over 900 ms. | It matches the game. Slow animations feel laggy. |
| R6 | **No heavy libraries.** Use CSS keyframes, Tailwind, `IntersectionObserver`, and the existing `canvas-confetti`. Do **not** add framer-motion, GSAP, lottie or three.js. | Page weight and speed. |
| R7 | **Infinite loops pause when off-screen or when the tab is hidden.** Use the `.paused` class (task A1) or `animation-play-state`. Don't run more than about 6 looping animations on screen at once. | Battery and CPU. |
| R8 | **Text stays exactly the same.** This job is animation only. Don't change wording, numbers, links, metadata, JSON-LD or images. | The text was fact-checked against the game. |
| R9 | **Keyboard and screen readers still work.** Decorative animated elements get `aria-hidden`. Focus outlines stay visible. Nothing important appears only on hover. | Accessibility. |
| R10 | **Put shared keyframes in `src/app/globals.css`** under a `/* === Animations: <task id> === */` comment, so they can be found and removed. | Easy to review. |

## 2. Tasks

Each task has an **ID**, the **files** it touches, **what to build** and a **check** to pass
before marking it `DONE`.

### Phase A: foundation (do first, in order)

**A0. Baseline**
- Run `npm run build`; it must pass.
- Take screenshots of the home page at 390×844 (phone), 1024×768 and 1440×900 before any change,
  saved to `docs/anim-shots/before/` (any screenshot method works).
- Note the Lighthouse Performance and CLS scores for mobile (Chrome DevTools, Lighthouse, Mobile).
- *Check:* the build passes, the screenshots are saved and the scores are written in the Notes.

**A1. Animation helpers**
- New `src/components/anim/Reveal.tsx` ("use client"): wraps children and uses one shared
  `IntersectionObserver` (threshold 0.15, `rootMargin: "0px 0px -10% 0px"`).
  - When the element enters the viewport, it adds `is-in`, then stops observing it (it reveals once).
  - Props: `as` (default `div`), `variant` (`up` | `fade` | `pop` | `left` | `right`), `delay` (ms),
    `stagger` (ms, applied to direct children through a `--i` CSS variable), `className`.
- New `src/components/anim/MotionRoot.tsx` ("use client"):
  - On mount, adds `js-anim` to `<html>`, unless reduced motion is on.
  - Adds `.paused` to `<html>` when `document.hidden`.
- Add `<MotionRoot />` in `src/app/layout.tsx` inside `<body>`. This is the only change allowed in
  layout.tsx.
- `globals.css`:
  - `.js-anim .reveal { opacity:0; transform: translateY(24px) }`, plus a variant per type.
  - `.reveal.is-in { opacity:1; transform:none; transition: … }`, with the delay set to
    `calc(var(--i,0) * var(--stagger,70ms))`.
  - `.paused * { animation-play-state: paused !important }`.
  - A reduced-motion block that turns everything off.
- *Check:*
  - With JS disabled (DevTools, Disable JavaScript), all text is visible.
  - With reduced motion emulated (DevTools, Rendering), nothing moves.
  - `npm run build` passes.

**A2. Pause off-screen loops**
- New `src/components/anim/useInView.ts`, a hook that returns whether an element is on screen.
- Use it (or a `data-anim-loop` attribute observed by MotionRoot) so looping animations get
  `animation-play-state: paused` when off-screen. This covers the balloons and clouds in
  `GameBackground.tsx`, the turntable, the aura pulse and the confetti.
- *Check:* in DevTools Performance, scrolling to the FAQ shows no running animations from the hero.

### Phase B: hero and navigation (the first impression)

**B1. Hero entrance** (`Hero.tsx`)
- On load, play this sequence:
  1. The top pill drops in (`pop`, 0 ms).
  2. Headline line 1 slides up (80 ms).
  3. Headline line 2 ("Copy The Moves.") slides up (160 ms). Its gradient slowly shifts
     (`background-position`, 6 s loop, paused per R7).
  4. The paragraph fades in (260 ms).
  5. The buttons pop in (360 ms, staggered).
  6. The screenshot card slides in from the right with a slight tilt that settles to 0
     (300 ms, 700 ms long).
- The hero must be fully visible within 1 s.
- *Check:* no CLS. On reload the hero text never flashes hidden for more than one frame without
  JS (R1).

**B2. Hero screenshot tabs** (`Hero.tsx`)
- Switching between Arena, Aura and Podium cross-fades and scales the image (0.96 → 1, 250 ms).
- The active tab indicator slides between tabs; it's one moving element, not three.
- The tabs auto-advance every 5 s while the hero is on screen. This stops forever once the user
  taps a tab, and is off with reduced motion.
- *Check:* tapping fast through the tabs never shows two images overlapped or a blank frame.

**B3. Play button attention** (`Hero.tsx`, `ProductionCta.tsx`, `Nav.tsx`)
- The Google Play buttons get a soft "breathing" scale (1 → 1.04, 2.4 s) plus a shine sweep
  (a diagonal white gradient passing across every 4 s).
- `.game-btn` press feel, for all buttons site-wide in `globals.css`:
  - Hover: `translateY(-2px)`.
  - Active: `translateY(3px)` with the shadow reduced, so the button looks pressed in. This
    matches the game.
- *Check:* the buttons still look right in the 390 px phone layout, and the focus ring is visible.

**B4. Nav** (`Nav.tsx`)
- After 40 px of scroll the bar shrinks slightly (padding change via transform scale, or a class
  with a transition) and the shadow increases.
- The mobile menu opens with a slide-down and fade (200 ms); menu items stagger in (50 ms).
- The menu icon morphs between ☰ and ✕ with a rotate and cross-fade.
- The logo icon does a little wiggle on hover.
- *Check:* the menu still opens and closes with the keyboard (Enter/Escape), and no content is
  hidden under the bar.

### Phase C: every section (scroll reveal plus one signature effect each)

For each section: wrap the heading in `<Reveal variant="up">` and the card grids in
`<Reveal stagger={80}>`, then add the signature effect.

| ID | File | Signature effect |
|---|---|---|
| C1 | `LiveTicker.tsx` | Smooth continuous marquee: a CSS `translateX` loop on a duplicated row, paused on hover. Each new highlight flashes briefly. |
| C2 | `ReflexChallenge.tsx` | Mini-game juice. Each correct tap does a pop (scale 1.15 → 1) with a +1 float-up. A wrong tap shakes (6 px, 300 ms) with a red flash. The countdown number scales in for each second. On a new best score: `canvas-confetti`, one burst of 80 particles. |
| C3 | `HowItWorks.tsx` | The steps reveal one by one (stagger 120 ms). A dashed connector line draws between the steps using `stroke-dashoffset` on an SVG, or `scaleX` on a div. Step numbers pop. (Check task A0's note first: this file had uncommitted changes from the owner.) |
| C4 | `MovePacks.tsx` | Cards fan in from the centre. On hover or tap, the card lifts (`translateY(-6px) rotate(-1deg)`) and its emoji or icon bounces once. |
| C5 | `CommunityMarket.tsx` | Item cards pop in staggered. A price tag "ka-ching" wiggle on hover. Any rarity glow uses an opacity pulse, not box-shadow (R3). |
| C6 | `Features.tsx` | Icons rotate-pop in (`rotate(-20deg) scale(.6)` → none). On hover the card tilts slightly toward the cursor (max 4°, desktop only, `pointer: fine`). |
| C7 | `Screenshots.tsx` | Thumbnails reveal staggered. The lightbox opens by zooming from the thumbnail (scale and opacity) with a fading backdrop, and slides left/right between images. Swipe on touch is kept or added. Close on Escape. |
| C8 | `ProductionCta.tsx` | The background has slow drifting sparkles (3–5 CSS dots, loop paused off-screen). The heading pops when it enters. The button gets B3's breathing. |
| C9 | `Faq.tsx` | Accordion opens smoothly with the `grid-template-rows: 0fr → 1fr` trick (not height). The chevron rotates 180°. Questions stagger in. |
| C10 | `Footer.tsx` | Fade up. Social and link icons do a small hop on hover. |
| C11 | `GameBackground.tsx` | Audit the existing loops: balloons, clouds, sun pulse, confetti. Keep at most 6 running at once, add the pause from A2, and add slight parallax on scroll (transform on `requestAnimationFrame`, desktop only, off with reduced motion). |

*Check for each C task:*
- The section looks correct at 390×844, 1024×768 and 1440×900.
- With JS off, all content is visible.
- With reduced motion, nothing moves.
- `npm run build` passes.

### Phase D: other pages

**D1.** `src/app/codes/page.tsx`, `privacy/page.tsx` and `terms/page.tsx`: the heading fades up and
the content fades in. Nothing more; these are reading pages.

**D2.** `not-found.tsx`: a fun 404. A bouncing "?" or the app icon doing a confused wobble, and
the "Back home" button with B3's press feel.

**D3.** Page transitions: a simple fade-in of `<main>` on route change (CSS only). Skip it if it
causes any flash.

### Phase E: quality pass (last)

**E1. Performance**
- Run Lighthouse Mobile again. Performance must be **no more than 3 points below** A0's score,
  and **CLS must be at most 0.05**.
- If either is worse, remove or simplify the heaviest effect and write which one in the Notes.

**E2. Devices**
- Check at 360×640, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. Nothing overlaps,
  nothing is cut off, and there is no horizontal scrollbar.
- Save screenshots to `docs/anim-shots/after/`.

**E3. Accessibility**
- Go through the whole page with the keyboard only (Tab, Enter, Escape).
- Check with reduced motion emulated.
- Check with JS disabled; all text must be visible.

**E4. SEO safety**
- View the page source of `/` (Ctrl+U, not DevTools). All headings, FAQ text and the JSON-LD
  must be present in the HTML and **not** have `opacity:0` inline.
- `npm run build` passes with no new warnings.

**E5. Hand-over**
- Make sure every row in PROGRESS is `DONE` or `BLOCKED` with a reason.
- Write a 5-line summary at the very bottom: what was added, the before and after Lighthouse
  scores, and anything the owner should look at.
- Do not push and do not merge.

---

## PROGRESS (update after every task, see "READ THIS FIRST")

Status values: `TODO` · `IN PROGRESS` · `DONE` · `BLOCKED`

| ID | Task | Status | Date | Commit | Notes |
|---|---|---|---|---|---|
| A0 | Baseline (build, screenshots, Lighthouse) | TODO | | | |
| A1 | Animation helpers (Reveal, MotionRoot, CSS) | TODO | | | |
| A2 | Pause off-screen loops | TODO | | | |
| B1 | Hero entrance | TODO | | | |
| B2 | Hero screenshot tabs | TODO | | | |
| B3 | Play button attention + button press feel | TODO | | | |
| B4 | Nav (shrink, mobile menu, icon morph) | TODO | | | |
| C1 | LiveTicker marquee | TODO | | | |
| C2 | ReflexChallenge game juice | TODO | | | |
| C3 | HowItWorks steps + connector | TODO | | | |
| C4 | MovePacks cards | TODO | | | |
| C5 | CommunityMarket cards | TODO | | | |
| C6 | Features icons + tilt | TODO | | | |
| C7 | Screenshots reveal + lightbox | TODO | | | |
| C8 | ProductionCta sparkles | TODO | | | |
| C9 | Faq accordion | TODO | | | |
| C10 | Footer | TODO | | | |
| C11 | GameBackground audit + parallax | TODO | | | |
| D1 | Codes / privacy / terms pages | TODO | | | |
| D2 | Fun 404 page | TODO | | | |
| D3 | Page transition fade | TODO | | | |
| E1 | Performance (Lighthouse vs A0) | TODO | | | |
| E2 | Device sizes + after screenshots | TODO | | | |
| E3 | Accessibility (keyboard, reduced motion, no-JS) | TODO | | | |
| E4 | SEO safety (page source check) | TODO | | | |
| E5 | Hand-over summary | TODO | | | |

**Overall: 0 / 26 done**. Update this count each time.

### Final summary (written in E5)

_(empty)_
