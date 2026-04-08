<div align="center">
  <img src="./public/logo.png" alt="Yalla 30 Logo" width="180" />

  <h1>Yalla 30 — Morocco 2030 World Cup Platform</h1>

  <p>
    A next-generation digital companion for international visitors attending the <strong>2030 FIFA World Cup</strong> in Morocco. Engineered with a specialized hybrid database architecture, a fully private local AI Assistant, a Tensor-based Proximity Inference Engine, and a comprehensive <strong>Merchandise E-commerce Suite</strong>.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-blue?logo=react&style=for-the-badge" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white&style=for-the-badge" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge" alt="TailwindCSS" />
    <br/>
    <img src="https://img.shields.io/badge/Firebase-Auth_&_Firestore-FFCA28?logo=firebase&logoColor=black&style=for-the-badge" alt="Firebase" />
    <img src="https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white&style=for-the-badge" alt="Python" />
    <img src="https://img.shields.io/badge/PyTorch-AI_Engine-EE4C2C?logo=pytorch&logoColor=white&style=for-the-badge" alt="PyTorch" />
  </p>
</div>

---

## 🌟 Executive Summary

**Yalla 30** bridges the gap between sports broadcasting, deep-country tourism, and seamless retail experiences. Designed specifically for the millions of fans preparing to visit Morocco, the platform offers real-time tournament tracking alongside a curated tourism discovery engine and an integrated official merchandise store.

To guarantee ultimate reliability and privacy, the platform is driven by specialized engineering solutions: a **Private Local AI Engine** (no cloud API tokens required), a **Hybrid Firebase Fallback Architecture** (runs instantly out-of-the-box for open-source users), and a robust **Context API E-commerce Engine** for cart, wishlist, and order management.

---

## 🛍️ New E-commerce Subsystem

The platform now features a fully functional e-commerce ecosystem designed with premium dark-glassmorphism visuals:

*   **Official Store**: Browse merchandise, add to wishlist, or directly drop items into a sliding cart drawer.
*   **Detailed Product Pages**: Dedicated views for sizes, related products, and image zooming.
*   **Three-Step Checkout**: Secure checkout flow spanning Shipping, Payment confirmation, and Order Review. Supports dynamic Promo Codes (`YALLA2030` for 15% off).
*   **Order Tracking & History**: Customers get a tracking timeline for their unique Order IDs from "Order Placed" to "Delivered."
*   **User Profiles**: Unified profile pages to view account details, monitor order statuses, and re-visit saved wishlist items.

### 🛡️ Standalone Admin Dashboard
Hidden behind an exclusive `/admin` route with custom authentication, the platform includes a customized management dashboard intended for store owners:
*   **Dashboard Stats**: Revenue metrics, total orders, and top-selling products.
*   **Order Management**: View customer shipping details and dynamically change order statuses.
*   **Product Demo Mod**: UI for adding, editing, and deleting items.
*   *(Access the dashboard via `/admin/login` using `admin` / `admin`).*

---

## 🏗️ Architecture Breakdown

### 1. The "Hybrid" Firebase Connection & Fallback
This repository is built to be a flawless open-source template. If you download this repository, it **works instantly** without requiring any secret Firebase API keys or database seeding.

*   **Local Fallback (Zero Config):** 
    All items—from 250+ points of interest to match schedules and store products—are hardcoded safely in the `src/data/` directory. If the app detects no internet connection or no Firebase variables, it loads local data so your interface instantly populates.
*   **Live Firebase Injection (Production Mode):** 
    If you connect a `.env` file with Firebase credentials, the application actively merges online database entries with the static local lists in real-time, allowing administrators to push content live.

### 2. The 100% Private Local AI Brain
Instead of relying on costly cloud APIs, this project hosts its own AI Brain using Python.
*   **The Model**: Utilizes `HuggingFaceTB/SmolLM2-135M-Instruct`.
*   **Hardware Safe**: Designed strictly to run on standard CPU RAM — no Nvidia GPU or CUDA required.
*   **Privacy First**: Processed entirely offline on your `localhost:8000`.

### 3. PyTorch Proximity Routing
A specialized `/proximity` endpoint that leverages **PyTorch Tensors** to calculate geodesic distances (Haversine) in parallel across the entire tourism dataset, locating the closest amenities relative to any World Cup stadium.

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

> **Note on Initial AI Setup:** The very first time the Python script executes, your terminal will pause for ~30 seconds to securely download the 540MB model weights from HuggingFace. Once formatted into RAM, your frontend chatbot becomes fully functional!

---

## 🛠 Advanced Features Deep-Dive

| Feature Capability | Technical Implementation |
|---|---|
| **E-Commerce Context Engine** | Centralized React Context (`CartContext`, `WishlistContext`, `OrderContext`) that acts as a mock-backend using `localStorage` to persist complex data states across browser sessions securely. |
| **Stadium Proximity Routing** | An ML-powered routing system that utilizes the PyTorch backend to find the closest clinical and hospitality services for fans. |
| **Kingdom History Timeline** | A premium, immersive timeline in the Tourism page that chronicles 1200 years of Moroccan heritage using staggered scroll animations, zellige-patterned backdrops, and metallic gold accents. |
| **Live DOM Translation** | A completely custom translation engine utilizing the React Router `useLocation()` lifecycle. It re-injects localized text natively into Arabic, French, etc., while preserving complex `Framer Motion` states. |

---

## 📂 Project Structure

```text
masterminds-8-project/
├── backend/                      # 🧠 Private AI Environment
├── src/                          # ⚛️ React 19 Client
│   ├── components/               
│   │   ├── admin/                # Admin Panel Layouts & Guards
│   │   ├── assistant/            # ChatWidget & Message rendering
│   │   ├── layout/               # Navbars, Footer, CartDrawer
│   │   └── ui/                   # Modular UI Cards & Modals
│   ├── context/                  # 🛒 Global E-commerce State
│   ├── data/                     # 🗄️ Standardized JSON/TS Mock Data
│   ├── lib/                      # 🔌 External Services (Firebase)
│   ├── pages/                    
│   │   └── admin/                # Specialized dashboard routes
│   └── utils/                    # ⚙️ Algorithmic helpers
├── package.json                  # Vite configs & NPM scripts
└── tailwind.config.js            # Custom Moroccan color tokens
```

---

<p align="center">
  <small>Developed with ❤️ as part of the <strong>Masterminds 8</strong> Hackathon.</small>
</p>
