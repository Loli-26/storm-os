// Storm OS v1.4: Floating Multi-Window Split Mode & Dock App Library Button
(function () {
  const shell = document.getElementById("stormShell");
  const dock = document.getElementById("stormDock");
  if (!shell || !dock) return;

  const ns = "http://" + "www.w3.org" + "/2000/svg";
  const gridSvg = `<svg xmlns="${ns}" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`;

  // 1. Add One-Tap App Library Icon to Dock
  if (!document.getElementById("dockLibBtn")) {
    const libBtn = document.createElement("button");
    libBtn.id = "dockLibBtn";
    libBtn.className = "app-btn";
    libBtn.title = "Open Storm App Library";
    libBtn.innerHTML = `<i class="tile" style="background:linear-gradient(135deg,#0284c7,#38bdf8);">${gridSvg}</i>`;
    libBtn.onclick = () => {
      const lib = document.getElementById("stormAppLib");
      if (lib) {
        const inp = lib.querySelector("#libSearch");
        if (inp) { inp.value = ""; inp.dispatchEvent(new Event("input")); }
        lib.classList.add("open");
      }
    };
    dock.appendChild(libBtn);
  }

  // 2. Floating Multi-Window Split Workspace (Side-by-Side Windows for iPad mini 4 & Desktop)
  const splitOverlay = document.createElement("section");
  splitOverlay.id = "stormSplitWorkspace";
  splitOverlay.className = "win";
  splitOverlay.style.cssText = "z-index:64;background:rgba(3,8,18,0.86);backdrop-filter:blur(32px);-webkit-backdrop-filter:blur(32px);";
  splitOverlay.innerHTML = `
    <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="badge">🪟 STORM MULTI-WINDOW WORKSPACE</span>
      <button class="sbtn on" id="closeSplitWs">✕ Exit Split</button>
    </header>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px;flex:1;overflow-y:auto;align-content:start;">
      <div class="scard" style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(125,211,252,0.2);padding-bottom:6px;">
          <strong style="font-size:13px;">💻 Storm Shell (Pane 1)</strong>
          <span class="badge">ACTIVE</span>
        </div>
        <pre id="spTermOut" style="margin:0;background:#020612;padding:10px;border-radius:12px;font-family:ui-monospace,Menlo,monospace;font-size:11.5px;color:#7dd3fc;min-height:110px;white-space:pre-wrap;">storm@webos:~$ Multi-window session ready.\nType 'storm' or 'weather' below:</pre>
        <div style="display:flex;gap:6px;">
          <input id="spTermIn" placeholder="storm@webos:~$ storm" style="flex:1;padding:8px 10px;border-radius:12px;border:1px solid rgba(56,189,248,0.35);background:rgba(255,255,255,0.07);color:#fff;font-family:ui-monospace,Menlo,monospace;font-size:12px;" />
          <button class="sbtn on" id="spTermRun">Run</button>
        </div>
      </div>

      <div class="scard" style="display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(125,211,252,0.2);padding-bottom:6px;">
          <strong style="font-size:13px;">🐾 Quick Paw Notes (Pane 2)</strong>
          <span class="badge">SYNCED</span>
        </div>
        <textarea id="spNotePad" rows="5" style="width:100%;padding:10px;border-radius:12px;border:1px solid rgba(56,189,248,0.3);background:rgba(2,6,18,0.75);color:#e0f2fe;font-family:inherit;font-size:12.5px;resize:none;">• Thursday, Dec 24 — Christmas Eve in Sterling Heights, MI 🎄\n• Testing Storm OS Multi-Window Split Mode on iPad mini 4!</textarea>
        <button class="sbtn" id="spSaveNote">💾 Save Note Snapshot</button>
      </div>
    </div>
  `;
  shell.appendChild(splitOverlay);

  splitOverlay.querySelector("#closeSplitWs").onclick = () => splitOverlay.classList.remove("open");
  splitOverlay.querySelector("#spTermRun").onclick = () => {
    const inp = splitOverlay.querySelector("#spTermIn");
    const out = splitOverlay.querySelector("#spTermOut");
    const cmd = inp.value.trim().toLowerCase();
    if (!cmd) return;
    inp.value = "";
    if (cmd === "clear") out.textContent = "";
    else if (cmd === "storm") out.textContent += "\n$ storm\n🐾 Woof! Storm OS v1.4 Multi-Window active!";
    else if (cmd === "weather") out.textContent += "\n$ weather\nSterling Heights, MI • 34°F Partly Cloudy";
    else out.textContent += `\n$ ${cmd}\nstorm-sh: ok (${cmd})`;
  };
  splitOverlay.querySelector("#spSaveNote").onclick = (e) => {
    e.target.textContent = "✓ Saved!";
    setTimeout(() => { e.target.textContent = "💾 Save Note Snapshot"; }, 1200);
  };

  // Add "🪟 Multi-Window Split" Button to Home Card
  const homeCard = document.querySelector("#stormHome .scard");
  if (homeCard && !document.getElementById("openStormSplitBtn")) {
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;margin-top:10px;";
    row.innerHTML = `<button class="sbtn on" id="openStormSplitBtn" style="flex:1;padding:6px 12px;font-size:11.5px;">🪟 Multi-Window Split Mode</button>`;
    homeCard.appendChild(row);
    row.querySelector("#openStormSplitBtn").onclick = () => splitOverlay.classList.add("open");
  }
})();
