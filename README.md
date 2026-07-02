# ABC Mutual AI - Your Intelligent Investment Assistant

**22North Product Engineering Challenge 2026 — Challenge 3: Investor Self-Service Platform**

ABC Mutual AI is an enterprise-grade, conversational investor self-service platform designed to reduce repetitive customer support tickets by automating high-frequency servicing journeys while providing smooth escalation workflows to human wealth advisors.

Developed in modern React 19, TypeScript, and Express, the application features an immersive, cohesive conversational interface themed with beautiful **Natural Tones** (rich earth greens, clean warm sand backgrounds, and spacious modern typography). It comes equipped with a live interactive database sandbox to visualize real-time core registry mutations dynamically.

---

## 👥 Team & Submission Details

- **Team Name:** 22N Product Pioneers
- **Challenge Assigned:** Challenge 3 – Investor Self-Service Platform
- **Target Customer:** ABC Mutual Fund
- **Core Goal:** Automated resolution of SIP mandate failures, instant statements, KYC updates, and nominee adjustments through an intelligent relationship AI manager.

---

## 🛠️ Technology Stack Used

- **Client Application:** React 19, Vite 6, Motion (Framer Motion)
- **Styling Framework:** Tailwind CSS v4 (configured with the custom "Natural Tones" palette)
- **Icons:** Lucide-React
- **Backend Server:** Node.js, Express v4, TSX (TypeScript execution engine), Dotenv
- **AI Integration:** `@google/genai` (SDK utilizing Google Gemini 3.5 Flash)
- **Database Model:** Stateful In-Memory Sandbox Mock Database (resettable at runtime)

---

## 🚀 Local Installation & Run Instructions

To download and run this application seamlessly inside your local IDE (e.g., VS Code, Cursor):

### 1. Prerequisites
Ensure you have the following installed on your local machine:
- **Node.js** (v18.x or above recommended)
- **npm** (v9.x or above)

### 2. Extract and Open
Extract the downloaded ZIP package and open the directory inside your terminal or terminal-equipped IDE.

### 3. Install Dependencies
Install the required packages declared in `package.json`:
```bash
npm install
```

### 4. Setup Environment Variables
Create a local `.env` file at the root of the project. You can copy the contents of `.env.example`:
```bash
cp .env.example .env
```
Open `.env` and configure your API keys:
```env
# Required for full conversational intelligence.
# Get yours at https://aistudio.google.com/
GEMINI_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY"

# Optional: Port overrides are handled by our Express server (binds to port 3000)
PORT=3000
```
*Note: If `GEMINI_API_KEY` is omitted or left as default, the chat agent gracefully falls back to an offline rule-based routing simulator so that the app's functionality is fully interactive even without a network key.*

### 5. Start Development Server
Launch the full-stack server (Vite middleware proxy + Express API):
```bash
npm run dev
```
Open your browser and navigate to **`http://localhost:3000`** to interact with the application.

### 6. Building for Production
To package the app into production-ready assets:
```bash
npm run build
```
This compiles the React client-side assets into `dist/` and compiles the backend code into a single, highly optimized CommonJS file at `dist/server.cjs` with `esbuild`.

To start the compiled production build:
```bash
npm run start
```

---

## 📂 Core Repository Architecture

```text
├── .env.example            # Environment variables configuration guide
├── .gitignore              # Files to ignore in git version control
├── index.html              # Main HTML mount template
├── metadata.json           # Applet configurations
├── package.json            # Scripts, devDependencies, and dependencies
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite engine bundler configuration
├── server.ts               # Core full-stack Express server containing mock database & chat APIs
├── src/
│   ├── main.tsx            # React application entry point
│   ├── index.css           # Global CSS importing Tailwind CSS & custom Natural Tones font rules
│   ├── App.tsx             # Primary dashboard interface layout with modal actions and database tracking
│   ├── types.ts            # Shared TypeScript type definitions and interfaces
│   └── components/
│       └── SubmissionPanel.tsx # Immersive Challenge deliverables display (Architecture, API specifications, Journeys)
```

---

## 🛡️ The 4 Core Automated Self-Service Journeys

1. **SIP Mandate Failure Resolution:**
   - **Context:** User's monthly SIP installment of ₹5,000 bounced due to signature validation mismatch.
   - **Automated Flow:** Bot prompts the user to submit new banking credentials (IFSC, Bank, Account). The backend triggers an e-NACH secure token request, immediately resolving the block and restoring SIP status to **Active**.

2. **Instant Statements Generation:**
   - **Context:** Investor requires instant account statements, capital gains sheets, or tax certificates.
   - **Automated Flow:** AI instantly processes request, compiles the PDF server-side, updates the statement ledger, and renders a secure download link directly on the UI dashboard.

3. **Suspended KYC Remediation:**
   - **Context:** Mutual Fund KYC shows "Suspended" because the PAN is not linked to Aadhaar and address details are outdated.
   - **Automated Flow:** The application triggers an automated DigiLocker OTP linking simulation, verifying credentials and updating the investor status to **Verified** across all central registrar databases.

4. **Nominee Management:**
   - **Context:** User requests addition or share redistribution among family members.
   - **Automated Flow:** The assistant guides the user through allocation rules (total must sum to 100%), processes database updates, and files registry receipts automatically.

---

## 🤝 Advisor Escalation Matrix
Whenever the conversational engine detects:
- High value investor balance issues
- Suspicious transactions
- Complex nominee inheritance conflicts
- Angry sentiments (explicit complaints)
- Repeated failed e-NACH attempts

The bot outputs a `[CONNECT_ADVISOR]` command, immediately launching a live secure WebSocket connection to an active Mutual Fund Advisor on the dashboard.
