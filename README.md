# JARVIS PRO — Official Android Release Portal

Static website for JARVIS PRO Android releases. GitHub Pages only; APK files belong in GitHub Releases, never in the website source tree.

## Verified build metadata

- Package: `com.mokshith.jarvis.ai`
- Version: `3.5.0` (version code `2350`)
- Minimum Android: 8.0 / API 26
- Target Android: 16 / API 36
- ABI: `arm64-v8a`
- ABI: `arm64-v8a`

## Publish the APK

A public GitHub Release is currently published under tag `Main` with `jarvis-pro-3.5.0-arm64-only.3.zip`. The portal detects either the raw APK or a compatible release archive through the GitHub Releases API. When the ZIP is downloaded, extract `app-arm64-v8a.apk` before installing. For future releases, prefer attaching the APK directly so visitors can install without extracting an archive.

## GitHub Pages

The `.github/workflows/pages.yml` workflow deploys the repository root on every push to `main`. In Settings → Pages, select **GitHub Actions** as the deployment source. Expected URL: https://mokshith7777.github.io/Jarvis-Apk/

## Firebase (optional, Spark plan)

1. Add a Web app in Firebase project `jarvis-android77`.
2. Copy its public web config into `firebase-config.js` (apiKey and appId are blank by default).
3. Enable Google sign-in in Firebase Authentication and add `mokshith7777.github.io` to Authorized domains.
4. Create Firestore and publish `firestore.rules`.
5. Sign in with `mokshithreddy@gmail.com` for owner dashboard access.

No service-account key, private key, bot token, Cloud Functions, Firebase Hosting, or Storage is required. Browser analytics are best-effort and cannot be tamper-proof without a trusted backend. No fake counts are displayed.

## Repository security and maintenance

- Do not commit APK binaries, signing keys, service-account JSON, or bot tokens.
- Keep Play Protect enabled. Download installers only from the official release portal.
- An in-place Android update requires the same signing certificate as the installed app.
- Review permission prompts in Android; only grant access needed for features you choose to use.
- Support: mokshithreddy@gmail.com
