# My SmartCV – Personal AI Resume Generator

> *"One Profile. Every Job. A Perfectly Tailored Resume."*

A professional, fully functional AI-powered resume generator built exclusively for **Esther Ariwayo Oluwatobi**.

---

## 🌟 Key Features

1. **Direct Personal Dashboard (No Login / No Sign Up)**:
   - Built strictly for personal use.
   - Opens immediately into Esther's personal AI career cockpit.
   - Zero registration pages, zero subscription fees, zero multi-user overhead.

2. **Permanent Anchored Personal Information**:
   - **Full Legal Name**: `Esther Ariwayo Oluwatobi`
   - **Permanent Email**: `estherariwayo5@gmail.com`
   - **Permanent University**: `Lagos State University`
   - **Academic Years**: `2015 – 2019`
   - Automatically and permanently inserted into every resume generated.

3. **Strict Academic & Anti-Hallucination Guardrails**:
   - **Never invents** unverified degrees, certificates, or courses of study.
   - Your actual degree/course of study is established strictly from your verified profile or documents (e.g., Computer Science, B.Sc.).
   - Never hallucinates false employers, employment dates, or fictional credentials.

4. **Document Vault & Intelligent Extraction ("My Documents")**:
   - Upload existing CVs, previous resumes, degree certificates, transcripts, and credentials.
   - Formats supported: **PDF**, **DOCX**, **TXT**, **JPG**, **PNG**.
   - Client-side in-browser text extraction using `pdfjs-dist` and `mammoth`.
   - 1-click **"Sync Skills"** to import detected skills directly into your permanent profile.

5. **AI Resume Generation Engine**:
   - Analyzes any pasted job description, extracting keywords, responsibilities, and required competencies.
   - Tailors executive professional summaries, aligns verified skills, and organizes work experience.
   - Computes real-time **ATS Match Score (%)** with matched and missing keyword analysis.
   - **Triple Engine Support**:
     - **Intelligent Local ATS Engine** (Default, works 100% offline out-of-the-box with zero API keys required).
     - **Google Gemini API** (`gemini-1.5-flash`, `gemini-2.0-flash`, `gemini-2.5-flash`).
     - **OpenAI API** (`gpt-4o`, `gpt-4o-mini`).

6. **Five Professional ATS Templates**:
   - **Modern Professional**: Navy blue accents, clean dividers, contemporary typography.
   - **Corporate Executive**: Refined serif typography, commanding executive profile.
   - **Simple ATS-Friendly**: Strict single-column layout for 100% legacy ATS pass rate.
   - **Graduate / Entry-Level**: Prominently highlights Lagos State University (2015–2019) and core competencies.
   - **Experienced Professional**: Chronological work achievements, metric impact, and technical domains.

7. **WYSIWYG Resume Editor & AI Section Rewriter**:
   - Live section-by-section editing.
   - Instant template switching with live visual mirror.
   - AI Rewrite actions: *"More Impactful"*, *"Executive Focus"*, *"Tighten"*.
   - Add, edit, or delete achievement bullets.

8. **Compulsory PDF and Microsoft Word (.docx) Downloads**:
   - **DOWNLOAD AS PDF**: High-resolution print-ready PDF generated via vector-optimized DOM rendering (`html2pdf.js`).
   - **DOWNLOAD AS WORD DOCUMENT**: Genuine, editable `.docx` file generated via the official `docx` library with native headings, bullets, margins, and typography.

9. **Persistent Local Database (Dexie / IndexedDB)**:
   - All profile data, uploaded documents, and generated resumes remain permanently saved in your browser even after closing the browser or restarting your computer.
   - Includes **1-Click Full JSON Backup & Restore** feature.

---

## 🚀 How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Open in your browser (usually http://localhost:5173)
```

To build and preview production build:
```bash
npm run build
npm run preview
```

---

## 🌐 GitHub Hosting & Custom Domain Deployment Guide

This application is built with a relative base path (`base: './'`) and client-side persistent storage, making it **100% compatible with GitHub Pages** without requiring an expensive backend server.

### Step 1: Initialize Git and Push to GitHub
If you haven't already pushed this folder to GitHub:
```bash
git init
git add .
git commit -m "Initial commit of My SmartCV"
git branch -M main
git remote add origin https://github.com/<your-username>/my-smartcv.git
git push -u origin main
```

### Step 2: Enable GitHub Pages in Repository Settings
1. Open your repository on **GitHub.com**.
2. Go to **Settings** > **Pages** (in the left sidebar).
3. Under **Build and deployment** > **Source**, select:
   👉 **GitHub Actions**
4. The included `.github/workflows/deploy.yml` workflow will automatically run and deploy your website to:
   `https://<your-username>.github.io/my-smartcv/`

### Step 3: Setting Up a Custom Domain (Optional)
If you own a custom domain (e.g. `estherariwayo.com` or `cv.estherariwayo.com`):
1. In your GitHub repository, go to **Settings** > **Pages** > **Custom domain**.
2. Enter your domain name and click **Save**.
3. In your DNS provider (e.g. Namecheap, GoDaddy, Cloudflare), add the DNS records provided by GitHub:
   - For an apex domain (`estherariwayo.com`): `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - For a subdomain (`cv.estherariwayo.com`): `CNAME` record pointing to `<your-username>.github.io`.
4. Check **Enforce HTTPS**.

---

## 🛡️ Permanent Profile Configuration Summary

| Field | Saved Value | Status |
| :--- | :--- | :--- |
| **Full Legal Name** | `Esther Ariwayo Oluwatobi` | Locked & Permanent |
| **Email Address** | `estherariwayo5@gmail.com` | Locked & Permanent |
| **Undergraduate Institution** | `Lagos State University` | Locked & Permanent |
| **Year Admitted** | `2015` | Locked & Permanent |
| **Year Graduated** | `2019` | Locked & Permanent |
| **Course of Study** | Verified from user documents/profile | Strict Academic Rule |

---

## 📄 License
Created for personal use by Esther Ariwayo Oluwatobi.
