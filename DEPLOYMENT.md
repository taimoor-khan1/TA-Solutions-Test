# Deployment Guide

## Frontend Deployment on Netlify

### Option 1: Deploy via Netlify Dashboard (Recommended)

1. **Build the project locally first** (optional, to test):
   ```bash
   cd frontend
   npm install
   npm run build
   ```

2. **Go to Netlify Dashboard**:
   - Visit [https://app.netlify.com](https://app.netlify.com)
   - Sign up/Login with GitHub

3. **Add a new site**:
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select your repository: `taimoor-khan1/TA-Solutions-Test`

4. **Configure build settings**:
   - **Base directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `frontend/build`

5. **Set Environment Variables**:
   - Go to Site settings → Environment variables
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.herokuapp.com/api/currency`
   - Replace `your-backend-url.herokuapp.com` with your actual backend URL

6. **Deploy**:
   - Click "Deploy site"
   - Wait for the build to complete

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize and deploy**:
   ```bash
   cd frontend
   netlify init
   # Follow the prompts:
   # - Create & configure a new site
   # - Team: Select your team
   # - Site name: (choose a name or press enter for auto-generated)
   # - Build command: npm run build
   # - Directory to deploy: build
   
   # Set environment variable
   netlify env:set REACT_APP_API_URL https://your-backend-url.herokuapp.com/api/currency
   
   # Deploy
   netlify deploy --prod
   ```

## Backend Deployment

Since Netlify is primarily for static sites, you'll need to deploy the NestJS backend separately. Here are recommended options:

### Option 1: Railway (Recommended - Easy & Free tier available)

1. Visit [https://railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-detect NestJS
6. Set root directory to `backend`
7. Add environment variables if needed
8. Deploy!

### Option 2: Render

1. Visit [https://render.com](https://render.com)
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Connect your repository
5. Configure:
   - **Name**: currency-converter-api
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
6. Deploy!

### Option 3: Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set buildpack: `heroku buildpacks:set heroku/nodejs`
5. Deploy:
   ```bash
   cd backend
   git subtree push --prefix backend heroku main
   ```

### After Backend Deployment

1. Update the `REACT_APP_API_URL` environment variable in Netlify with your backend URL
2. Redeploy the frontend if needed

## Quick Deploy Commands

### Frontend (Netlify):
```bash
cd frontend
npm install
npm run build
netlify deploy --prod
```

### Backend (Railway/Render):
- Follow the platform-specific instructions above
- Make sure to set the root directory to `backend`

## Important Notes

- The backend API URL must be accessible via HTTPS in production
- CORS is already configured in the backend to allow requests from your Netlify domain
- Update the CORS origin in `backend/src/main.ts` if needed:
  ```typescript
  app.enableCors({
    origin: 'https://your-netlify-app.netlify.app',
    credentials: true,
  });
  ```

## Testing Production Build Locally

```bash
# Frontend
cd frontend
npm run build
npm install -g serve
serve -s build

# Backend
cd backend
npm run build
npm run start:prod
```

