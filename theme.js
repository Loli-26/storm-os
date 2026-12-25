// Storm OS v1.5: Custom Storm OS Wallpaper & Accent Color Studio
(function () {
  const shell = document.getElementById("stormShell");
  const lock = document.getElementById("stormLock");
  if (!shell || !lock) return;

  const themes = [
    { id: "cyan", name: "⚡ Lightning Cyan (Default)", accent: "#38bdf8", badgeBg: "linear-gradient(90deg, #0284c7, #38bdf8)", homeBg: "", lockBg: "" },
    { id: "gold", name: "🐾 Storm Golden Retriever", accent: "#fbbf24", badgeBg: "linear-gradient(90deg, #d97706, #fbbf24)", homeBg: "radial-gradient(ellipse at 20% 15%, rgba(245,158,11,0.38) 0%, transparent 50%), linear-gradient(165deg, #0c0802 0%, #1c1305 55%, #070401 100%)", lockBg: "radial-gradient(circle at 50% 22%, #b45309 0%, #070401 76%)" },
    { id: "crimson", name: "🌋 Crimson Thunder", accent: "#fb7185", badgeBg: "linear-gradient(90deg, #e11d48, #fb7185)", homeBg: "radial-gradient(ellipse at 22% 16%, rgba(225,29,72,0.38) 0%, transparent 50%), linear-gradient(165deg, #0d0206 0%, #1f0610 55%, #060103 100%)", lockBg: "radial-gradient(circle at 50% 22%, #be123c 0%, #060103 76%)" },
    { id: "violet", name: "🌌 Cosmic Nebula Violet", accent: "#c084fc", badgeBg: "linear-gradient(90deg, #7e22ce, #c084fc)", homeBg: "radial-gradient(ellipse at 22% 16%, rgba(147,51,234,0.38) 0%, transparent 50%), linear-gradient(165deg, #060312 0%, #140a2e 55%, #03010a 100%)", lockBg: "radial-gradient(circle at 50% 22%, #6b21a8 0%, #03010a 76%)" },
    { id: "oled", name: "🌑 Pure Midnight OLED", accent: "#38bdf8", badgeBg: "linear-gradient(90deg, #0284c7, #38bdf8)", homeBg: "#000000", lockBg: "#000000" }
  ];

  let activeIdx = 0;

  function applyStormTheme(idx) {
    activeIdx = idx;
    const t = themes[idx];
    shell.style.setProperty("background", t.homeBg || "", t.homeBg ? "important" : "");
    lock.style.setProperty("background", t.lockBg || "", t.lockBg ? "important" : "");

    let styleTag = document.getElementById("stormDynamicAccent");
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "stormDynamicAccent";
      document.head.appendChild(styleTag);
    }
    styleTag.textContent = `.badge { background: ${t.badgeBg} !important; } .sbtn.on { background: ${t.accent} !important; color: #04131e !important; } .scard, .dock { border-color: ${t.accent}55 !important; }`;
  }

  window.openStormStudio = function () {
    const win = document.getElementById("stormWin"), title = document.getElementById("winTitle"), body = document.getElementById("winBody");
    win.classList.add("open");
    title.textContent = "🎨 Wallpaper & Accent Studio";
    body.innerHTML = `
      <div class="scard" style="margin-bottom:10px;"><span class="badge">STORM STUDIO • LIVE THEME ENGINE</span><p style="margin:6px 0 0;font-size:12px;color:#e0f2fe;">Tap any preset below to transform Storm OS instantly:</p></div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${themes.map((t, i) => `<button class="sbtn ${i === activeIdx ? "on" : ""} stThemePick" data-i="${i}" style="text-align:left;padding:12px 16px;font-size:13px;">${i === activeIdx ? "✓ " : ""}${t.name}</button>`).join("")}
      </div>`;
    body.querySelectorAll(".stThemePick").forEach((btn) => {
      btn.onclick = () => { applyStormTheme(Number(btn.dataset.i)); window.openStormStudio(); };
    });
  };

  const splitBtn = document.getElementById("openStormSplitBtn");
  if (splitBtn && splitBtn.parentElement && !document.getElementById("openStudioHomeBtn")) {
    const stBtn = document.createElement("button");
    stBtn.id = "openStudioHomeBtn"; stBtn.className = "sbtn"; stBtn.style.cssText = "padding:6px 12px;font-size:11.5px;"; stBtn.textContent = "🎨 Studio";
    stBtn.onclick = window.openStormStudio;
    splitBtn.parentElement.appendChild(stBtn);
  }

  setInterval(() => {
    const title = document.getElementById("winTitle"), body = document.getElementById("winBody");
    if (!title || !body || !title.textContent.includes("System")) return;
    if (!body.querySelector("#stormStudioRow")) {
      const row = document.createElement("div");
      row.id = "stormStudioRow"; row.className = "row";
      row.innerHTML = `<span>🎨 Wallpaper &amp; Accent Studio<br><small style="color:#7dd3fc;">${themes[activeIdx].name}</small></span><button class="sbtn on" id="openStudioSetBtn">Customize</button>`;
      body.insertBefore(row, body.querySelector("#stormUpdRow") || body.firstChild);
      row.querySelector("#openStudioSetBtn").onclick = window.openStormStudio;
    }
  }, 200);
})();
