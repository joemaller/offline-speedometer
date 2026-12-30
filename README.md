# Offline Speedometer

An offline-capable GPS speedometer progressive web app for the iPhone Home Screen. It shows smoothed speed readings and is a static site, with no tracking and no backend.

**[Open Offline Speedometer](https://joemaller.github.io/offline-speedometer/)**

## Install on iPhone

1. Open [Offline Speedometer](https://joemaller.github.io/offline-speedometer/) in Safari on your iPhone.
2. Tap **Start GPS** and allow location access.
3. Tap **Share**, then **Add to Home Screen**.
4. Launch the app from its Home Screen icon.

After the first load, the app works offline.

### Tips

- Location permission must be set to **While Using the App**. You can check this in **Settings → Privacy & Security → Location Services**.
- Keep the screen on while using the speedometer.
- GPS works best with a clear view of the sky.
- Speed readings are averaged over the past few seconds to reduce jitter.

## Updating

Push changes to `main`, and GitHub Pages will redeploy the site automatically. When you change cached files, bump the cache name in `sw.js` (for example, from `speedometer-v5` to `speedometer-v6`) so installed copies pick up the new version.

## Local development

Serve this folder over HTTPS or from localhost. Browsers only allow geolocation in a secure context.

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## How this came to be

I asked Muse, an AI assistant, to make me a speedometer web app. It worked, but I couldn't add the page hosted on muse.ai to my iPhone's Home Screen because muse.ai's own web app manifest took over the URL.

I moved it onto a small home server and served it over Tailscale, adding a proper icon, its own manifest, and offline caching. Offline support matters to me because I'm often somewhere without cell service.

After putting it in a GitHub repo, I listed a few improvements: move the GPS status out from under the iPhone status bar, tuck the Demo button out of the way, remove the big hub in the center, use a lighter font for the speed, and average the readings to fix jitter. It's now published on GitHub Pages, where it updates whenever code is pushed.

## Credits

Animated transitions for the main speed readout use [NumberFlow](https://github.com/barvian/number-flow), bundled locally so they also work offline. See its [MIT license](vendor/number-flow/LICENSE.md) and the [esm-env license](vendor/number-flow/esm-env/LICENSE).
