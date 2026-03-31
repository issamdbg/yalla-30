<div align="center">
  <img src="./public/logo.png" alt="Yalla 30 Logo" width="180" />

  <h1>Yalla 30 — Morocco 2030 World Cup Platform</h1>

  <p>
    A next-generation digital companion for international visitors attending the <strong>2030 FIFA World Cup</strong> in Morocco. Engineered with a specialized hybrid database architecture, a fully private local AI Assistant, and a <strong>Tensor-based Proximity Inference Engine</strong> for stadium-to-tourism routing.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-blue?logo=react&style=for-the-badge" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white&style=for-the-badge" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge" alt="TailwindCSS" />
    <br/>
    <img src="https://img.shields.io/badge/Firebase-Firestore-FFCA28?logo=firebase&logoColor=black&style=for-the-badge" alt="Firebase" />
    <img src="https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white&style=for-the-badge" alt="Python" />
    <img src="https://img.shields.io/badge/PyTorch-AI_Engine-EE4C2C?logo=pytorch&logoColor=white&style=for-the-badge" alt="PyTorch" />
  </p>
</div>

---

## 🌟 Executive Summary

**Yalla 30** bridges the gap between sports broadcasting and deep-country tourism. Designed specifically for the millions of fans preparing to visit Morocco, the platform offers real-time tournament tracking alongside a curated tourism discovery engine. 

To guarantee ultimate reliability and privacy, the platform is driven by two highly specialized engineering solutions: a **Private Local AI Engine** (no cloud API tokens required) and a **Hybrid Firebase Fallback Architecture** (runs instantly out-of-the-box for open-source users).

---

## 🏗️ Architecture Breakdown

### 1. The "Hybrid" Firebase Connection & Fallback
This repository is built to be a flawless open-source template. If you download this repository, it **works instantly** without requiring any secret Firebase API keys or database seeding.

* **Local Fallback (Zero Config):** 
  Over `250+` points of interest (Hospitals, Universities, Restaurants, Tourism sites) and all Match Schedules are hardcoded safely in the `src/data/` directory. If the app detects no internet connection or no Firebase `.env` variables, it gracefully loads this local data so your interface instantly populates.
* **Live Firebase Injection (Production Mode):** 
  If you *do* connect a `.env` file with your Firebase credentials, the application actively mounts `onSnapshot` event listeners to your Firestore `/tourism` and `/matches` collections. The React engine seamlessly merges your newly created database entries online with the static local lists in real-time. This gives administrators the power to instantly push live content updates without touching the local codebase!

### 2. The 100% Private Local AI Brain
Instead of relying on costly, rate-limited cloud APIs (like OpenAI), this project hosts its own AI Brain using pure Python.

* **The Model**: Utilizes `HuggingFaceTB/SmolLM2-135M-Instruct`, an ultra-lightweight yet powerful 135-million parameter language model (~540MB overall size).
* **The Backend**: Runs on a robust `FastAPI` instance driven by `PyTorch`. 
* **Hardware Safe**: Designed strictly to run on standard CPU RAM — perfectly optimized so it does not require an Nvidia GPU or complex CUDA configurations.
* **Privacy First**: Everything you type into the frontend React ChatWidget is processed entirely offline on your `localhost:8000`. No data leaves your machine.

### 3. PyTorch Proximity Routing (ML-Driven)
The backend now features a specialized `/proximity` endpoint that leverages **PyTorch Tensors** to calculate geodesic distances (Haversine) in parallel across the entire tourism dataset.
* **Vectorized Computation**: Transforms raw coordinates into mathematical tensors to find the nearest hospitals, restaurants, and transport hubs relative to any World Cup stadium in the Kingdom.
* **Neural Space Extraction**: Efficiently handles large-scale point-of-interest data for sub-millisecond response times.

---

## 🚀 Getting Started

Running this application requires booting **both** the React Web App and the Python AI Backend simultaneously. We have combined these workflows so you can start everything with a single command!

