# 📊 FinSight — AI-Powered Financial Health Monitoring for Indian Families

[![Next.js](https://img.shields.io/badge/Framework-Next.js%2016-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%204-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Auth-Firebase%2012-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**FinSight** is a state-of-the-art, intelligent financial health monitoring platform designed specifically for Indian middle-class households. It integrates local, privacy-preserving AI models with advanced cloud reasoning to eliminate "financial blindness." FinSight gives families a real-time, comprehensive understanding of their financial stability, analyzes risk profiles, simulates economic shocks, and offers unbiased, commission-free advisory.

---

## 🌟 Core Features

### 1. 📧 Smart Email Capture & Gmail Integration
* Securely syncs with your Gmail account to capture financial transactions.
* Scans notification emails (UPI, debit/credit cards, salary alerts, FDs) with strict domain validation for authenticity.
* Offloads heavy email parsing to secure background sync processes.

### 2. 🔐 Privacy-First Boundary (PII Sanitization)
* Built-in server-side data sanitization and masking engine ([sanitizer.ts](file:///C:/Users/KRIFEN%20KENRICH/Documents/lulaby/lib/sanitizer.ts)).
* Masking replaces account numbers (e.g., `XXXXXXXX1234`), credit card numbers, email addresses, Indian mobile numbers, and Government identifiers (PAN/Aadhaar) in-memory *before* they leave your local environment, ensuring that no sensitive PII is ever sent to cloud LLM servers.

### 3. 📉 Live Data-Driven Financial Dashboard
* Dynamic charts (category spend distribution, cash flow trends, net savings counters) bound to actual parsed statement JSON.
* Interactively tracks living expenses, EMIs, and investments.
* Real-time **Emergency Runway** tracker (displays how many months your family can survive if income stops).
* **Service Status Health Indicator Panel** displaying real-time connectivity for Gmail Sync, Ollama (Local LLM), and Google Gemini (Cloud AI).

### 4. 📂 PDF Statement Direct Uploads
* Allows dragging and dropping bank statement PDFs directly.
* Automatic trigger prompt for password-protected/encrypted statements. Decryption takes place securely in-memory on your local machine.

### 5. ⚡ Shock Simulation Engine
* Simulates unexpected financial stress before they happen:
  - **Job Loss**: Evaluates family runway without active monthly income.
  - **Medical Emergency**: Estimates shock recovery timeline following a sudden health invoice.
  - **Unexpected Expense**: Projects balance stability changes following a major sudden cost.

### 6. 🏆 Financial Buffer Score
* Automatically evaluates financial preparedness based on your income-to-savings ratio, debt burden, and liquidity, grading overall family stability out of 100.

### 7. 🏷️ Gold Timing Intelligence
* Tracks live market rates for gold in India.
* Provides predictive notifications and gold timing charts, advising families when it's best to buy or hold gold.

---

## 🤖 Hybrid Two-Tier AI Architecture

FinSight uses a specialized hybrid AI layout to achieve optimal privacy, low latency, and low operational cost:

```mermaid
graph TD
    A[Gmail Inbox / Uploaded PDF] --> B[Next.js Server PII Sanitizer]
    B -->|Masked Data: Account/PII Redacted| C{AI Processing Tiers}
    
    C -->|Tier 1: 80% Local processing| D[Local LLM / Qwen 2.5]
    C -->|Tier 2: 20% Complex Reasoning| E[Cloud AI / Gemini 2.5]
    
    D -->|In-Memory parsing| F[Dashboard Charts & Health Scoring]
    E -->|Stochastic Simulations| G[Unbiased Bank Scheme Recommender]
    
    C -->|API Overload / Offline Fallback| H[Rule-Based Fallback Engines]
    H -->|Deterministic parsing| F
    H -->|Deterministic recommendations| G
```

* **Tier 1 (Local - Qwen 2.5 14B)**: Runs locally on-device (via Apple Silicon MLX or Windows/Linux Ollama) for high-frequency transactions extraction, categorization, threshold checks, and balance tracking. 
* **Tier 2 (Cloud - Gemini 2.5 Pro/Flash)**: Leveraged only for complex, low-frequency reasoning like running shock simulations, comparing government schemes (PPF, NPS, Sukanya Samriddhi), and formulating recovery narratives.
* **Robust API Fail-safes**: When cloud APIs are overloaded or offline, the app triggers automatic exponential backoff retries. If failures persist, it gracefully falls back to local regex-based statement parsing ([fallback-parser.ts](file:///C:/Users/KRIFEN%20KENRICH/Documents/lulaby/lib/fallback-parser.ts)) and advice generators ([fallback-recommender.ts](file:///C:/Users/KRIFEN%20KENRICH/Documents/lulaby/lib/fallback-recommender.ts)), guaranteeing zero crashes.

---

## 🛠️ Step-by-Step Installation & Setup

Follow these instructions to run FinSight on your local machine:

### Prerequisites
* **Node.js**: Version 18.x or newer
* **npm** or **pnpm**
* A **Firebase Project** (free tier) for user authentication.
* A **Google Cloud Project** with the Gmail API enabled.
* A **Gemini API Key** (from Google AI Studio).

---

### Step 1: Clone and Install Dependencies
```bash
git clone https://github.com/your-username/finsight.git
cd finsight
npm install
```

---

### Step 2: Configure Environment Variables
Create a `.env.local` file in the root directory of the project and populate it with your credentials:

```env
# 🔑 Google Gemini Cloud API Key
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here

# 📧 Google Cloud OAuth Credentials (Gmail API)
# Register these at https://console.cloud.google.com/
CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
CLIENT_SECRET=your_google_oauth_client_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000

# 🔥 Firebase Web App Credentials
# Register these at https://console.firebase.google.com/
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_auth_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_bucket.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# 🤖 Local LLM Server Configurations (Optional fallback)
MLX_SERVER_URL=http://127.0.0.1:8080
OLLAMA_SERVER_URL=http://127.0.0.1:11434
OLLAMA_MODEL_NAME=qwen2.5:14b
```

---

### Step 3: Set Up Auth Services & Google APIs

#### A. Configure Firebase Authentication
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project.
3. Navigate to **Authentication** → **Sign-in method**.
4. Enable the **Email/Password** provider.
5. Enable the **Google** provider (add your project support email and save).

#### B. Configure Google OAuth Redirect URIs
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Go to **APIs & Services** → **Credentials**.
3. Under OAuth 2.0 Client IDs, click your Client ID to edit.
4. Add the following URIs under **Authorized Redirect URIs**:
   ```text
   http://localhost:3000/api/gmail/callback
   ```
5. Save changes and wait 5 minutes for Google to update.

---

### Step 4: Run the Development Server

Start the application locally:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

1. **Sign Up**: Register a new user profile on the login screen using Email/Password or Google Sign-in.
2. **Connect Gmail**: Once on the dashboard, click **Connect Gmail** in the navigation bar to grant the read-only transaction parsing permission.
3. **Analyze**: Head to **Bank Schemes** and click **Extract from Email** to scan your statements, or drop a PDF statement on the **Dashboard** upload card.

---

## 📈 Roadmap

- [ ] **Open Banking integration**: Direct, secure bank database syncs via standard Indian Account Aggregators (AA framework).
- [ ] **Regional Languages**: Multi-language support (Hindi, Tamil, Telugu, Bengali, etc.) for wider family accessibility.
- [ ] **Advanced Long-Term Forecasting**: Multi-year simulation plans for child education, marriage, and retirement goals.
- [ ] **Corporate Wellness white-labeling**: B2B platforms for company HR financial wellness drives.

---

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.
