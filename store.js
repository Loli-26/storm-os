// Storm OS: Storm Store & Swipe-Up App Library
(function () {
  const shell = document.getElementById("stormShell");
  const home = document.getElementById("stormHome");
  const grid = document.getElementById("stormGrid");
  if (!shell || !home || !grid) return;

  const ns = "http://" + "www.w3.org" + "/2000/svg";
  const sIcon = (p) => `<svg xmlns="${ns}" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

  const storeApps = [
    { id: "fetch", name: "Paw Fetch", cat: "Storm Mini-Game • 24 MB", bg: "linear-gradient(135deg,#0284c7,#38bdf8)", svg: '<circle cx="12" cy="12" r="8"/><path d="M8.5 8.5c2 2 5 2 7 0"/>', installed: false },
    { id: "synth", name: "Storm Synth", cat: "Audio Studio • 38 MB", bg: "linear-gradient(135deg,#4f46e5,#06b6d4)", svg: '<rect x="3" y="4" width="18" height="16" rx="3"/><line x1="9" y1="4" x2="9" y2="20"/><line x1="15" y1="4" x2="15" y2="20"/>', installed: false },
    { id: "draw", name: "Storm Draw", cat: "Creative Canvas • 31 MB", bg: "linear-gradient(135deg,#0ea5e9,#6366f1)", svg: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>', installed: false },
    { id: "timer", name: "Stopwatch", cat: "Utility • 12 MB", bg: "linear-gradient(135deg,#0d9488,#0284c7)", svg: '<circle cx="12" cy="13" r="8"/><polyline points="12 9 12 13 15 15"/><line x1="10" y1="2" x2="14" y2="2"/>', installed: false }
  ];

  let fetchScore = 0, swVal = 0, swInt = null;

  window.launchStormStoreItem = function (id) {
    const win = document.getElementById("stormWin"), title = document.getElementById("winTitle"), body = document.getElementById("winBody");
    win.classList.add("open");

    if (id === "fetch") {
      title.textContent = "🐾 Paw Fetch";
      body.innerHTML = `<div class="scard" style="text-align:center;padding:24px 16px;"><span class="badge">THROWS: ${fetchScore}</span><div id="ballBtn" style="font-size:52px;margin:16px auto;cursor:pointer;transition:transform 0.15s;">🎾</div><p id="fetchMsg" style="color:#bae6fd;font-size:13px;">Tap the tennis ball to throw it for Storm!</p></div>`;
      body.querySelector("#ballBtn").onclick = (e) => {
        fetchScore++;
        e.target.style.transform = `translateY(-18px) rotate(${fetchScore * 60}deg)`;
        setTimeout(() => { e.target.style.transform = "translateY(0)"; }, 160);
        body.querySelector(".badge").textContent = `THROWS: ${fetchScore}`;
        body.querySelector("#fetchMsg").textContent = `🐾 Storm caught it! (${fetchScore} fetches)`;
      };
    } else if (id === "synth") {
      title.textContent = "🎹 Storm Synth";
      const notes = [["C4", 261.6], ["D4", 293.7], ["E4", 329.6], ["G4", 392.0], ["A4", 440.0], ["C5", 523.3]];
      body.innerHTML = `<div class="scard" style="text-align:center;"><span class="badge">WEB AUDIO SYNTHESIZER</span><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px;">${notes.map(n => `<button class="sbtn on sKey" data-f="${n[1]}" style="padding:18px 0;font-size:15px;">${n[0]}</button>`).join("")}</div></div>`;
      body.querySelectorAll(".sKey").forEach(k => (k.onclick = () => {
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = "triangle"; osc.frequency.value = Number(k.dataset.f);
          g.gain.setValueAtTime(0.2, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
          osc.connect(g); g.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.45);
        } catch (_) {}
      }));
    } else if (id === "draw") {
      title.textContent = "🎨 Storm Draw";
      body.innerHTML = `<div class="scard" style="text-align:center;"><canvas id="sCanv" width="280" height="210" style="background:#020612;border-radius:16px;border:1px solid rgba(56,189,248,0.35);touch-action:none;"></canvas><div style="margin-top:8px;"><button class="sbtn" id="clrCanv">Clear Canvas</button></div></div>`;
      const cv = body.querySelector("#sCanv"), cx = cv.getContext("2d");
      cx.strokeStyle = "#38bdf8"; cx.lineWidth = 3; cx.lineCap = "round";
      let drawing = false;
      const pos = (e) => { const r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return [(t.clientX - r.left) * (cv.width / r.width), (t.clientY - r.top) * (cv.height / r.height)]; };
      cv.onpointerdown = (e) => { drawing = true; cx.beginPath(); cx.moveTo(...pos(e)); };
      cv.onpointermove = (e) => { if (drawing) { cx.lineTo(...pos(e)); cx.stroke(); } };
      cv.onpointerup = () => { drawing = false; };
      body.querySelector("#clrCanv").onclick = () => cx.clearRect(0, 0, cv.width, cv.height);
    } else if (id === "timer") {
      title.textContent = "⏱️ Stopwatch";
      body.innerHTML = `<div class="scard" style="text-align:center;"><h2 id="swTxt" style="font-size:38px;margin:10px 0;">${swVal.toFixed(1)}s</h2><div style="display:flex;gap:8px;"><button class="sbtn on" id="swGo" style="flex:1;">Start / Stop</button><button class="sbtn" id="swRst" style="flex:1;">Reset</button></div></div>`;
      body.querySelector("#swGo").onclick = () => { if (swInt) { clearInterval(swInt); swInt = null; } else { swInt = setInterval(() => { swVal += 0.1; const el = document.getElementById("swTxt"); if (el) el.textContent = swVal.toFixed(1) + "s"; }, 100); } };
      body.querySelector("#swRst").onclick = () => { clearInterval(swInt); swInt = null; swVal = 0; window.launchStormStoreItem("timer"); };
    }
  };

  window.openStormStore = function () {
    const win = document.getElementById("stormWin"), title = document.getElementById("winTitle"), body = document.getElementById("winBody");
    win.classList.add("open");
    title.textContent = "🛍️ Storm Store";
    body.innerHTML = `
      <div class="scard" style="margin-bottom:10px;"><span class="badge">⚡ STORM STORE</span><p style="margin:6px 0 0;font-size:12px;color:#bae6fd;">Install apps &amp; games directly into your Swipe-Up App Library</p></div>
      ${storeApps.map(a => `
        <div class="row">
          <div style="display:flex;align-items:center;gap:10px;">
            <i class="tile" style="width:44px;height:44px;border-radius:14px;background:${a.bg};">${sIcon(a.svg)}</i>
            <div><strong style="display:block;font-size:13.5px;">${a.name}</strong><small style="color:#7dd3fc;font-size:11px;">${a.cat}</small></div>
          </div>
          <button class="sbtn ${a.installed ? "" : "on"} stGet" data-id="${a.id}">${a.installed ? "▶ Open" : "⬇️ Get"}</button>
        </div>`).join("")}`;
    body.querySelectorAll(".stGet").forEach(b => (b.onclick = () => {
      const item = storeApps.find(x => x.id === b.dataset.id);
      if (item.installed) { window.launchStormStoreItem(item.id); return; }
      b.textContent = "Installing..."; b.disabled = true;
      setTimeout(() => { item.installed = true; window.openStormStore(); }, 550);
    }));
  };

  // Add Storm Store Icon to Home Grid
  const stBtn = document.createElement("button");
  stBtn.className = "app-btn";
  stBtn.innerHTML = `<i class="tile" style="background:linear-gradient(135deg,#0284c7,#6366f1);">${sIcon('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>')}</i><span>Storm Store</span>`;
  stBtn.onclick = window.openStormStore;
  grid.appendChild(stBtn);

  // Swipe-Up Storm App Library
  const lib = document.createElement("section");
  lib.id = "stormAppLib";
  lib.className = "win";
  lib.style.zIndex = "66";
  lib.innerHTML = `
    <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <span class="badge">⋮⋮ STORM APP LIBRARY</span>
      <button class="sbtn" id="closeLibBtn">✕</button>
    </header>
    <input id="libSearch" placeholder="🔍 Search apps & installed games..." style="width:100%;padding:10px 12px;border-radius:14px;border:1px solid rgba(56,189,248,0.35);background:rgba(255,255,255,0.08);color:#fff;margin-bottom:12px;" />
    <div id="libGrid" class="grid" style="overflow-y:auto;margin:0;align-content:start;"></div>`;
  shell.appendChild(lib);

  function renderLib(q = "") {
    const lg = lib.querySelector("#libGrid");
    lg.innerHTML = "";
    const all = [];
    const dockLabels = ["Storm Shell", "Paw Notes", "Thunder Web", "System"];
    document.querySelectorAll("#stormDock .app-btn").forEach((b, i) => all.push({ name: dockLabels[i], bg: b.querySelector(".tile").style.background, html: b.querySelector(".tile").innerHTML, fn: () => b.click() }));
    document.querySelectorAll("#stormGrid .app-btn").forEach(b => all.push({ name: b.querySelector("span").textContent, bg: b.querySelector(".tile").style.background, html: b.querySelector(".tile").innerHTML, fn: () => b.click() }));
    storeApps.filter(a => a.installed).forEach(a => all.push({ name: a.name, bg: a.bg, html: sIcon(a.svg), fn: () => window.launchStormStoreItem(a.id) }));

    all.filter(x => x.name.toLowerCase().includes(q.toLowerCase())).forEach(item => {
      const btn = document.createElement("button");
      btn.className = "app-btn";
      btn.innerHTML = `<i class="tile" style="background:${item.bg};">${item.html}</i><span>${item.name}</span>`;
      btn.onclick = () => { lib.classList.remove("open"); item.fn(); };
      lg.appendChild(btn);
    });
  }

  lib.querySelector("#closeLibBtn").onclick = () => lib.classList.remove("open");
  lib.querySelector("#libSearch").oninput = (e) => renderLib(e.target.value);

  let sy = 0;
  home.addEventListener("touchstart", (e) => { if (e.touches[0]) sy = e.touches[0].clientY; }, { passive: true });
  home.addEventListener("touchend", (e) => {
    if (e.changedTouches[0] && e.changedTouches[0].clientY - sy < -48) { renderLib(""); lib.classList.add("open"); }
  }, { passive: true });
})();
