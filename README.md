# Currency Converter Application

A full-stack currency converter application built with NestJS backend and React frontend, featuring real-time and historical currency conversion with persistent conversion history.

## Features

- ✅ Dynamic currency support from FreeCurrencyAPI
- ✅ Real-time currency conversion
- ✅ Historical exchange rate conversion (bonus feature)
- ✅ Conversion history with date and time
- ✅ Persistent storage using localStorage
- ✅ Mobile-first responsive design
- ✅ Loading states for all API requests
- ✅ Bootstrap styling

## Tech Stack

### Backend
- NestJS
- TypeScript
- Axios for API calls

### Frontend
- React (Functional Components with Hooks)
- Bootstrap 5
- Axios for API calls
- localStorage for persistence

## Quick Start

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
npm install
npm run start:dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

## Deployment

### Frontend on Netlify

1. **Go to [Netlify Dashboard](https://app.netlify.com)** and sign in with GitHub
2. Click **"Add new site"** → **"Import an existing project"**
3. Select your repository: `taimoor-khan1/TA-Solutions-Test`
4. Configure build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `frontend/build`
5. Add environment variable:
   - Go to **Site settings** → **Environment variables**
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.herokuapp.com/api/currency`
   - (Replace with your actual backend URL after deploying backend)
6. Click **"Deploy site"**

### Backend Deployment

Deploy the backend to Railway, Render, or Heroku. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

**Quick Railway Deploy:**
1. Visit [railway.app](https://railway.app)
2. Sign up with GitHub
3. New Project → Deploy from GitHub
4. Select repository
5. Set root directory to `backend`
6. Deploy!

## API Endpoints

### Backend API (http://localhost:3001/api/currency)

- `GET /currencies` - Get all available currencies
- `GET /latest?base=USD` - Get latest exchange rates
- `GET /historical?base=USD&date=2023-01-01` - Get historical exchange rates
- `GET /convert?amount=100&from=USD&to=EUR&date=2023-01-01` - Convert currency

## Project Structure

```
├── backend/          # NestJS backend
│   ├── src/
│   │   ├── currency/ # Currency service and controller
│   │   └── main.ts   # Entry point
│   └── package.json
├── frontend/         # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── services/   # API services
│   │   └── utils/      # Utilities
│   └── package.json
└── netlify.toml      # Netlify configuration
```

## Environment Variables

### Frontend
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:3001/api/currency)

### Backend
- `PORT` - Server port (default: 3001)
- `FRONTEND_URL` - Frontend URL for CORS (optional)

## License

MIT

