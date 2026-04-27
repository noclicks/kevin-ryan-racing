# Kevin Ryan Racing — Demo Concept

A cinematic, agency-level website prototype for Kevin Ryan Racing built with Next.js, GSAP, Lenis smooth scroll, and canvas-based scroll animation.

## Tech Stack

- **Next.js 14** — React framework
- **GSAP + ScrollTrigger** — Scroll-driven animations
- **Lenis** — Smooth scroll (physics-based)
- **SplitType** — Character-by-character text animation
- **Canvas scroll sequence** — 192 frames scrubbed via scroll (the Apple technique)

## Key Features

- **Preloader** — Counter 0→100 with progress bar
- **Custom cursor** — Gold ring follows mouse, grows on hover
- **Hero** — Video background + Glass Slippers cutout with parallax + char-by-char title reveal
- **Marquee** — Infinite scrolling achievement strip
- **Scroll sequence** — Canvas scrubs through 192 extracted video frames as you scroll
- **Trainer section** — Clip-path image reveal (wipes open on scroll)
- **Horse gallery** — Pinned horizontal scroll (Cartier-style)
- **Voice notes** — "Inside The Yard" daily updates with play buttons
- **Winners** — Line-by-line staggered reveals with parallax background text
- **Ownership CTA** — Scale-up entrance with feature cards

## Setup

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:3000
```

## Folder Structure

```
public/
  frames/         # 192 extracted video frames for scroll sequence
  images/         # Static images (horses, trainer, etc.)
  video/          # Web-optimized hero video (6MB)
src/
  app/
    globals.css   # Full design system
    layout.tsx    # Root layout
    page.tsx      # Main page (orchestrates all components)
  components/
    SmoothScroll.tsx     # Lenis + GSAP ticker integration
    CustomCursor.tsx     # Gold ring cursor
    Preloader.tsx        # Counter preloader
    Hero.tsx             # Video hero with SplitType + cutout
    Marquee.tsx          # Infinite scroll strip
    ScrollSequence.tsx   # Canvas frame scrubbing
    TrainerSection.tsx   # Clip-path image reveal
    HorseGallery.tsx     # Horizontal pinned scroll
    VoiceNotes.tsx       # Yard updates
    Winners.tsx          # Roll of honour
    Ownership.tsx        # CTA section
```

## Generating More Scroll Frames

If you create more Veo videos:

```bash
# Extract frames at 24fps
ffmpeg -i your_video.mp4 -vf "fps=24,scale=1440:-1" -q:v 3 public/frames/frame_%04d.jpg

# Update FRAME_COUNT in ScrollSequence.tsx to match
```

## Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
npx vercel
```

## Next Steps

- [ ] Source real horse-specific images for each gallery card
- [ ] Generate additional Veo videos for horse profile pages
- [ ] Add page transitions with Barba.js or Next.js route animations
- [ ] Add WebGL hover effects on gallery cards (Three.js + custom shaders)
- [ ] Build individual horse profile pages
- [ ] Add real audio to voice note players
- [ ] Connect CMS (Sanity/Contentful) for trainer updates

---

*Demo concept by NoClicks — April 2026*
