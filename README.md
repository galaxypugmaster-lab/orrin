# Orrin GitHub Pages website

This folder contains a ready-to-publish static website for Orrin.

## Files

- `index.html` — Marketing URL
- `support.html` — Support URL for App Store Connect and Google Play Console
- `privacy.html` — Privacy Policy
- `terms.html` — Terms of Use
- `account-deletion.html` — Account and data deletion instructions
- `styles.css` — shared design
- `orrin-theme.css` — Orrin-branded visual theme based on the current app style
- `script.js` — language switching and site settings
- `assets/` — Orrin icon and app screenshots used on the marketing page

## Recommended store URLs

After publishing the repository with GitHub Pages:

- Marketing URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/`
- Support URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/support.html`
- Privacy Policy URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/privacy.html`
- Terms of Use URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/terms.html`
- Account deletion URL: `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/account-deletion.html`

## Publish on GitHub Pages

1. Create a new public GitHub repository.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`.
6. Save and wait for GitHub to show the public URL.

## Before publishing

Open `script.js` and review:

```js
const SITE_CONFIG = {
  supportEmail: "support@budge-app.info",
  appStoreUrl: "",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.orrin.app"
};
```

- Replace `supportEmail` if you create a dedicated support mailbox.
- Add the final App Store link to `appStoreUrl` after the app is published.
- Change `googlePlayUrl` if the Android listing URL changes.
- Verify the policies whenever Orrin's SDKs, data processing, subscription products, or deletion flow change.
- Verify the FAQ steps against both the final iOS and Android interfaces.

The marketing and support pages include English, Spanish (Mexico), and French language switching. The legal text is in English and applies to both Android and iOS.
