# 🏥 CareConnect AI

**A Mini Healthcare Support Web App for NGOs**

CareConnect AI is a full-stack web application designed to help healthcare-focused NGOs manage patient support requests and coordinate volunteers efficiently. It features an AI-powered triage system that automatically prioritizes, summarizes, and categorizes patient concerns — enabling faster response times and better resource allocation.

> ⚠️ **Disclaimer**: This application does not provide medical diagnosis. The AI feature only summarizes and categorizes patient concerns for coordination purposes.

---

## 📋 Table of Contents

- [Problem Statement](#-problem-statement)
- [Features](#-features)
- [AI / Automation](#-ai--automation)
- [NGO Use Case](#-ngo-use-case)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Deployment](#-deployment)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [How This Helps NGOs](#-how-this-helps-ngos)

---

## 🎯 Problem Statement

Healthcare NGOs often struggle with:
- **Manual patient intake** that is slow and error-prone
- **No prioritization system** for incoming health concerns
- **Disconnected volunteer management** with spreadsheets or paper forms
- **Lack of visibility** into overall request volume and urgency

CareConnect AI addresses these challenges by providing a unified digital platform that automates intake, prioritizes requests using AI, and gives NGO coordinators a real-time dashboard.

---

## ✨ Features

### 1. Patient Support Form
- Collects patient details: name, email, age, city, health concern category, and a detailed message
- Supports 5 health concern categories: General Consultation, Mental Health Support, Elderly Care, Child Health, Emergency Assistance
- AI-powered analysis runs automatically on submission

### 2. AI-Powered Triage System
- **Priority Classification**: Automatically assigns High / Medium / Low priority based on keyword analysis
- **Smart Summary**: Generates a concise professional summary of the patient's concern
- **Category Suggestion**: Recommends the most appropriate health concern category
- **Ticket Generation**: Creates a unique ticket ID (e.g., CC-A1B2C3) for tracking

### 3. Volunteer Registration
- Simple registration form for volunteers who want to support the NGO
- Captures name, email, phone, skills, and availability preferences

### 4. NGO Dashboard
- Real-time statistics: total support requests, total volunteers, high-priority count
- Activity feed showing the latest 5 patient requests
- Priority-coded badges for quick visual scanning

### 5. Responsive Design
- Mobile-first responsive layout
- Modern healthcare theme with soft gradients and glassmorphism
- Smooth animations and micro-interactions

---

## 🤖 AI / Automation

### How It Works

When a patient submits their health concern, the AI engine processes the message in three steps:

**Step 1 — Priority Classification**
The engine scans for urgency keywords:
- 🔴 **High**: emergency, severe, chest pain, unconscious, bleeding
- 🟡 **Medium**: fever, headache, weakness, persistent symptoms
- 🟢 **Low**: consultation, checkup, routine, mild symptoms

**Step 2 — Smart Summary Generation**
Extracts recognized symptoms and duration, then constructs a professional clinical-style summary.

**Step 3 — Category Suggestion**
Maps keywords to the 5 health concern categories using a scoring system.

### Example

**Input:**
> "I have had fever, weakness and headache for the last three days and I am unable to visit a doctor."

**AI Output:**
| Field | Value |
|---|---|
| Priority | 🟡 Medium |
| Summary | Patient reports fever, weakness, headache lasting three days. Medical follow-up may be required. |
| Suggested Category | General Consultation |

### Technical Note
The current implementation uses a **rule-based AI simulation** that works without any external API keys. The architecture is designed as a drop-in replacement target — simply swap the `aiEngine.js` module to integrate OpenAI or any LLM API.

---

## 🏢 NGO Use Case

CareConnect AI is built for healthcare NGOs that:
- Operate community health camps or clinics
- Coordinate volunteers for home visits and health checks
- Need to triage incoming requests from patients who cannot easily visit a doctor
- Want to digitize their patient intake and volunteer management processes

### Real-World Scenario
A rural healthcare NGO receives 50+ patient requests daily via phone and walk-ins. With CareConnect AI:
1. Patients submit concerns online via the support form
2. The AI automatically triages and categorizes each request
3. Coordinators view the dashboard to see high-priority cases first
4. Volunteers are matched and dispatched based on the concern category

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| AI Engine | Rule-based (extensible to OpenAI) |
| Deployment | Vercel (frontend) + Render (backend) |

---

## 📁 Project Structure

```
MedicalWebApp/
├── client/                        # React frontend
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   ├── pages/                 # Route-level pages
│   │   ├── services/              # API service functions
│   │   ├── App.jsx                # Main app with routing
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global styles + Tailwind
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/                        # Express backend
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── models/                    # Mongoose schemas
│   │   ├── Patient.js
│   │   └── Volunteer.js
│   ├── controllers/               # Route handlers
│   │   ├── patientController.js
│   │   └── volunteerController.js
│   ├── routes/                    # Express routes
│   │   ├── patientRoutes.js
│   │   └── volunteerRoutes.js
│   ├── utils/
│   │   └── aiEngine.js            # AI simulation engine
│   ├── server.js                  # Entry point
│   └── .env.example
│
├── README.md
└── .gitignore
```

---

## 🚀 Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB Atlas account (free tier works) or local MongoDB

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/careconnect-ai.git
cd careconnect-ai
```

### 2. Set Up the Backend
```bash
cd server
npm install

# Create your environment file
cp .env.example .env
# Edit .env and add your MongoDB Atlas connection string
```

### 3. Set Up the Frontend
```bash
cd ../client
npm install
```

### 4. Run Locally
Start the backend (from `/server`):
```bash
npm run dev
```

Start the frontend (from `/client`):
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` and the API at `http://localhost:5000`.

---

## 🌐 Deployment

### Frontend → Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Set the **Root Directory** to `client`
4. Set the **Build Command** to `npm run build`
5. Set the **Output Directory** to `dist`
6. Add environment variable:
   - `VITE_API_URL` = your Render backend URL (e.g., `https://careconnect-api.onrender.com`)
7. Deploy

### Backend → Render

1. Go to [render.com](https://render.com) and create a new **Web Service**
2. Connect your GitHub repository
3. Set the **Root Directory** to `server`
4. Set the **Build Command** to `npm install`
5. Set the **Start Command** to `node server.js`
6. Add environment variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `CLIENT_URL` = your Vercel frontend URL
   - `PORT` = 5000
7. Deploy

---

## 📸 Screenshots

> Screenshots will be added after the first deployment.

| Page | Description |
|---|---|
| Home | Hero section with features overview |
| Patient Support | Form with AI-powered triage results |
| Volunteer Registration | Clean registration form |
| Dashboard | NGO overview with stats and activity feed |

---

## 🔮 Future Improvements

- [ ] **OpenAI Integration**: Replace the rule-based engine with GPT-4 for more nuanced analysis
- [ ] **Authentication**: Add login/signup for NGO coordinators with role-based access
- [ ] **Email Notifications**: Send confirmation emails to patients and volunteers
- [ ] **Volunteer Matching**: Auto-match volunteers to patient requests based on skills and location
- [ ] **Analytics Dashboard**: Charts and graphs for request trends over time
- [ ] **Multi-language Support**: Localization for regional languages
- [ ] **SMS Integration**: Twilio-powered SMS alerts for high-priority cases
- [ ] **Export Reports**: Download request data as CSV/PDF for reporting
- [ ] **Patient Follow-up Tracking**: Track the status of each request from intake to resolution

---

## 💡 How This Helps NGOs

### ⚡ Faster Patient Intake
Traditional paper-based or phone-based intake is slow and error-prone. CareConnect AI digitizes the entire process — patients submit their concerns online, and the system instantly generates a trackable ticket with AI analysis. What used to take 10–15 minutes per patient now takes under 2 minutes.

### 🤝 Better Volunteer Coordination
Volunteers register through a simple online form with their skills and availability. NGO coordinators can view the volunteer pool at a glance and match them to patient needs based on expertise — no more spreadsheet juggling.

### 🎯 Quick Request Prioritization
The AI engine automatically classifies each request as High, Medium, or Low priority. Coordinators see color-coded priority badges on the dashboard, allowing them to address urgent cases first. This prevents critical requests from getting buried under routine inquiries.

### 📉 Reduced Manual Effort
By automating ticket generation, priority assessment, and concern summarization, CareConnect AI eliminates hours of manual triage work. NGO staff can focus on what matters most — providing care and support to patients.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ for healthcare NGOs everywhere
</p>
