# 🛡️ Cypherly Labs Web App

Welcome to the official repository for **Cypherly Labs**, a premier cybersecurity research company specializing in agentic vulnerability discovery. We build advanced autonomous AI agents designed to audit and secure the autonomous frontier.

This repository hosts our premium corporate landing page, interactive AI agent simulator, and public research advisories hub, fully optimized for immediate hosting on **GitHub Pages**.

---

## 📂 Project Architecture & Folder Layout

The website is structured into a clean, portable, and standard hierarchy to ensure absolute ease of deployment:

```text
├── index.html                   # Main landing page / Corporate Portal
├── blog.html                    # Publications archive directory index
├── assets/
│   └── images/
│       ├── cypherly-logo.png            # AI-designed cyber-shield corporate logo
│       └── llm-security-header.png      # Featured research graphic asset
├── css/
│   └── theme.css                # Global styling framework (dark-neon cyber variables)
├── js/
│   └── main.js                  # Particle canvas engine & simulator scanner logic
└── blog/
    └── the-untold-story-why-open-source-ai-is-more-dangerous-than-you-think.html
                                 # Refactored TinyLlama GGUF Exploit Report
```

---

## ✨ Features & Highlights

### ⚡ Interactive AI Agent Scanner (Agent Aegis)
Observe our custom state-machine scan engine, **Agent Aegis**, in action. Visitors can select different security vectors (LLM chat pipelines, open-source packages, or connected APIs) to trigger simulated penetrative sweeps, printing diagnostic readouts and rendering detailed exploit cards.

### 🧬 Dynamic Canvas Backdrops
An optimized streaming matrix code rain backdrop throttled at `30 FPS` for ultra-smooth rendering, paired with responsive CSS glassmorphic modules.

### 📊 Standardized Mermaid.js Integration
Advisory articles compile sequence flowcharts and network layouts in real-time, mapping complex concepts like *BPE Token Collisions* directly inside the browser using standard Mermaid templates.

---

## 🚀 How to Run Locally

Because the page uses advanced features like relative JavaScript modules, Web Canvas, and the Mermaid.js compiler, browsers restrict direct filesystem load (`file://` protocol) due to standard CORS policies. 

To run and view the website locally with all animations active:

### Option A: Node.js (NPX)
```bash
# In the root folder:
npx serve
```
*(Loads immediately at http://localhost:3000)*

### Option B: Python (Standard Library)
```bash
# In the root folder:
python -m http.server 3000
```
*(Loads immediately at http://localhost:3000)*

---

## 🌍 Publishing to GitHub Pages

This project is pre-configured and 100% ready for GitHub Pages out of the box.

1. Create a repository on GitHub named `WebApp` under your account.
2. Push this codebase to the `main` branch.
3. On GitHub, navigate to **Settings** -> **Pages**.
4. Set **Source** to *Deploy from a branch*, select **`main`** and **`/ (root)`**, then click **Save**.
5. Your corporate site is now live at `https://Cypherly.github.io/WebApp/`!
