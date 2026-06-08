# for Nelli — Gift Website
## Setup & Customisation Guide

---

## Project structure

```
nelli-gift/
├── index.html              ← Landing page (the corkboard of postcards)
├── pages/
│   ├── anna.html           ← Individual message page (template)
│   └── ben.html            ← Second example
│   └── [friend].html       ← One file per friend
├── assets/
│   ├── audio/              ← Drop .mp3 files here
│   │   └── anna.mp3
│   └── photos/             ← Drop photos or spirit animal images here
│       └── anna.jpg
└── README.md               ← This file
```

---

## Step 1 — Open in VS Code

1. Open VS Code
2. **File → Open Folder** → select the `nelli-gift` folder
3. Install the **Live Server** extension (by Ritwick Dey) if you haven't already
4. Right-click `index.html` → **Open with Live Server** to preview in the browser

---

## Step 2 — Add each friend (repeat × 10)

### A) Create their page

Duplicate `pages/anna.html` and rename it (e.g. `pages/sophie.html`).

Inside the new file, find and update:
- `dear Nelli,` — leave this as-is on every page
- `a voice message from **Anna**` → their name
- `the golden eagle` → their spirit animal / codename
- `anna` in the audio `src` → their slug (`sophie`)
- `anna` in the `transmission ref` line at the bottom → their name
- The optional written note placeholder

### B) Add their postcard to index.html

In `index.html`, duplicate one of the `.postcard-wrap` blocks.

Update:
- `href="pages/anna.html"` → `href="pages/sophie.html"`
- `Anna` → Sophie
- `the golden eagle` → their spirit animal
- Pin colour class: choose from `red`, `teal`, `amber`, `sage`

### C) Add their photo or spirit animal image

Drop the image into `assets/photos/` as e.g. `sophie.jpg`.

In `pages/sophie.html`, find the `<div class="letter-photo">` and replace the placeholder with:
```html
<img src="../assets/photos/sophie.jpg" alt="Sophie" />
```

In `index.html`, find their postcard's `<div class="postcard-image">` and replace the placeholder with:
```html
<img src="assets/photos/sophie.jpg" alt="Sophie" />
```

---

## Step 3 — Add audio files

1. Collect `.mp3` files from friends (see collection tips below)
2. Rename them: `anna.mp3`, `ben.mp3`, `sophie.mp3` etc.
3. Drop into `assets/audio/`
4. In each page file, find the `<audio>` tag and uncomment the line:

```html
<!-- Before (demo mode, no audio) -->
<audio id="audio" src=""></audio>

<!-- After (with real audio) -->
<audio id="audio" src="../assets/audio/anna.mp3"></audio>
```

---

## Step 4 — Generate QR codes

Once the site is live on GitHub Pages (Step 6), generate a QR code for each friend's page.

Recommended tool: **https://qr-code-generator.com** or **https://qrcode.monkey.com**

- Paste each URL: `https://your-username.github.io/nelli-gift/pages/anna.html`
- Error correction: **H** (survives wear)
- Minimum size when printed: **3cm × 3cm**
- Print on the back of the physical postcard

---

## Step 5 — Publish to GitHub Pages

1. Create a free account at **https://github.com**
2. Create a new repository called `nelli-gift` (set to Public)
3. Upload all files keeping the folder structure intact
   - Easiest way: use **GitHub Desktop** → https://desktop.github.com
4. In the repo: **Settings → Pages → Source: main branch / (root) → Save**
5. Your site goes live at: `https://your-username.github.io/nelli-gift/`

> Audio files live inside the repo so everything is self-contained. The site will keep working for years with zero maintenance.

---

## Collecting messages from friends

### Google Form (recommended)

Create a Google Form with:
- Short text: "Your name"
- Short text: "Your spirit animal (leave blank if using a photo)"
- File upload: "Your voice message — record a voice memo on your phone and upload it here (.mp3 or .m4a)"
- Paragraph: "A short written note for Nelli (optional — one or two sentences)"

Link the form to a Google Drive folder. Share the link with a deadline in mid-July.
Download and rename the files before adding to the project.

### WhatsApp (alternative)

Ask friends to send voice notes. Download each one and rename before dropping into `assets/audio/`.

---

## Colour reference

All colours are set as CSS variables at the top of each file. The key ones:

```css
--amber:       #C8702A;   /* warm play button, accents */
--burnt-red:   #A61C1C;   /* tiny classified stamp, subtle accents */
--forest-teal: #0E5A50;   /* teal pin colour */
--sage:        #7FA58A;   /* sage pin colour */
--cork:        #B8956A;   /* background corkboard */
--paper:       #F7F2E8;   /* letter/postcard paper */
--ink:         #2C2018;   /* main text */
```

---

## Checklist before giving the gift

- [ ] All 10 friend pages created in `pages/`
- [ ] All 10 audio files in `assets/audio/`
- [ ] All photos or spirit animal images in `assets/photos/`
- [ ] All postcards on `index.html` updated with correct names, animals, hrefs, pin colours
- [ ] Site pushed to GitHub Pages and tested live on mobile
- [ ] QR codes generated for each URL
- [ ] Physical postcards made with QR on the back
- [ ] Each QR code scanned on a real phone to confirm it works

---

*made with love — berlin — 2025*
