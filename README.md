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


### Quieter background music update
Music volume reduced from 7.5% to 2.25% (30% of previous level). Upload the updated `index.html` and `service-worker.js` to your GitHub Pages repository and commit. Existing music and icon files do not need replacing.

## Music volume slider update
In Settings > Appearance & atmosphere, adjust Music volume (0–100%). This controls background music independently of sound effects, and saves the setting locally. The initial slider setting is 30%, matching the previous quieter volume. The slider uses Web Audio gain on supported devices for more consistent iPhone control. Upload the updated index.html and service-worker.js to GitHub Pages, then reload the app.

## Music level and relaunch fix
The slider is now twice as strong: 50% matches the prior 100%. Music that was enabled remains enabled across relaunches and starts on the first tap (required by iOS autoplay restrictions). Upload updated `index.html` and `service-worker.js`, wait for Pages deployment, then fully reopen the app.

## Music update (v9)
- Music gain is now 3× the previous slider levels.
- If enabled, music attempts playback at launch; iOS requires a user gesture, so
  the first tap anywhere in Wayward starts playback (not just opening Settings).
- Existing settings, saves and Chronicle data remain unchanged.
- Upload `index.html` and `service-worker.js` and allow Pages to redeploy.
- Test at https://tsukizzz.github.io/wayywaard-app-v1/

## Map quality-of-life update
Opening the Map tab now scrolls horizontally to centre the Home marker on narrow screens. Manual scrolling and selecting quest locations still work. Upload updated `index.html` and `service-worker.js`.

Live test: https://tsukizzz.github.io/wayywaard-app-v1/

## Custom Home (postcode)
- First-time welcome screen offers optional UK postcode lookup, with default fallback.
- Settings → Home location allows changing Home later.
- Only postcodes within the existing Swansea Bay map bounds are accepted.
- Postcode lookup uses https://postcodes.io (online required; postcode shared with that service).
- Home marker, quest distances, exploration range and approximate journey times use selected Home.
- Neighbourhood quests no longer mention Harvey Crescent.
- Complete backups and legacy save codes now preserve Home.
- Journey times are rough straight-line-derived estimates, not live routing.
- Upload index.html and service-worker.js, then test https://tsukizzz.github.io/wayywaard-app-v1/

## Postcode lookup fix
- Recognises retired UK postcodes when postcodes.io supplies historical coordinates in the 404 response.
- Explains historical coordinates to the user; map-area restrictions still apply.
- Distinguishes unknown postcodes, service errors and connection failures.
- Upload updated index.html and service-worker.js.
- Live test: https://tsukizzz.github.io/wayywaard-app-v1/


## Map labels and postcode styling (v13)
- Selected route travel-time badge is positioned to avoid known town labels, Home and visible quest pins, and drawn above map markers for legibility.
- Welcome and Settings postcode inputs use the existing app theme instead of iOS white defaults.
- No changes to save data, GPS, quests or audio.
- Upload index.html and service-worker.js. Test: https://tsukizzz.github.io/wayywaard-app-v1/

## Postcode error copy update
Invalid or unsuccessful postcode lookups now show: “Postcode error — please try again.” Out-of-map postcodes retain the more helpful map-area warning.

## Postcode input styling fix
The welcome and Settings postcode inputs now have explicit, iOS-compatible background/text styling, including autofill overrides. Cache version bumped to v15. Upload index.html and service-worker.js.


## Map pin centring fix
Selecting a quest pin (or changing map appearance) now recentres the map on the saved Home location after the map redraws, rather than jumping to the far-left edge. Quest details and the selected route remain visible in the map interface. Upload index.html and service-worker.js. Test: https://tsukizzz.github.io/wayywaard-app-v1/

## Map scroll persistence fix
The Map tab now preserves its existing horizontal scroll offset when selecting
quest pins or changing map themes, rather than recreating the SVG and resetting
to the left. Initial entry to the Map tab still centres on the user's Home.
Upload index.html and service-worker.js to GitHub Pages.

## iPhone map pin jump fix v17
Selecting a quest pin now retains the actual scrollable map DOM element while
updating its SVG and quest information, preventing iOS Safari from resetting
the scroll position when the map is redrawn. The previous scroll position is
also restored after layout. Opening Map from another tab still centres on Home.
Upload index.html and service-worker.js to GitHub Pages.
