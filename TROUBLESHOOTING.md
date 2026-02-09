# Troubleshooting Guide

If you are experiencing issues running the application, please follow these steps to ensure a clean setup.

## 1. Clean Installation
Sometimes dependencies can get mixed up. Run these commands in your terminal (inside the `expense-tracker` directory) to reinstall everything:

```powershell
# Delete existing modules and lock file
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Reinstall dependencies
npm install
```

## 2. Running the App
After installation completes successfully, run:

```powershell
npm run dev
```
You should see output like:
```
  VITE v6.4.x  ready in ... ms
  ➜  Local:   http://localhost:5173/
```
Open that URL in your browser.

## 3. Common Errors

### "vite is not recognized"
This means dependencies weren't installed. Run `npm install`.

### "Error: PostCSS plugin tailwindcss requires PostCSS 8"
We have ensured compatibility, but a clean install (Step 1) usually fixes this.

### Browser shows a blank white screen
Check the browser console (F12) for errors. If you see `JSON.parse` errors, clear your Local Storage:
1. Open DevTools (F12)
2. Go to Application > Local Storage
3. Right-click and Clear
4. Refresh the page
