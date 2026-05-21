# CricIQ — AI Cricket Insights Engine

Built for the APL 2026 Hackathon (GDG Cloud Gandhinagar).

CricIQ translates complex cricket match and player statistics into simple, actionable, fan-friendly insights using an autonomous AI agent powered by Gemini 2.0 Flash.

## Features
- **Live Match Dashboard**: Real-time simulated scoreboard with animated score updates.
- **AI Insight Agent**: Generates tactical (Coach), narrative (Fan), and predictive insights based on the live match state.
- **Player Spotlight**: Instantly get current form, historical trends, and bold predictions for any player.
- **Natural Language Query**: Ask plain-English questions about the match and get data-backed answers.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express
- **AI Model**: Google Gemini 2.0 Flash (`@google/genai` SDK)

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Google Gemini API Key

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Add your `GEMINI_API_KEY` to the `.env` file.
4. Start the server:
   ```bash
   node server.js
   ```
   The backend will run on `http://localhost:8080`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Deployment to Cloud Run
1. Navigate to the `backend` directory.
2. Build and submit to Google Cloud Build:
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/criciq-backend
   ```
3. Deploy to Cloud Run:
   ```bash
   gcloud run deploy criciq-backend --image gcr.io/YOUR_PROJECT_ID/criciq-backend --platform managed --set-env-vars GEMINI_API_KEY=your_api_key
   ```
