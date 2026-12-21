# BLACK CONSTRUCTION — Source Code (Cloudy Adapts)

This package contains a clean, responsive source-code reproduction of the **Cloudy Adapts** Framer project (`BLACK CONSTRUCTION | Architecture & Construction in Virudhunagar`) in **two ready-to-run formats**:

- `html-css-js/` — Standalone static **HTML + CSS + Vanilla JavaScript** (no build step required)
- `react-app/` — **React 18 + Vite** componentized web application

> **Note:** Framer does not provide a native source-code export API in its plugin interface. All design tokens, typography scales, breakpoints (`1200px` / `810px` / `390px`), copy, links, icons, embedded map, form fields, and Framer CDN image URLs were inspected directly from your Framer project (`j0j3ue5ulv1p5MKwi11d`).

---

## Folder Structure

```text
cloudy-adapts-black-construction/
├── README.md
├── html-css-js/
│   ├── index.html
│   ├── styles.css
│   └── script.js
└── react-app/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── fonts/
    │       └── README.md
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── data/
        │   └── siteContent.js
        └── components/
            ├── About.jsx
            ├── Contact.jsx
            ├── DesignModels.jsx
            ├── FloatingWhatsApp.jsx
            ├── Footer.jsx
            ├── GoldAction.jsx
            ├── Hero.jsx
            ├── Icons.jsx
            ├── Navbar.jsx
            ├── Process.jsx
            ├── ProjectApproach.jsx
            ├── Services.jsx
            └── WhyChooseUs.jsx
```

---

## Prerequisites

### For Option A — Static HTML / CSS / JS (`html-css-js/`)
- Any modern web browser (Chrome, Edge, Firefox, or Safari)
- Active internet connection (for Framer CDN images, Google Maps embed, and the `Space Grotesk` fallback font)
- *Optional:* VS Code with the **Live Server** extension (or Python / Node) if you prefer serving over `http://localhost`

### For Option B — React + Vite App (`react-app/`)
- **Node.js** `v18.0.0` or higher (LTS recommended: https://nodejs.org/)
- **npm** `v9+` (bundled automatically with Node.js)
- Any code editor (e.g., VS Code)
- Active internet connection (for `npm install`, Framer CDN images, Google Maps embed, and Google Fonts fallback)

Verify your installation in a terminal:

```bash
node -v
npm -v
```

---

## Execution Steps

### Option A: Run the Static HTML / CSS / JS Site

1. Extract `cloudy-adapts-black-construction.zip`.
2. Open the `html-css-js/` folder.
3. **Quickest way:** Double-click `index.html` to open it in your browser.
4. **Recommended (local server):**
   - With **VS Code Live Server**: Right-click `html-css-js/index.html` → **Open with Live Server**.
   - Or with **Python 3**:
     ```bash
     cd html-css-js
     python -m http.server 8000
     ```
     Then open `http://localhost:8000` in your browser.

---

### Option B: Run the React + Vite App

1. Extract `cloudy-adapts-black-construction.zip`.
2. Open a terminal and move into the React app folder:
   ```bash
   cd cloudy-adapts-black-construction/react-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (default: `http://localhost:5173`).

### Build the React App for Production

1. Generate the optimized production bundle:
   ```bash
   npm run build
   ```
   The static production files will be written to `react-app/dist/`.
2. Preview the production build locally:
   ```bash
   npm run preview
   ```
3. Deploy `react-app/dist/` to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, or traditional web hosting).

---

## Post-Export Configuration Notes

### 1. Contact Form Email Delivery
In Framer, the inquiry form sends submissions to `blackconstructionanddesignstud@gmail.com`. Because static/client-side code cannot send emails directly without a backend, the form currently runs in **demo mode** (validating all required fields and cycling through all 5 Framer button states).

To receive real emails:
- **Static HTML/JS:** Set `FORM_ENDPOINT` at the top of `html-css-js/script.js`.
- **React app:** Set `FORM_ENDPOINT` in `react-app/src/data/siteContent.js`.
- Compatible services include [Formspree](https://formspree.io/), [Web3Forms](https://web3forms.com/), or your own REST API endpoint accepting JSON `POST`.

### 2. Custom Font (`Mattone`)
Your Framer project uses **Mattone** (free open-source font from [Collletttivo](https://www.collletttivo.it/)). Because Mattone is not hosted on Google Fonts, both apps load `Space Grotesk` as a clean geometric fallback.
To use the exact Mattone typeface:
1. Download `Mattone-Regular.woff2` and `Mattone-Bold.woff2` from Collletttivo.
2. Place them in `html-css-js/fonts/` or `react-app/public/fonts/`.
3. Uncomment the `@font-face` declarations at the top of `styles.css` or `src/index.css`.

### 3. Images (Framer CDN)
All 8 architectural and concept images load directly from Framer's CDN (`https://framerusercontent.com/images/...`):
- Hero villa: `k5OKhBuP4KvT1azsTUmp7CmSGM.png`
- Facade study: `BGz6eLaGAkbvYV7XNH4GXUJnAKw.png`
- Modern 2BHK House: `DeGt3Asz9jMqD0YZccVP0bvWOQ.png`
- Premium 3BHK Villa: `0XDAmn6wxxFHkox7sZDAyTtlt8.png`
- Duplex House: `38wi4AKWABOFfVWsroymV9Ezs.png`
- Luxury Living Room: `lcaaXZlEkfOy5XsdMYdxXQh5n1o.png`
- Modern Modular Kitchen: `w1L9BqA18UxYXGYbHG306XUgw.png`
- Residential Building: `PgWzVYOhRDcjds2UA4EhVgDB4.png`

If you plan to unpublish or delete the Framer project, download these images locally and update the paths in `html-css-js/index.html` and `react-app/src/data/siteContent.js`.

### 4. Footer Social Icons
In the original Framer project, the **Instagram** and **Facebook** footer icons do not yet have profile URLs assigned. Add your profile links in `html-css-js/index.html` and `react-app/src/components/Footer.jsx` when ready.

---

## Design Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-ink` | `#101110` | Primary background & dark text on gold |
| `--color-surface` | `#191A18` | Service cards & inquiry form surface |
| `--color-white` | `#F5F3ED` | Headings, hero copy, light accents |
| `--color-muted` | `#A5A69E` | Body copy & navigation links |
| `--color-gold` | `#C5AA72` | CTAs, labels, icons, step numbers |
| `--color-line` | `#34352F` | Borders, dividers, 1px service grid frame |

Breakpoints: **Desktop** (`>= 1200px`), **Tablet** (`810px – 1199.98px`), **Phone** (`<= 809.98px`).
