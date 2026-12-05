# JARVIS PRO — Official Android Release Portal

A static GitHub Pages site for the JARVIS PRO Android release.

## Inspected application build

- Version: 3.5.0 (version code 2350)
- Package: com.mokshith.jarvis.ai
- Minimum Android: 8.0 / API 26
- Target Android: 16 / API 36
- ABI: arm64-v8a

The public portal intentionally does not publish APK checksums, signing-certificate fingerprints, or a detailed sensitive-permission inventory.

## App capability descriptions

The feature descriptions on the portal were checked against the uploaded 3.5.0 APK's manifest, Flutter asset strings and bundled service declarations. They distinguish included app components from integrations that need credentials, user consent, device permissions or an external worker. No AI video model weights were found in the APK.

## Release delivery

The site reads the latest public GitHub Release and prefers a standalone app-arm64-v8a.apk asset. If the release only has an archive, the portal identifies it as an archive and tells users to extract the APK. A direct APK download is not advertised unless that APK actually exists as a public release asset.

Current repository: https://github.com/mokshith7777/Jarvis-Apk
Portal: https://mokshith7777.github.io/Jarvis-Apk/

## Privacy

Do not publish APK checksums, signing fingerprints, bot tokens, OAuth secrets, or private credentials in the website or release notes. The portal is static and does not read data from the installed Android app. Remote analytics are not active in this page.

## GitHub Pages

The Pages workflow deploys the repository root from main. Set the Pages deployment source to GitHub Actions.
