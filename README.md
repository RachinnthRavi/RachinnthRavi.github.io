# Rachinnth Ravichandran — Personal Portfolio (`RachinnthRavi.github.io`)

Portfolio website built for **SCDM** and executive pharma/clinical AI outreach — showcasing Clinical AI Architecture, Biomedical Knowledge Graphs, CDISC/USDM standardization, and University of Oxford Pharmacology research.

---

## 1. Quick Structure

- `index.html` — Main responsive webpage (Mobile Conference Mode + Desktop Deep-Dive)
- `styles.css` — Dual-theme styling (Executive Dark Mode default + Editorial Light Mode toggle)
- `script.js` — Case-study deep-dive drawers, interactive animated Oxford v-ATPase / mTORC1 / Rabconnectin 3α pathway SVG, filterable skill matrix, and live QR code modal
- `assets/Rachinnth_Ravichandran_CV.pdf` — Downloadable 1-page executive CV
- `assets/rachinnth-ravichandran.vcf` — 1-tap mobile "Save Contact" vCard
- `assets/img/` — Optimized portrait, Oxford WCHG poster, and NCRM NICHE Tokyo award photos
- `CNAME` — Put your GoDaddy custom domain on line 1 of this file (e.g. `rachinnth.com`)

---

## 2. Publishing to GitHub Pages (`https://github.com/RachinnthRavi`)

1. On GitHub, create a new **Public** repository named **`RachinnthRavi.github.io`**.
2. Push this folder to GitHub:
   ```bash
   cd /Users/rachinnthravichandran/.gemini/antigravity/scratch/rachinnth-portfolio
   git init -b main
   git add .
   git commit -m "Initial portfolio launch for SCDM"
   git remote add origin https://github.com/RachinnthRavi/RachinnthRavi.github.io.git
   git push -u origin main
   ```
3. Your site will immediately go live at `https://rachinnthravi.github.io`.

---

## 3. Connecting Your GoDaddy Custom Domain

1. **Add your domain to `CNAME`:**
   Replace the placeholder inside the `CNAME` file with your bare domain (e.g., `rachinnth.com`) and commit/push to GitHub (or type it into **GitHub Repo → Settings → Pages → Custom domain**).
2. **Update GoDaddy DNS Records:**
   Log in to **GoDaddy → My Products → DNS** for your domain:
   - Delete any existing `A` record with Name `@` pointing to `Parked`.
   - Add these **four `A` records** (Type `A`, Name `@`, TTL `1 Hour`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add (or edit) **one `CNAME` record**:
     - Type: `CNAME` | Name: `www` | Value: `rachinnthravi.github.io`
3. **Enable Free HTTPS:**
   Wait 10–30 minutes for DNS to propagate, then in **GitHub Repo → Settings → Pages**, check **"Enforce HTTPS"**.

---

## 4. Turning On Unpublished Oxford Confocal Microscopy Later

The unpublished Day 47 iPSC dopaminergic neuron confocal images are stored locally in `assets/img/unpublished/` and excluded via `.gitignore` until Dr. Ira Milosevic confirms public web display:
1. Remove `assets/img/unpublished/` from `.gitignore`.
2. In `script.js` (line 7), flip `showUnpublished: false` → `showUnpublished: true`.
3. Commit and push!
