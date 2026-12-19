# Wayward — iPhone PWA test package

This is the latest **Wayward** build with its existing gameplay and save identifiers retained, plus iPhone touch/safe-area styling, a web-app manifest, the compass app icon, and offline caching of the app shell.

## Install for iPhone testing

1. **Back up any existing progress first**: in the original Wayward app, open Settings and use **Complete Backup**. Keep the exported backup somewhere safe.
2. Upload the **contents** of this folder to an HTTPS static host (GitHub Pages, Cloudflare Pages or Netlify). Keep `index.html`, `manifest.webmanifest`, `service-worker.js` and the `icons` directory together. For GitHub Pages, use a repository with these files at its root, enable Pages for the main branch root, and wait for its published HTTPS URL.
3. Open that HTTPS URL in **Safari on your iPhone**. Choose Share > Add to Home Screen (enable **Open as Web App** if shown) > Add.
4. Open **Wayward** from the Home Screen, allow location access when requested, and use Settings > Restore Complete Backup to import your existing progress if needed.
5. Once installed and opened online at least once, switch to Airplane Mode and confirm the app launches and previously saved quests/Chronicle work. Weather, tides and external Google Maps links still need internet.

## Testing checklist

- Open each tab, scroll quest lists, search and filter quests, tap the compass and map markers.
- Open and dismiss Settings, first-run welcome and quest detail overlays; verify scrolling and bottom navigation.
- Test GPS verification **outdoors at an appropriate quest location**, with Safari/location permissions enabled.
- Take or choose a Chronicle photo; close and relaunch the app and check it remains.
- Export a Complete Backup to Files; restore it only after you have safely saved a copy.
- Test offline launch in Airplane Mode after a successful online launch.
- Rotate screen, test keyboard/search, and check the safe areas near the notch and home indicator.

## Important limitations

- **Opening `index.html` directly from Files (`file://`) will not install this PWA or register the service worker.** Use HTTPS hosting for iPhone testing.
- The app is local-first: progress is in localStorage and photos are in IndexedDB, not in an online account. Removing the web app, clearing website data, or some iOS storage-management actions can delete it. **Keep Complete Backups.**
- Existing data from a `file://` copy, Safari browser and an installed Home Screen web app may live in different storage containers. Use Complete Backup / Restore for migration.
- External Google Fonts may fall back to system fonts while offline. Weather/tides and Google Maps require connectivity.
- Updating the hosted files requires a new `CACHE_NAME` in `service-worker.js` to replace previously cached assets; HTML navigations use network-first updates when online.
- This is prepared for device testing, **not yet validated on a physical iPhone**. Test iOS backup downloads and photo access before relying on them.


## iPhone audio fix
This version unlocks the Web Audio context on the first touch and retries when iOS suspends it. Upload **all files** to the same GitHub Pages repository and allow the deployment to complete. In the installed app, check Settings → Appearance & atmosphere → Sound and Menu sounds. If the app was already open, fully close it and reopen it to receive the service worker update. Test with the iPhone volume up; also try switching off Silent Mode if sound is still inaudible.


## Background music (new)
- Music: `wayward-background.mp3` (uploaded royalty-free track). Upload this alongside `index.html`.
- Open Settings > Appearance & atmosphere > Background music to enable it. It is OFF by default, loops quietly, and pauses when the app is backgrounded.
- iOS requires a user tap before playback. The setting is independent of sound effects.
- If music does not load, verify `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/wayward-background.mp3` opens.
- Verify the music licence allows redistribution via a public GitHub Pages site; royalty-free does not necessarily mean redistribution is unrestricted.
