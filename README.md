# IceHub Frontend

This is the frontend application for IceHub Cold Storage Management System.

## Deployment on Vercel

### Prerequisites
- Node.js 18+ installed
- Vercel CLI installed (`npm i -g vercel`)

### Steps to Deploy

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

### Environment Variables

Set the following environment variable in Vercel dashboard:
- `REACT_APP_API_URL`: Your backend API URL (e.g., `https://your-backend-api-url.herokuapp.com/api`)

### Manual Deployment

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Set the root directory to `frontend`
5. Set build command to `npm run build`
6. Set output directory to `build`
7. Add environment variable `REACT_APP_API_URL`
8. Deploy!

## Local Development

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Notes

- Make sure to update the `REACT_APP_API_URL` environment variable in Vercel dashboard with your actual backend API URL
- The backend should be deployed separately (e.g., on Heroku, Railway, or any other hosting service)
- CORS should be configured on the backend to allow requests from your Vercel domain
