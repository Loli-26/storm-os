cd ~/storm-os

cat << 'EOF' > README.md
# ⚡ Storm OS — Custom Web OS

An interactive, offline-capable Web OS named after **Storm 🐾**, built with a midnight-lightning glass aesthetic for iPhone, iPad, and desktop browsers.

## ✨ Highlights
- **⚡ Boot & Lock Screen:** Animated Storm Kernel startup sequence with quick-skip and lock screen controls.
- **🪟 Multi-Window Split Mode:** Side-by-side workspace running **Storm Shell** alongside **Quick Paw Notes** on tablet and desktop screens.
- **🛍️ Storm Store & Swipe-Up App Library:** Installable mini-apps (**Paw Fetch**, **Storm Synth**, **Storm Draw**, and **Stopwatch**) that automatically appear in the searchable App Library.
- **⛈️ Live Weather & System Suite:** Real-time Sterling Heights, MI weather via Open-Meteo with offline fallback, **Thunder Web**, **Storm Files**, **Calculator**, **Activity Monitor**, **Swipe-Down Control Center**, and **Software Update Center**.
- **📡 Offline PWA Ready:** Network-first Service Worker (`sw.js`) and custom `180×180` lightning Home Screen icon (`icon.png`).

## 🚀 Setup
Open your repository's **GitHub Pages** URL in Safari on iPhone or iPad and choose **Share → Add to Home Screen**.
EOF

git add README.md && git commit -m "Add README.md documenting Storm OS features" && git push
