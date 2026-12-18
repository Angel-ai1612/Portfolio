# Mohammed Abdul Rahman — AWWWARDS-LEVEL PORTFOLIO

**11 Design Systems. Maximum Intensity. Not your average AI-built website.**

This portfolio competes with the best: Samsy Ninja, OHZI Interactive, Twice.tv. Built with Three.js WebGL shaders, GSAP ScrollTrigger choreography, React Spring physics, and enough animation firepower to make a creative technologist jealous.

---

## 🎨 11 Design Systems — Where They Live

### Core 9 (Maxed Out)
| # | System | Implementation | Location |
|---|--------|---------------|----------|
| 1 | **Glassmorphism** | `blur(32px) saturate(250%)` + multi-layer shadows | Nav, cards, overlays |
| 2 | **Skeuomorphism** | 3D depth layers + shine sweep + click ripples + press physics | All CTAs |
| 3 | **Liquid Glass** | `saturate(250%)` + specular highlights + mouse-tracking glow + animated edges | Contact cards, hero orb |
| 4 | **Bento Grid** | Asymmetric CSS Grid + mouse-following gradient borders + corner accents | Projects |
| 5 | **Isometric Design** | `rotateX(55deg) rotateZ(-45deg)` + 3D faces + hover flatten | Skills |
| 6 | **Immersive 3D** | Mouse-tracking tilt (25° intensity) + glare reflection + spring physics | Experience |
| 7 | **Kinetic UI** | Per-character 3D rotateX reveal + hover text-shadow glow | All titles |
| 8 | **Morphing UI** | SVG path interpolation + `feGaussianBlur` + `feColorMatrix` gooey filter | Background blobs |
| 9 | **Motion Design** | Framer Motion spring physics + scroll progress + parallax | Entire page |

### New Additions (2026)
| # | System | Library | Implementation |
|---|--------|---------|---------------|
| 10 | **Scroll Choreography** | GSAP + ScrollTrigger | Timeline-sequenced scroll animations with scrub, stagger, and pin |
| 11 | **Physics-Based Motion** | React Spring | Spring dynamics with mass/tension/friction on cards and buttons |
| **+** | **WebGL Background** | Three.js | 200-particle shader system with mouse-reactive displacement |

---

## 🚀 What Makes This Goated

### Three.js WebGL Background
- **200 particles** with custom GLSL shaders
- **Mouse-reactive displacement** — particles push away from cursor
- **Additive blending** for glow effects
- **Sine wave animation** on X/Y/Z axes
- **Cyan/amber color distribution**

### GSAP Scroll Choreography
- **Timeline-based** scroll animations with `scrub: 1`
- **Staggered reveals** — elements cascade into view
- **Hero parallax** — content fades and lifts as you scroll
- **Section-specific triggers** with `start: 'top 75%'`
- **Context cleanup** for proper React lifecycle

### React Spring Physics
- **Mass-spring-damper** model on cards (`mass: 2, tension: 170, friction: 26`)
- **Press physics** on buttons with spring scale
- **Natural motion** that feels alive, not robotic

### Heavy Animations Everywhere
- Kinetic text with **per-character hover glow**
- Isometric cards with **3D perspective transforms**
- Bento cards with **mouse-following gradient borders**
- Tilt cards with **25° intensity + glare tracking**
- Skeuo buttons with **click ripples + shine sweep**

---

## 🛠 Tech Stack

```
React 18 + Vite
├── Three.js (WebGL particle system)
├── GSAP + ScrollTrigger (scroll choreography)
├── React Spring (physics-based motion)
├── Framer Motion (gestures, scroll, spring)
├── Tailwind CSS (utility styling)
└── Lucide React (icons)
```

---

## 📦 Setup

```bash
# Install dependencies (includes Three.js, GSAP, React Spring)
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build
# → dist/ folder
```

---

## 🌐 Deploy

```bash
# Vercel (recommended)
npm i -g vercel
vercel --prod

# Netlify
npm run build
netlify deploy --dir=dist --prod
```

---

## 📝 File Structure

```
src/
├── main.jsx          # Entry point
├── App.jsx           # All sections + WebGL + GSAP + Spring (51KB)
└── App.css           # All styles + 11 design systems (33KB)
```

---

## 🎯 Recruiter Impact — First 5 Seconds

1. **Three.js particle field** reacts to mouse (200 particles, GLSL shaders)
2. **Your name** reveals letter-by-letter with 3D rotateX
3. **Title carousel** cycles with motion blur + dot indicators
4. **Stats** spring in with physics + rotating icons
5. **Liquid glass orb** floats with mouse parallax
6. **Scroll progress bar** glows with animated gradient

---

## 💬 Human Copy — No Corporate Robot

> *"I don't just write code — I craft experiences that make people feel something."*

> *"Real problems. Real solutions. Real code. No tutorial projects here."*

> *"Got an idea that keeps you up at night? Me too. Let's turn those 3 AM thoughts into shipped products."*

---

## ♿ Accessibility

- `prefers-reduced-motion` support (disables WebGL, particles, heavy animations)
- Semantic HTML
- Keyboard navigation
- WCAG 2.1 AA color contrast
- Focus states on all interactive elements

---

## 🔧 Troubleshooting

| Issue | Fix |
|-------|-----|
| `three` not found | `npm install three` |
| `gsap` not found | `npm install gsap` |
| `@react-spring/web` not found | `npm install @react-spring/web` |
| WebGL not working | Ensure browser supports WebGL 2 |
| Build error | Node.js ≥ 18, delete `node_modules` and reinstall |

---

Built with obsession by Mohammed Abdul Rahman

## Check the production build locally

```bash
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

`npm ci` uses the committed `package-lock.json`. Open the local URL printed by Vite; the preview serves `dist/` and is intended for local verification.

Check the navigation, project links and contact controls at desktop and narrow mobile widths. Enable reduced motion in the operating system or browser and check that the page remains readable and usable. Run `npm run lint` separately to check source rules; a successful build alone does not establish that lint or these interaction checks pass.
