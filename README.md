# Portfolio Reporting

Daily multi-currency portfolio reporting prototype built with React, FastAPI, and MongoDB Atlas.

## What is included

- Dashboard for portfolio value, daily P&L, holdings, and allocation.
- Manual buy/sell trade entry with server-side validation.
- Effective-dated transactions: entering a historic trade triggers recalculation from that trade date.
- Daily market-to-market valuation, cost basis, and unrealised P&L.
- MongoDB Atlas-ready persistence, with in-memory demo data if `MONGODB_URI` is not configured.

## Run locally

### API

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Web app

```powershell
cd frontend
npm install
npm run dev
```

The dashboard runs at the URL Vite prints (normally `http://localhost:5173`).

## MongoDB Atlas

Copy `backend/.env.example` to `backend/.env` and supply an Atlas connection string. Do not commit this file.

```text
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>?retryWrites=true&w=majority
MONGODB_DATABASE=portfolio_reporting
```

Without it, the API uses seeded in-memory demo data so the UI remains runnable.
