# DadOS PWA prototype

Responsive Next.js prototype with guest challenge preview, local onboarding, seven-day challenge, The Weight We Carry, Plus preview, and installable PWA manifest/icons.

## Run on Windows
Install Node.js LTS, extract this ZIP, open PowerShell in the `dados-pwa` folder, then:
```
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy
Upload the **contents** of this project (not the ZIP itself) to a GitHub repository. In Vercel, import the repository, select Next.js, and deploy. HTTPS is required for normal PWA installation. In Chrome on Android, open the deployed site and choose Install app / Add to Home screen.

## Important limitations
This is a demo. Preferences and challenge progress use browser localStorage. There is **no real account system, cloud database, payment system, push notifications, or offline service worker**. Manifest/icons provide the initial installable-app foundation; offline functionality is not implemented. Production deployment and build have not been tested in this environment.
