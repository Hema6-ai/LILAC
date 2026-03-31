<div align="center">
    <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

<h1 align="center">ResearchMentor AI 🧠✨</h1>

<p align="center">
  <b>Your Intelligent Companion for Research Discovery</b><br/>
  An autonomous Research Intelligence Agent built to read, analyze, and explain complex academic papers.
</p>

---

## 📖 Overview

**ResearchMentor AI** is an advanced web application designed to break down dense research papers into digestible, interactive, and actionable insights. Whether you are a student trying to understand a complex academic topic, or a researcher comparing multiple papers, ResearchMentor acts as your personal "Professor," simplifying math, generating mind maps, and even creating a narrated presentation on the fly. 

It leverages **Google's Gemini 1.5/2.0 Flash (`@google/genai`)** for agentic reasoning and analysis, **Firebase** for cloud data persistence and authentication, and **Express 5** for heavy backend processing like PDF extraction.

---

## ✨ Features

### 1. Multi-Modal Inputs
- **📝 Text Input**: Paste raw text or markdown directly.
- **📄 PDF Uploads**: Drag and drop PDFs. The backend utilizes `pdf-parse` to accurately extract text from academic PDFs.
- **🔗 URL Fetching**: Provide a link to a paper, and the backend proxy will retrieve and parse the content.

### 2. Specialized Analysis Modes
ResearchMentor adapts its behavior automatically based on what you are trying to do:
- **🔍 Explore Mode**: Instead of a specific paper, input a *topic* (e.g., "Diffusion Models"). The AI becomes a Research Explorer, mapping the domain, identifying key representative papers, and explaining field evolution.
- **📚 Compare Mode**: Upload multiple papers or provide multiple URLs to generate a cross-paper comparative analysis, highlighting methodological differences, similarities, and research gaps.
- **📄 Standard Paper Mode**: Complete deep-dive into a single paper.

### 3. Comprehensive Output Tabs
When an analysis completes, the UI generates 8 custom-tailored views:
- **✦ Overview**: A high-level summary, including novelty scores, real-world applications, strengths, and weaknesses.
- **🪜 Steps**: The methodology broken down into a step-by-step sequential timeline.
- **🎓 Professor**: The dense academic text rewritten into conversational, easy-to-understand explanations with varying levels of depth.
- **∑ Math**: Complex equations and formulas isolated and explained step-by-step using KaTeX rendering.
- **📊 Visuals**: Auto-generated process flowcharts and architecture diagrams using Mermaid.js and Chart.js.
- **🧠 Mind Map**: An interactive, full-screen map connecting core concepts and sub-topics from the research.
- **📑 Tables**: Clean, generated data tables comparing metrics, datasets, or different approaches within the paper.
- **🎬 Explainer (Virtual PPT)**: A fully automated, narrated presentation player. The AI creates a deck of slides with key bullet points and generates "speaker notes", played back in a custom Lilac & Black themed player.

### 4. 🤖 LILAC AI Mentor (Chat Interface)
A persistent, context-aware chatbot sits alongside the analysis:
- **Ask Anything**: Query the agent about specifics in the uploaded paper or topic.
- **Quick Tone Shifts**: Use 1-click buttons like "⬇ Simpler", "⬆ Deeper", or "💡 Example" to adjust the AI's explanation style instantly.
- **📞 Live Call & Read Overview**: Features text-to-speech visualizer capabilities returning an auditory summary of the research.

### 5. Autonomous Agent Trace Engine
Under the hood, ResearchMentor uses an agentic trace system:
- It first analyzes the paper type, complexity, and focus areas.
- It formulates an analysis strategy (e.g., "Deep Math Focus" vs. "Conceptual Overview").
- A UI visually displays the agent's thought process as it executes different steps of the extraction plan in real-time.

---

## 🏗️ Architecture & Tech Stack

```mermaid
graph TD
    subgraph Frontend [Frontend Client browser]
        UI[Vanilla JS / HTML / CSS UI]
        Auth[Firebase Auth - Google Sign in]
        DB[Firestore - History & Saves]
        GenAI[Google GenAI SDK]
        Viz[Mermaid.js / Chart.js / PDF.js / KaTeX]
    end

    subgraph Backend [Express 5 Node.js Server]
        API_Health[/api/health]
        API_Parse[/api/parse-pdf]
        API_Fetch[/api/fetch-url]
        Static[Serves Vite built files]
        EnvInject[Injects API Keys at runtime]
    end

    subgraph External Services
        Gemini((Google Gemini Model))
        PDF_Engine((pdf-parse engine))
    end

    UI -->|Sign In / Save| Auth
    UI -->|Sync History| DB
    UI -->|Base64 PDF | API_Parse
    UI -->|Target URL | API_Fetch
    API_Parse --> PDF_Engine
    UI -->|Prompts & Data| GenAI
    GenAI --> Gemini
    Frontend <--> Backend
```

### Stack Details
- **Frontend**: Lightweight Vanilla JS/HTML with zero heavy framework overhead, styled with a modern glassmorphism aesthetic (`index.html`).
- **Rendering Libraries**: Mermaid.js, KaTeX, Chart.js, PDF.js, Tesseract.js, Three.js.
- **Backend / Router**: Node.js + Express 5 (`server.ts`).
- **AI Integration**: Official `@google/genai` TypeScript SDK (Client-side usage with API keys injected securely by Cloud Run at runtime).
- **Database & Auth**: Firebase Firestore (for saving session history) and Firebase Authentication (Google OAuth).
- **Deployment**: containerized via Docker and deployed utilizing Google Cloud Run.

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js (v20+ recommended)
- A Google Gemini API Key
- A Firebase Project (with Firestore and Google Auth enabled)

### Setup Instructions

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

3. **Configure Firebase (Optional but recommended for Auth/History):**
   Ensure `firebase-applet-config.json` points to your actual Firebase project settings.

4. **Run the Application locally:**
   ```bash
   npm run dev
   # OR
   npm start
   ```
   The backend server will start on `http://localhost:3000`. The frontend is served via Vite development middleware automatically!

### Building for Production
```bash
npm run build
```
This builds the frontend assets via Vite into the `/dist` folder. 
To test the production build locally:
```bash
NODE_ENV=production PORT=3000 npx tsx server.ts
```

---

## ☁️ Cloud Run Deployment

The project includes a `Dockerfile` optimized for Google Cloud Run:

```bash
# Build & Deploy
gcloud run deploy research-mentor-ai-app \
  --source . \
  --project YOUR_PROJECT_ID \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "GEMINI_API_KEY=your_gemini_key"
```

*Note: For Firebase Auth to work in production, ensure your Cloud Run URL is added to the "Authorized Domains" list in the Firebase console.*

---
<div align="center">
  <i>Built with ❤️ using Google Gemini & Express 5</i>
</div>
