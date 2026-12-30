# Offline Speedometer

A single-page GPS speedometer web app made to be added to the iOS Home Screen.

## Hosting

Served over HTTPS on the Tailscale network only, from `webcam-reflector`:

- URL: https://webcam-reflector.tail9111e2.ts.net/speedometer/
- Files on the host: `/srv/speedometer`
- Serve config: `sudo tailscale serve --bg --set-path /speedometer /srv/speedometer`

Location access needs HTTPS. `sw.js` caches the files so the app opens offline after the first load.

## Deploy

Copy the files to `/srv/speedometer` on webcam-reflector. When you change cached files, bump the cache name in `sw.js` so phones get the new version.
