# Asickpen Tattoo — draft website (MOCKUP)

A one-page **mockup** for **Asickpen**, a blackwork & neo-traditional tattoo
artist in Paphos, Cyprus. Purpose: show the artist what he'd get **before**
building the real site in WordPress + Elementor.

Plain **HTML + CSS + JavaScript** — no frameworks, nothing to install.

## How to view it
Double-click **`index.html`**. (Fonts and the map need an internet connection.)

## What's inside
| File | What it does |
|------|--------------|
| `index.html` | Content + structure (kept block-based so it maps to Elementor sections later) |
| `styles.css` | Dark tattoo-studio look, animations |
| `script.js`  | Sticky header + fade-in-on-scroll |
| `images/`    | Empty — drop real photos here |

## Adding real photos later
1. Put images in `images/` (e.g. `tattoo-1.jpg`, `artist.jpg`).
2. In `styles.css`, find the tiles near *"placeholder scenes"* and point them at your files:
   ```css
   .ptile-1 { background-image: url('images/tattoo-1.jpg'); }
   .about-media { background-image: url('images/artist.jpg'); }
   ```

## The plan (two stages)
1. **Now:** this static mockup → shared as a link so the artist can see the design.
2. **If he says yes:** rebuild in **WordPress + Elementor** so he can edit it himself.
   This mockup is intentionally section-based to make that translation clean.

## Honest notes (what's placeholder)
- **Portfolio + portrait** are moody gradients — real tattoo photos drop in easily.
- **Bio text** is written from public info — confirm details with the artist.
- **Location** says "Paphos, by appointment" — add the real studio address if there is one.
- **Enquiry form** is a demo and isn't connected yet.
