CoachBox — Soccer Drills (PWA)
--------------------------------
Files included:
- index.html
- styles.css
- app.js
- manifest.json
- service-worker.js
- icons/icon-192.png
- icons/icon-512.png

How to use locally:
1) Serve the folder over HTTP (service workers require https or localhost). For example:
   python3 -m http.server 8000
   then open http://localhost:8000 in your browser.
2) On load, the service worker will cache assets and the site can be installed as a PWA.
3) Edit app.js to add/replace drills, update YouTube links, or improve diagrams.

Notes:
- This is a starter PWA. If you want a production-ready app (store packages, user accounts,
  video embedding, advanced diagrams, or coach sharing), I can extend it further.
