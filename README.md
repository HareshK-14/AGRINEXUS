<div align="center">

<!-- Hero Banner -->
<img src="https://img.shields.io/badge/AgriNexus_AI-Agricultural_Intelligence_%26_Farm--to--Market_Platform-16A34A?style=for-the-badge&logo=leaflet&logoColor=white" alt="AgriNexus AI" />

# 🌱 AgriNexus AI
### *Plan Smarter. Grow Better. Earn Better. Waste Less.*
**மண் முதல் சந்தை வரை — தமிழ் & English Bilingual Agricultural Decision-Support Platform**

[![React](https://img.shields.io/badge/React-19.3-2563EB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3.4-6DB33F?style=flat-square&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![OR-Tools](https://img.shields.io/badge/OR--Tools-GLOP_LP-0F766E?style=flat-square&logo=google&logoColor=white)](https://developers.google.com/optimization)

[Features](#-core-capabilities) •
[Architecture](#-system-architecture) •
[Scientific AI Safeguards](#-scientific-ai-safeguards) •
[Quick Start](#-quick-start) •
[Project Structure](#-repository-structure) •
[API Docs](#-api-endpoints)

</div>

---

## 🌍 Overview

**AgriNexus AI** is a full-stack, role-based **Agricultural Intelligence and Digital Farm-to-Market Platform** engineered for **Farmers**, **Wholesale Buyers & FPOs**, and **Agronomist Administrators**.

Built with an emphasis on **scientific soil accountability**, **post-harvest food-loss reduction**, **linear-programming logistics optimization**, and **bilingual voice accessibility (English & தமிழ்)**, AgriNexus AI connects farm-level agronomic planning directly to transparent procurement and mandi market intelligence.

> [!NOTE]
> **Scientific Honesty First:** AgriNexus AI strictly separates **optical visual proxies** (from field/soil photos) from **certified laboratory soil chemistry** (from verified Soil Health Cards). Standard smartphone photos never fabricate NPK, pH, or EC lab values.

---

## ✨ Core Capabilities

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🌾 For Farmers (விவசாயிகள்)</h3>
      <ul>
        <li><b>12-Parameter Soil & Crop Planning:</b> Manage macro, secondary, and micronutrient profiles (N, P, K, S, Zn, Fe, Cu, Mn, B, pH, EC, OC) with provenance tracking (<i>Lab Verified</i>, <i>Extracted</i>, <i>Farmer Entered</i>, <i>Visual Estimate</i>).</li>
        <li><b>Dynamic Crop Recommendation Engine:</b> Real-time Top-5 suitability scoring across Paddy, Black Gram, Sesame, Groundnut, and Maize calibrated by season (<i>Kuruvai, Samba, Thaladi, Navarai</i>), irrigation source, soil type, and district.</li>
        <li><b>Certified TNAU Seed Advisor & Calculator:</b> Recommends varieties (e.g., <code>CR 1009 Sub-1</code>, <code>ADT 53</code>, <code>VBN 8</code>, <code>TMV 14</code>, <code>VRI 2</code>), computes exact seed quantities (<code>Rate × Acres</code>), and links to official seed portals.</li>
        <li><b>Harvest & Post-Harvest Loss Tracking:</b> Batch grading (A/B/C), stage-wise food-loss accounting, surplus calculation, packhouse/storage booking, and FPO aggregation.</li>
        <li><b>Mandi & Buyer Access:</b> Compare mandi modal prices vs. transport deductions for true <i>Net Realization</i> and respond to direct buyer offers.</li>
        <li><b>State-Wise Government Schemes & Crop Insurance:</b> Searchable directory for Tamil Nadu (<i>TN Agrisnet, Uzhavar</i>), Karnataka (<i>Raita Mitra, FRUITS, Samrakshane, K-KISAN</i>), and Central schemes (<i>PM-KISAN, PMFBY, AIF, MIDH</i>).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🎙️ Vivasayi AI Voice Assistant (விவசாயி AI)</h3>
      <ul>
        <li><b>Bilingual Voice I/O:</b> Hands-free Tamil (<code>ta-IN</code>) and Indian English (<code>en-IN</code>) speech recognition & text-to-speech readout via browser Web Speech APIs.</li>
        <li><b>Always-On Floating Voice Pill:</b> Accessible from any farmer or buyer screen with one tap, plus audio replay on every response.</li>
        <li><b>Domain-Tuned Quick Chips:</b> Instant voice answers for crop fit, NPK doses, Cauvery Delta mandi MSP rates, certified seed centers, blast disease control, and PMFBY insurance.</li>
      </ul>
      <h3>🚚 For Wholesale Buyers & FPOs</h3>
      <ul>
        <li><b>Direct Procurement Hub:</b> Filter live farmer batches by crop, district, grade, quantity, price, and harvest date; inspect dossiers and submit purchase offers.</li>
        <li><b>Google OR-Tools GLOP Allocation:</b> Multi-batch Linear Programming optimizer that maximizes net realization while minimizing freight costs (<code>₹1.20/km/quintal</code>).</li>
        <li><b>MarketMind Intelligence & QR Traceability:</b> Historical mandi trends alongside scannable batch provenance QR codes (<code>react-qr-code</code> + <code>ZXing</code>).</li>
      </ul>
      <h3>🛡️ For Platform Admins & Agronomists</h3>
      <ul>
        <li><b>Platform Command Center & User Registry:</b> Role-Based Access Control across <code>FARMER</code>, <code>BUYER</code>, and <code>ADMIN</code> accounts.</li>
        <li><b>ML Health & Evaluation:</b> Inspect scikit-learn Random Forest model metrics, FastAPI service status, and Sampurna-aligned food-loss impact reporting.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Client["🌐 Frontend — React 19 + TypeScript + Vite (Port 5173)"]
        UI["Farmer / Buyer / Admin Dashboards"]
        Voice["Vivasayi Voice AI (Web Speech API)"]
        QR["QR Traceability & Charts"]
    end

    subgraph CoreAPI["☕ Core Backend — Spring Boot 3.3.4 / Java 17 (Port 8085)"]
        Auth["JWT Auth & RBAC Security"]
        Crops["Crop, Seed & AgriVision REST APIs"]
        Flyway["Flyway Migrations & JPA"]
    end

    subgraph ML["🧠 AI & Optimization — Python FastAPI (Port 8001)"]
        RF1["RandomForest Crop Recommender"]
        RF2["RandomForest Yield Estimator"]
        Vision["AgriVision Optical Analyzer (PIL / NumPy)"]
        OR["Google OR-Tools GLOP Solver"]
    end

    DB[("🐘 PostgreSQL 18\nDatabase: agrinexus (Port 5432)")]

    UI -->|"/api proxy"| CoreAPI
    Voice --> UI
    Auth --> DB
    Flyway --> DB
    Crops -->|"RestTemplate"| ML
```

---

## 🔬 Scientific AI Safeguards

AgriNexus AI enforces clear epistemic boundaries between **visual surface sensing** and **laboratory soil testing**:

| Data Modality | What AgriNexus Extracts | What It Never Fabricates |
|---|---|---|
| **Field / Soil Photographs** | Canopy coverage %, Green Leaf Index (GLI) proxy, surface darkness & moisture proxies, clod aggregation cues | ❌ Chemical Nitrogen (N), Phosphorus (P), Potassium (K), Soil pH, or EC |
| **Soil Health Card (PDF / Lab)** | Verified 12-parameter chemical & physical values with explicit source labels (`Laboratory Verified`, `Awaiting Confirmation`, `Farmer Entered`) | ❌ Unverified values never marked as Lab Verified |
| **Seed Marketplace** | Genuine verified portal links (`tnauseed.in`, `indiaseeds.com`, `tnagrisnet.tn.gov.in/esevai/`) | ❌ Fake live stock counts or fabricated seller listings |
| **Mandi Market Rates** | Stored modal prices with explicit observation date & data source | ❌ Simulated "live" ticker claims without a live feed |

---

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React `19.3`, TypeScript `6.0`, Vite `5.4`, Tailwind CSS `3.4`, React Router `7`, React Hook Form + Zod, Axios, `react-qr-code`, Web Speech API |
| **Backend** | Java `17`, Spring Boot `3.3.4`, Spring Security + JJWT `0.12.5`, Spring Data JPA, Flyway, SpringDoc OpenAPI / Swagger, Google ZXing `3.5.3` |
| **ML & Optimization** | Python, FastAPI `0.115`, Uvicorn, scikit-learn `1.5.2`, pandas, numpy, joblib, Google OR-Tools `9.11` (GLOP linear solver) |
| **Database** | PostgreSQL `18` (with H2 profile support for lightweight local testing) |

---

## 📁 Repository Structure

```text
AGRINEXUS/
├── backend/                          # Spring Boot 3.3.4 REST API (Port 8085)
│   ├── pom.xml
│   ├── .env.example
│   └── src/main/
│       ├── java/com/agrinexus/
│       │   ├── auth/                 # JWT login, registration, token refresh
│       │   ├── common/               # ApiResponse, PagedResponse, exceptions
│       │   ├── config/               # SecurityConfig, OpenApiConfig, WebConfig
│       │   ├── crops/                # AgriVisionController & CropRecommendationController
│       │   ├── security/             # JwtAuthenticationFilter & JwtTokenProvider
│       │   └── users/                # User, Role entities & repositories
│       └── resources/
│           ├── application.properties
│           └── db/migration/         # Flyway SQL migrations (V1, V2, V3)
│
├── frontend/                         # React 19 + Vite + TypeScript SPA (Port 5173)
│   ├── package.json
│   ├── vite.config.ts                # Proxies /api -> http://localhost:8085
│   └── src/
│       ├── App.tsx                   # Role routing, navigation & Vivasayi Voice AI
│       └── components/
│           ├── FarmerDashboard.tsx
│           ├── SoilAnalysisCropAdvisor.tsx
│           ├── HarvestPostHarvestManagement.tsx
│           ├── MandiMarketRates.tsx
│           ├── GovernmentSchemes.tsx
│           ├── BuyerProcurementHub.tsx
│           ├── BuyerAllocationOptimizer.tsx
│           ├── MarketMindView.tsx
│           ├── SampurnaImpactPanel.tsx
│           └── ...                   # AgriVision, CropGrowthTracker, MyFarmProfile, etc.
│
├── ml-service/                       # Python FastAPI ML Microservice (Port 8001)
│   ├── requirements.txt
│   ├── scripts/train_models.py       # Trains & serializes scikit-learn models
│   └── app/
│       ├── main.py                   # FastAPI app & startup model loader
│       ├── models/                   # crop_recommender, yield_estimator, vision_analyzer, allocation_optimizer
│       ├── routers/                  # /recommend, /predict, /optimize, /agri-vision, /health
│       ├── schemas/                  # Pydantic request/response schemas
│       └── trained_models/           # Pre-trained .joblib model & encoder artifacts
│
├── run_all.bat                       # Interactive Windows master launcher
├── setup_database.bat                # Windows PostgreSQL setup wrapper
└── setup_database.ps1                # Automated PostgreSQL 18 schema & seed script
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `18+` & **npm**
- **Java JDK 17** & **Maven**
- **Python 3.10+**
- **PostgreSQL 18** (running on port `5432`)

### 1. Clone the Repository
```bash
git clone https://github.com/HareshK-14/AGRINEXUS.git
cd AGRINEXUS
```

### 2. Initialize PostgreSQL Database
Run the automated PowerShell/batch setup (creates user `agrinexus`, database `agrinexus`, and applies `V1` & `V2` SQL scripts):
```powershell
.\setup_database.bat
```
> Default local dev datasource: `jdbc:postgresql://localhost:5432/agrinexus` (`agrinexus` / `agrinexus123`). Configure overrides via `backend/.env` or environment variables (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`).

### 3. Launch All Services

#### Option A — One-Click Windows Master Launcher
```cmd
run_all.bat
```
Select **`[4] Start ALL Services`** to launch ML Service (`8001`), Spring Boot (`8085`), and React Vite (`5173`) in separate terminal windows.

#### Option B — Manual Service Startup

<details>
<summary><b>1️⃣ Start Python FastAPI ML Service (Port 8001)</b></summary>

```bash
cd ml-service
python -m venv venv
# Windows: venv\Scripts\activate   |   Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
python scripts/train_models.py
python -m uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

</details>

<details>
<summary><b>2️⃣ Start Spring Boot Backend (Port 8085)</b></summary>

```bash
cd backend
mvn spring-boot:run
```

</details>

<details>
<summary><b>3️⃣ Start React Frontend (Port 5173)</b></summary>

```bash
cd frontend
npm install
npm run dev
```

</details>

---

## 🌐 Service URLs & Demo Workspaces

| Service | URL | Notes |
|---|---|---|
| **Web Application** | [http://localhost:5173](http://localhost:5173) | Farmer, Buyer & Admin Dashboards |
| **Spring Boot API** | [http://localhost:8085](http://localhost:8085) | REST API + Swagger UI at `/swagger-ui.html` |
| **FastAPI ML Service** | [http://localhost:8001](http://localhost:8001) | Interactive Docs at `/docs` |

### Built-in Demo Profiles
| Role | Name | Email | Focus Area |
|---|---|---|---|
| **FARMER** | Rajesh Kumar | `farmer1@demo.com` | Thanjavur (Cauvery Delta) — Soil, Seeds, Harvest & Schemes |
| **BUYER** | Kavitha Agro Traders | `buyer1@demo.com` | Chennai & Trichy — Procurement, GLOP Allocation & QR Traceability |
| **ADMIN** | System Administrator | `admin@agrinexus.gov.in` | Coimbatore HQ — Command Center, ML Metrics & Impact Reports |

---

## 🔌 API Endpoints

### Spring Boot Core API (`:8085`)
- `POST /api/auth/login` · `POST /api/auth/register` · `POST /api/auth/refresh` · `POST /api/auth/logout`
- `POST /api/crops/recommend` — Top-5 dynamic crop suitability evaluation
- `GET /api/crops/seed-varieties` — TNAU certified seed varieties by crop & season
- `GET /api/crops/seed-products` — Verified seed suppliers (`tnauseed.in`, `indiaseeds.com`, `tnagrisnet.tn.gov.in`)
- `POST /api/crops/calculate-seed-requirement` — Acreage-scaled seed quantity & cost breakdown
- `POST /api/crops/compare-crops` — Top-3 crop agronomic & economic comparison
- `POST /api/crops/save-selection` — Persist selected crop & seed plan
- `POST /api/agri-vision/analyze-field` · `POST /api/agri-vision/crop-product-recommendations`

### FastAPI ML Microservice (`:8001`)
- `GET /health` — Service & model readiness check
- `POST /recommend/...` — Random Forest crop classification
- `POST /predict/...` — Random Forest yield regression
- `POST /optimize/...` — Google OR-Tools GLOP buyer allocation optimizer
- `POST /agri-vision/...` — Optical vegetation & soil surface proxy analysis

---

<div align="center">

Built with ❤️ for sustainable farming, scientific transparency, and zero-waste farm-to-market supply chains.

**[⬆ Back to Top](#-agrinexus-ai)**

</div>
