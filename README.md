# R³ — R CUBE
## The Global B2B Marketplace for Materials
**Reduce · Reuse · Recycle | "VALUE IS NEVER WASTE."**

---

### Executive Overview

R³ (R Cube) is a full-stack, 3D WebGL-powered, AI-enabled B2B marketplace platform purpose-built for secondary raw materials, industrial scrap off-cuts, obsolete electronics, and circular commodities.

R³ solves the two greatest friction points in the global \$500B+ industrial surplus trade:
1. **Quality & Grade Ambiguity:** Resolved through on-device and edge computer vision (EfficientNet-B0) + Shannon entropy uncertainty filtering, combined with accredited laboratory assay certificates (SGS, Bureau Veritas) and calibrated weighbridge ticketing.
2. **Contractual & Financial Default:** Resolved through bilateral cryptographic RFQ negotiations, 100% Escrow Custody locks, and immutable Digital Material Passports.

---

### Core Architectural Innovations

#### 1. Unified Business Account (Dual Buyer/Seller Operations)
In circular manufacturing, enterprises do not exist in single-role silos. A plastics molding factory liquidates scrap runners as a **Seller** while procuring recycled rPET pellets as a **Buyer**. R³ enforces **one unified legal corporate account** with seamless workspace role switching:
- **Unified Mode:** Combined circular balance ledger, gross merchandise turnover, net CO₂ abatement.
- **Buyer Mode:** Procurement RFQs, counteroffer bidding, incoming pre-shipment assay audits.
- **Seller Mode:** Automated AI lot listing, inbound quotation reviews, weighbridge upload, escrow payouts.

#### 2. Signature 3D Material Monolith
Engineered in WebGL / Three.js adhering to `threejs-engineering` and `react-three-fiber` best practices:
- Real-time material surface switching: **Refined Copper**, **Aerospace Aluminium 6063**, **Austenitic Steel 316**, **Hot Washed rPET Polymer Matrix**, and **Flint Cullet Silica Glass**.
- Orbital toroidal satellites representing the 3 Rs (*Reduce · Reuse · Recycle*).
- Delta-timed requestAnimationFrame loop with zero React re-renders.
- Full WebGL memory disposal and graceful non-WebGL fallback.

#### 3. Real AI/ML Computer Vision Pipeline
- **Backbone Architecture:** EfficientNet-B0 with custom industrial 32-material classification head.
- **Uncertainty & OOD Filter:** Shannon entropy ($H(p) = -\sum p_i \ln p_i$) and temperature-scaled softmax. Flags unknown, poor-quality, or ambiguous lots for mandatory human review.
- **Attribute Extraction:** Automatic estimation of material purity %, moisture %, surface contamination %, and indicative spot market valuation.
- **Human-in-the-Loop Active Learning:** Production endpoint (`POST /api/ai/feedback`) recording expert lab corrections for champion/challenger model retraining.

---

### Antigravity Skill Implementation Mapping

| Engineering Skill | Applied Responsibilities |
|---|---|
| `frontend-architecture` | Modular Next.js 15 App Router, clean server/client component boundaries, typed API client |
| `anti-ai-slop-design` | Banished generic purple blur blobs, identical SaaS cards, and fake controls; 1px hairline rules |
| `premium-ui-ux-design` | Rich industrial palette: Graphite, Copper, Brushed Steel; mathematical 8pt spatial scale |
| `threejs-engineering` | WebGL lifecycle management, geometry disposal, ACESFilmic tone mapping, ambient occlusion |
| `framer-motion-expert` | Modern `motion/react` v14.9 conventions, layoutId shared indicators, fluid page transitions |
| `responsive-web-engineering` | 320px, 375px, 390px, 430px, 768px, 1440px, and 1920px viewports with zero horizontal overflow |
| `visual-quality-assurance` | Automated runner (`verify-site.mjs`) driving headless Chrome across 7 distinct viewports |
| `ponytail` & `caveman` | Minimalist code hygiene, high-performance direct implementations, zero unnecessary bloat |

---

### Repository Structure

```
d:\R-Cube-main\
├── backend\
│   ├── app\
│   │   ├── main.py              # FastAPI application & lifespan startup hooks
│   │   ├── core\                # Config, async database engine, JWT security
│   │   ├── models\              # SQLAlchemy 2.0 models (User, Business, Listings, RFQs, Orders)
│   │   ├── schemas\             # Pydantic v2 validation contracts
│   │   ├── api\                 # Modular domain routers (Auth, Listings, RFQs, Orders, AI, Analytics)
│   │   ├── ai\                  # PyTorch EfficientNet-B0 classifier & benchmark evaluator
│   │   └── seed\                # Comprehensive seed generator for 14 categories & enterprise trades
│   ├── tests\                   # Pytest suite verifying endpoints, auth, and AI benchmark
│   └── run.py                   # Backend entrypoint
├── frontend\
│   ├── src\
│   │   ├── app\                 # Next.js App Router (18 routes compiled & validated)
│   │   ├── components\          # 3D Material Canvas, Ticker, Navigation, MaterialCard, RFQModal
│   │   └── lib\                 # Typed API client, utility functions
│   ├── public\                  # Brand assets & icons
│   └── tailwind.config.ts       # Bespoke industrial design tokens
├── .agents\skills\              # 20 workspace engineering skills
├── .vqa-reports\                # Automated visual QA reports & screenshots across 7 viewports
└── docker-compose.yml           # Production multi-container orchestration
```

---

### Quick Start Guide

#### 1. Backend Service (FastAPI)
```bash
cd backend
python -m pytest tests/ -v       # Run test suite (5/5 passed)
python run.py                   # Starts on http://127.0.0.1:8000
```

#### 2. Frontend Application (Next.js)
```bash
cd frontend
pnpm install
npx next build                  # Production build (18/18 static pages generated)
npx next start -p 3000          # Starts on http://localhost:3000
```

#### 3. Automated Visual QA Runner
```bash
node .agents/skills/visual-quality-assurance/scripts/verify-site.mjs http://127.0.0.1:3000 .vqa-reports
```

#### 4. Pre-Seeded Enterprise Credentials
- **Email:** `enterprise@rcube.market`
- **Password:** `RcubeMaster2026!`
- **Enterprise:** *Apex Global Materials & Precision Foundry Ltd.* (Verified GSTIN)
