# RENDER DEPLOYMENT GUIDE

## Step-by-Step Deployment Instructions

### 1. Prerequisites
- GitHub account with your project repository
- Render.com account (free tier available)
- Bun or npm installed locally

### 2. Local Commands (Before Deployment)

Install dependencies:
```bash
bun install
# or
npm install
```

Build the project:
```bash
bun run build
# or
npm run build
```

Test locally:
```bash
bun start
# or
npm start
```

Then visit http://localhost:3000

### 3. Prepare for Render

✅ Updated package.json:
  - Added "start" script that runs the Express server
  - Added Node.js engine requirement (>=18.0.0)
  - Added Express as a dependency for serving the app

✅ Created server.js:
  - Express server to serve the built React app
  - Handles SPA routing (all routes return index.html)
  - Uses PORT environment variable (Render sets this automatically)

✅ Created render.yaml:
  - Render deployment configuration
  - Specifies build and start commands
  - Configures health checks and routing

### 4. Deploy to Render

1. Push code to GitHub (make sure all changes are committed):
   ```bash
   git add .
   git commit -m "Add Render deployment config"
   git push
   ```

2. Go to https://render.com and sign in

3. Click "New +" → Select "Web Service"

4. Connect your GitHub repository

5. Fill in the deployment details:
   - **Name:** real-estate-app
   - **Environment:** Node
   - **Build Command:** npm install && npm run build
   - **Start Command:** npm start
   - **Plan:** Free (or paid for better performance)

6. Click "Deploy"

### 5. After Deployment

Your app will be available at: https://your-app-name.onrender.com

### 6. Debugging Commands

If you need to rebuild:
```bash
bun run build
# or
npm run build
```

Check if dist folder is generated:
```bash
ls dist/
# or on Windows
dir dist
```

Test build output:
```bash
bun start
# or
npm start
```

### 7. Environment Variables (if needed in future)

You can add environment variables in Render dashboard:
1. Go to Service → Environment
2. Add variables as KEY=VALUE pairs

### Common Issues & Solutions

**Issue: "Cannot find module 'express'"**
- Solution: Make sure `npm install` ran during build
- Check package.json has express in dependencies

**Issue: "Port already in use"**
- Solution: Render automatically assigns PORT env var
- Our server uses process.env.PORT || 3000

**Issue: Routes showing 404**
- Solution: Our server.js handles SPA routing
- All routes fallback to index.html as configured

### File Summary

Files created/modified:
- ✅ package.json - Added start script and express dependency
- ✅ server.js - Express server for serving static files
- ✅ render.yaml - Render deployment configuration
- ✅ vite.config.ts - Already configured correctly

### Next Steps

1. Commit all changes to GitHub
2. Connect repository to Render
3. Deploy and monitor
4. Set up custom domain (optional)