### Prerequisites
- `Node.js` (v20+)
- `Python` (v3.8+)
- `pip`

### Step 1: Install Frontend Dependencies
```bash
# Clone the repository and install core React dependencies
npm install
```

### Step 2: Install AI Backend Dependencies
Navigate into the backend utility folder and install the PyTorch ML ecosystem:
```bash
cd backend
pip install -r requirements.txt
cd ..
```

### Step 3: Boot Up The Application
Our `package.json` combines both servers using `concurrently`. By running the command below, Vite will start the frontend on `localhost:5173` while Python boots the LLM API on `localhost:8000`.
```bash
npm run dev
```

> **Note on Initial AI Setup:** The very first time the Python script executes, your terminal will pause for ~30 seconds to securely download the 540MB model weights from HuggingFace formatting them into RAM. Once your terminal outputs: *"AI Model loaded into RAM successfully! API is ready"*, your frontend chatbot becomes fully functional!

---

## 🛠 Advanced Features Deep-Dive

| Feature Capability | Technical Implementation |
|---|---|
| **Stadium Proximity Routing** | An ML-powered routing system that utilizes the PyTorch backend to find the closest clinical and hospitality services for fans. Results are rendered in a sleek, side-scrolling overlay with live distance metrics. |
| **Kingdom History Timeline** | A premium, immersive timeline in the Tourism page that chronicles 1200 years of Moroccan heritage using staggered scroll animations, zellige-patterned backdrops, and metallic gold accents. |
| **Tourism Discovery Engine** | Rendered via horizontal compact row cards. Includes a specialized **Moroccan Gastronomy** dataset with 20+ authentic dishes, descriptions, and high-quality photography. Utilizes our `tagger.ts` utility for automatic feature pill generation. |
| **Live DOM Translation** | A completely custom translation engine utilizing the React Router `useLocation()` lifecycle. It re-injects localized text natively into Arabic, French, etc., while preserving complex `Framer Motion` states. |
| **Interactive Map Generation** | Uses `React-Leaflet v5` to generate high-performance vector tiles displaying custom golden points-of-interest markers and custom red stadium pins. |

---

## 📂 Project Structure

```text
masterminds-8-project/
├── backend/                      # 🧠 Private AI Environment
│   ├── main.py                   # FastAPI PyTorch LLM Server
│   └── requirements.txt          # Python dependencies (torch, transformers)
├── src/                          # ⚛️ React 19 Client
│   ├── components/               
│   │   ├── assistant/            # ChatWidget & Message rendering
│   │   ├── layout/               # Navbars, Language Switchers
│   │   └── ui/                   # MatchCards, Modals, CategoryFilters
│   ├── data/                     # 🗄️ Standardized JSON/TS Mock Data
│   ├── lib/                      # 🔌 External Services (Firebase, dom-translator)
│   ├── pages/                    # 🗺️ Route Views (Matches, Tourism, Auth)
│   └── utils/                    # ⚙️ Algorithmic helpers (Tagger, Regex)
├── package.json                  # Vite configs & dual-boot NPM scripts
└── tailwind.config.js            # Custom Moroccan color tokens & v4 utilities
```

---

## 🔒 Configuration: Connecting Your Own Firebase (Optional)

If you wish to manage the World Cup platform remotely for production, you can sync it with your own Firebase Console:

1. Create a Firebase Project via [console.firebase.google.com](https://console.firebase.google.com/).
2. Enable **Firestore Database** and **Firebase Authentication**.
3. Create a `.env` file in the root of your project:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123:web:abc
   ```
4. Start your server. Any items you manually create in your remote `/tourism` or `/matches` Firestore collections will instantly appear on the website alongside the local mock data automatically!

---

<p align="center">
  <small>Developed with ❤️ as part of the <strong>Masterminds 8</strong> Hackathon.</small>
</p>
