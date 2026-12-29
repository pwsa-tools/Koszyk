# Koszyk — Ad-Free Polish Shopping List App

A fast, offline-first, 100% ad-free Progressive Web App (PWA) inspired by Listonic, built with a comprehensive **Polish generic product reference catalog** (product types only — no brands).

## Features
- **Polish Product Reference Catalog (180+ generic products)**: Organized into 15 Polish supermarket aisles (`Warzywa i Owoce`, `Pieczywo`, `Nabiał i Jaja`, `Mięso i Wędliny`, etc.) with authentic Polish units (`szt.`, `kg`, `g`, `opak.`, `pęczek`, `kostka`, `słoik`), PLN price estimates, and diacritic-insensitive Polish/English search (e.g., `zolty` or `cheese` finds `Ser żółty`).
- **Smart Natural Language Entry & Voice Input**: Type `"2 kg ziemniaki"`, `"ser żółty 200g 12zł"`, or `"mleko x2"` — or dictate items hands-free with the microphone button.
- **Custom Store Aisle Order**: Reorder supermarket aisles to match your local store layout.
- **Live Budget Tracker (PLN)**: Running totals for *In Cart*, *Remaining*, and *Estimated Total*, with a visual budget progress bar and automatic price memory.
- **In-Store Mode (`Tryb sklepowy`)**: Large thumb-friendly tap targets, haptic feedback, and Screen Wake Lock so your screen stays on while shopping.
- **Pantry (`Spiżarnia`)**: Track staples at home, get a friendly alert if you add something you already have, and move low-stock items to your shopping list in one tap.
- **Recipe / Ingredient Importer & Quick Templates**: Paste any ingredient list to auto-parse quantities & aisles, or load pre-built Polish templates (*Zakupy tygodniowe*, *Śniadanie*, *Rosół niedzielny*, *Grill*).
- **Instant Sharing & Backup**: Copy formatted lists for WhatsApp/SMS, share via URL link (no account needed), or export/import JSON backups.
- **Real-Time Cloud Sync (Supabase)**: Sign in with email & password on both your phone and PC to sync lists, pantry, aisle order, and learned prices live via Supabase Realtime — while still working 100% offline in supermarket dead zones.
- **Mobile-First One-Handed UX**: Bottom-anchored quick-add bar in the thumb zone with upward autocomplete, bottom navigation bar, and installable PWA ("Add to Home Screen" on Android & iOS).
- **PL / EN Language Switcher & Light/Dark Mode**, zero ads, 100% offline-capable.

## Hosting for Mobile (Free HTTPS)
Because Koszyk is pure static HTML/CSS/JS (no build step needed), you can publish it in under a minute:
1. **Cloudflare Pages / Netlify Drop**: Drag and drop the `f:\ShoppingListApp` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) or Cloudflare Pages Direct Upload to get an instant `https://` URL.
2. **GitHub Pages**: Push this folder to a GitHub repo and enable *Settings → Pages → Deploy from branch (`main`)*.

Then open the `https://` link on your phone:
- **Android (Chrome)**: Tap the menu (`⋮`) → **Add to Home screen / Install app**.
- **iPhone (Safari)**: Tap **Share** (`□↑`) → **Add to Home Screen**.

Sign in via the **Chmura / Sync** button in the top bar on both your phone and PC to sync live!

## Running Locally
Run a local static server in this folder:
```powershell
python -m http.server 8080
```
Then open [http://localhost:8080](http://localhost:8080) in your browser.
