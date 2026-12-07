# Will You Marry Me? ❤️

A small, cinematic proposal experience in four scenes:

1. **The Opening**: floating hearts and petals, a glowing sealed envelope that opens when tapped.
2. **The Love Letter**: an elegant letter that writes itself in line by line.
3. **The Question**: a fade from darkness, a beating glowing heart, and the big question.
4. **The Answer**: confetti made of hearts and rose petals, an animated ring, and "Forever starts with you."

The **NO** button runs away from the cursor on desktop and jumps somewhere new when tapped on a phone. Each escape shows a playful message, the YES button grows a little, and NO shrinks. After all the messages have been shown, NO stops running. If it's pressed then, a gentle "That's okay, take all the time you need" card appears with a way back to the question, so it's never frustrating or impossible.

Built with React + Vite, Tailwind CSS, Framer Motion, Lucide icons, canvas-confetti and an HTML5 canvas particle layer. Fonts are bundled locally (Cormorant Garamond, Great Vibes, Jost), so nothing depends on a CDN.

## Personalize it

Everything you'd want to change is in **`src/config.js`**:

- `partnerName` / `yourName`: names for the opening, the letter greeting, and the signature
- `letter.paragraphs`: the letter text. Wrap words in `*asterisks*` to write them in the handwritten script font
- `question`, `yes.headline`, `yes.subline`
- `noMessages`: the playful lines shown when NO runs away
- `music`: put an mp3 in `public/` (e.g. `public/our-song.mp3`) and set `music: "/our-song.mp3"`. It starts when the envelope opens, and a small mute button appears in the corner.

You can also set the name from the link itself, with no code change:

```
https://your-site.vercel.app/?to=Ananya
```

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

**Option A, from GitHub:** push this folder to a repo, then on vercel.com choose *Add New → Project*, import the repo, and click *Deploy*. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).

**Option B, from your terminal:**

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

## Notes

- Fully responsive. Tested at 390px phone width and 1366px desktop.
- Respects "reduce motion" settings (fewer particles, lighter confetti).
- Double-tap zoom is disabled so tapping the runaway button quickly on a phone doesn't zoom the page.
