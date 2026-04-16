# 🆘 RoadSoS — AI-Powered Emergency Road Assistance

> **IIT Madras Road Safety Hackathon 2026** | Problem Statement 1.3

---

## 📖 Overview

RoadSoS is an AI-powered WhatsApp chatbot that helps road accident victims and bystanders **instantly find nearby emergency services** — hospitals, police stations, ambulance services, towing, and more — simply by sharing their location on WhatsApp.

No app download. No registration. Works on any phone with WhatsApp.

---

## 🎯 Problem It Solves

During road accidents, the critical **"golden hour"** immediately after the incident determines survival outcomes. Victims and bystanders often don't know:
- Which hospital is closest and equipped for trauma care
- Which police station has jurisdiction
- How to find vehicle rescue / towing services

RoadSoS bridges this gap with a **sub-10-second response** via the world's most widely used messaging app.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🏥 Emergency Services | Nearest hospitals, trauma centres, police stations |
| 🚗 Vehicle Rescue | Towing services, puncture shops, fuel stations |
| 🌍 Global Coverage | Works in any country via Google Places API |
| 📶 Low-Network Fallback | Provides national emergency numbers when services can't be fetched |
| 🤖 AI Understanding | Claude AI understands natural language in any language |
| 💬 WhatsApp Native | No app install — works on any phone |
| 📍 Location Memory | Remembers your location for follow-up queries |

---

## 🏗️ Architecture

```
User (WhatsApp)
      │
      ▼
  Twilio API  ◄──────────────────────────────────┐
      │                                           │
      ▼                                           │
Next.js Webhook (pages/api/whatsapp.js)           │
      │                                           │
      ├──► Claude AI (Intent Detection)           │
      │         • Understands user message        │
      │         • Detects urgency level           │
      │         • Responds in user's language     │
      │                                           │
      ├──► Google Places API                      │
      │         • Nearby hospitals                │
      │         • Police stations                 │
      │         • Towing services                 │
      │         • Puncture shops                  │
      │                                           │
      ├──► Session Manager                        │
      │         • Remembers user location         │
      │         • Tracks conversation state       │
      │                                           │
      └──────────────────────────────────────────►┘
                  Formatted WhatsApp Response
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | Next.js 14 (API Routes) |
| **WhatsApp** | Twilio WhatsApp API |
| **AI** | Anthropic Claude (claude-sonnet-4) |
| **Location** | Google Places API |
| **Deployment** | Vercel |
| **Frontend** | Next.js + CSS |

---

## 🚀 Setup & Deployment

### Prerequisites
- Node.js 18+
- Twilio account with WhatsApp sandbox enabled
- Anthropic API key
- Google Places API key

### 1. Clone & Install
```bash
git clone https://github.com/your-repo/roadsos
cd roadsos
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.local.example .env.local
```

Fill in your keys in `.env.local`:
```
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxx
GOOGLE_PLACES_API_KEY=AIzaxxxxxxxxx
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### 3. Run Locally
```bash
npm run dev
```

Use [ngrok](https://ngrok.com) to expose your local server:
```bash
ngrok http 3000
```

### 4. Configure Twilio Webhook
In Twilio Console → Messaging → WhatsApp Sandbox:
- Set webhook URL to: `https://your-ngrok-url.ngrok.io/api/whatsapp`
- Method: `POST`

### 5. Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

Set all environment variables in Vercel Dashboard → Project → Settings → Environment Variables.

Update Twilio webhook to your Vercel URL: `https://your-app.vercel.app/api/whatsapp`

---

## 📱 User Flow

```
1. User texts "accident" or "help" to RoadSoS WhatsApp number
2. Bot responds with a warm, calm message asking for location
3. User taps 📎 → Location → Send Current Location
4. Bot fetches nearby services from Google Places API
5. User receives formatted list with:
   - Hospital name + address + distance + Maps link
   - Police station details
   - Towing service details
6. User can ask follow-up questions (e.g., "find puncture shop")
7. Bot uses saved location for follow-up queries
```

---

## 🌐 Offline / Low-Network Fallback

When Google Places API returns no results (poor connectivity):

```
😔 I couldn't find services in your area right now.

Emergency Numbers:
• 112 — Universal Emergency (India)
• 108 — Ambulance
• 100 — Police
• 1033 — Road Accident Helpline
• 101 — Fire
```

---

## 📊 Evaluation Criteria Coverage

| Criteria | How RoadSoS Addresses It |
|---|---|
| **Reliability & Data Accuracy** | Google Places API with real-time data; 5km default radius with fallback to 10km |
| **Number of Contacts Fetched** | Top 3 results per service type = up to 12 contacts per query |
| **Offline Functionality** | National emergency numbers shown when API unavailable |
| **Innovation** | Claude AI for multilingual NLU + conversation memory + location persistence |
| **Information Integration Across Countries** | Google Places works globally; emergency numbers localized per country (extensible) |

---

## 🌍 Global Applicability

RoadSoS works in any country because:
1. **Google Places API** has global coverage
2. **Claude AI** responds in the user's language (Hindi, Tamil, French, etc.)
3. Emergency number fallbacks are configurable per country

---

## 🔐 Privacy & Security

- No user data is stored persistently (session-only, in-memory)
- Location data is used only to query Google Places — never logged
- Twilio handles all WhatsApp encryption

---

## 📁 Project Structure

```
roadsos/
├── pages/
│   ├── index.js          # Web dashboard / landing page
│   └── api/
│       ├── whatsapp.js   # Main Twilio webhook
│       └── health.js     # Health check endpoint
├── lib/
│   ├── places.js         # Google Places API integration
│   ├── claude.js         # Claude AI intent detection
│   ├── twilio.js         # WhatsApp message sending
│   └── session.js        # User session management
├── .env.local.example    # Environment variables template
├── package.json
├── next.config.js
└── README.md
```

---

## 👥 Team

Built for the **Road Safety Hackathon 2026** organised by:
- Centre of Excellence for Road Safety (CoERS)
- RBG Labs, IIT Madras

---

## 📄 License

MIT License — Free to use, modify, and deploy.
