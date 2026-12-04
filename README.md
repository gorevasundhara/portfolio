# Vasundhara Gore — Digital Marketing & Growth Portfolio

A bespoke, zero-dependency, SEO-engineered portfolio website showcasing **Vasundhara Gore's** work across **SEO (+40% traffic)**, **Social & Performance Marketing (+35% engagement)**, **CRM & Email Lifecycle (Salesforce Marketing Cloud / Data Extensions)**, **Market Research (Britannia Industries & ABDC-listed publication)**, and **Marketing Analytics (Power BI, Tableau, Advanced Excel, A/B Testing)**.

## What's Included

- **`index.html`** — Main interactive portfolio with:
  - **Audience Perspective Switcher** (Hiring Manager / Recruiter vs. Founder / Marketing Team)
  - **Interactive Growth Capability Telemetry Console** (SEO, CRM & Email, Social & Paid, Analytics & CRO)
  - **Filterable Case Studies + Deep-Dive Modal Breakdowns**
  - **The Digital Marketing Command Lab** (4 live interactive calculators & tools):
    1. Full-Funnel **ROAS, CAC & LTV Simulator** (`₹ INR` & `$ USD`)
    2. Statistical **A/B Test Significance Engine** (two-tailed Z-test, p-value, confidence bar)
    3. **Multi-Touch Attribution Explorer** (First-Touch, Last-Touch, Linear, Time-Decay, Position-Based)
    4. **Enterprise UTM Builder & Governance QA** (auto-normalization & 1-click copy)
  - **Advanced Digital Marketing Playbooks**: AARRR Pirate Funnel, Technical SEO & GEO (AI Search), CRM Lifecycle & MQL Lead Scoring + Email Deliverability (`SPF/DKIM/DMARC`), GTM Launch Matrix, and AI-Powered MarOps
  - **MarTech Stack & Competency Matrix**
  - **Career Timeline, Education (MBA Marketing, 8.37 CGPA), ABDC Research, Pitch Competition Win, TATVA Social Impact & Certifications**
  - **JSON-LD Structured Data (`Person` + `ProfilePage`)** & Open Graph meta tags
- **`resume.html`** — Print-ready, ATS-friendly CV page with one-click **Print / Save as PDF**
- **`404.html`** — Custom branded 404 redirect page for GitHub Pages
- **GitHub Pages Ready Configuration**:
  - `.nojekyll` (ensures clean static file serving)
  - `.github/workflows/deploy.yml` (official GitHub Actions deployment workflow)
  - `robots.txt` & `sitemap.xml`

---

## How to Publish to GitHub Pages (2 Easy Methods)

### Method A: Upload Directly in Browser (No Git Installation Required)

1. Sign in to [GitHub](https://github.com) and click **New repository** (`+` icon in top right).
2. Name the repository:
   - Use **`<your-github-username>.github.io`** if you want your site at `https://<your-github-username>.github.io/`
   - Or any name like **`portfolio`** if you want `https://<your-github-username>.github.io/portfolio/`
3. Set visibility to **Public** and click **Create repository**.
4. Click **uploading an existing file**, drag and drop **all files and folders** from this `Portfolio` folder (including `.github`, `assets`, `css`, `js`, `index.html`, `resume.html`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`), and click **Commit changes**.
5. Go to **Settings &rarr; Pages**:
   - Under **Build and deployment &rarr; Source**, select **GitHub Actions** (this uses the included `.github/workflows/deploy.yml`) **or** select **Deploy from a branch** (`main` / `/ (root)`).
6. Wait ~60 seconds — your live portfolio URL will appear at the top of the **Pages** settings page!

### Method B: Push via Git CLI

```bash
git init
git add .
git commit -m "Initial commit: Digital Marketing & Growth Portfolio"
git branch -M main
git remote add origin https://github.com/gorevasundhara/portfolio.git
git push -u origin main
```

---

## Post-Publish Verification

1. Once pushed, go to `https://github.com/gorevasundhara/portfolio/settings/pages`.
2. Under **Build and deployment → Source**, choose **GitHub Actions** (uses `.github/workflows/deploy.yml`) or **Deploy from a branch (`main` / `/ (root)`)**.
3. Your site will be live at **`https://gorevasundhara.github.io/portfolio/`** (`sitemap.xml`, `robots.txt`, canonical URLs, and Open Graph tags are already pre-configured for this exact URL).
4. Test your live URL with Google's **Rich Results Test** to verify the embedded `ProfilePage` / `Person` JSON-LD schema, and add the link to your LinkedIn Featured section!
