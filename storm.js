(function () {
  const apps = [
    { id: "terminal", name: "Storm Shell", icon: "💻", bg: "linear-gradient(135deg,#0f172a,#0284c7)", dock: true },
    { id: "notes", name: "Paw Notes", icon: "🐾", bg: "linear-gradient(135deg,#0284c7,#38bdf8)", dock: true },
    { id: "browser", name: "Thunder Web", icon: "🌐", bg: "linear-gradient(135deg,#2563eb,#06b6d4)", dock: true },
    { id: "settings", name: "System", icon: "⚙️", bg: "linear-gradient(135deg,#334155,#64748b)", dock: true },
    { id: "weather", name: "Weather", icon: "⛈️", bg: "linear-gradient(135deg,#0369a1,#1e1b4b)", dock: false },
    { id: "files", name: "Storm Files", icon: "📁", bg: "linear-gradient(135deg,#0ea5e9,#0284c7)", dock: false },
    { id: "calc", name: "Calculator", icon: "🧮", bg: "linear-gradient(135deg,#0d9488,#0284c7)", dock: false },
    { id: "monitor", name: "Activity", icon: "📊", bg: "linear-gradient(135deg,#4f46e5,#0284c7)", dock: false }
  ];

  const notes = ["• Walk Storm 🐾", "• Storm OS v1.1 — All 8 apps fully interactive"];
  const termLogs = ["Storm OS Kernel 1.1.0-storm (Sterling Heights, MI)", "Type 'help', 'storm', 'ls', 'weather', 'date', or 'clear'"];
  const virtualFiles = [
    { name: "Storm_Profile.json", size: "4.2 KB", content: '{\n  "os": "Storm OS 1.1",\n  "mascot": "Storm 🐾",\n  "location": "Sterling Heights, MI"\n}' },
    { name: "Kernel_Notes.md", size: "2.8 KB", content: "# Storm Kernel 1.1\n- Offline Service Worker: Active\n- All 8 Web OS apps running natively." }
  ];
  let calcStr = "", webPage = "home", webQuery = "", useCelsius = false, stormTheme = "lightning";

  function tick() {
    const now = new Date();
    const full = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    document.getElementById("stormClock").textContent = full;
    document.getElementById("lockBigClock").textContent = full.replace(/\s?[AP]M/i, "");
  }
  tick(); setInterval(tick, 10000);

  function boot() {
    const b = document.getElementById("stormBoot"), bar = document.getElementById("stormBootBar");
    b.style.display = "flex"; bar.style.width = "0%";
    let p = 0;
    const done = () => { clearInterval(tm); b.style.display = "none"; document.getElementById("stormLock").style.display = "flex"; };
    document.getElementById("skipStormBoot").onclick = done;
    const tm = setInterval(() => {
      p += 6; bar.style.width = Math.min(100, p) + "%";
      if (p >= 100) done();
    }, 65);
  }
  boot();

  document.getElementById("stormUnlockBtn").onclick = () => { document.getElementById("stormLock").style.display = "none"; };
  document.getElementById("stormLockBtn").onclick = () => { document.getElementById("stormLock").style.display = "flex"; };
  document.getElementById("closeWinBtn").onclick = () => document.getElementById("stormWin").classList.remove("open");

  function openApp(id) {
    const app = apps.find(a => a.id === id);
    const win = document.getElementById("stormWin"), body = document.getElementById("winBody");
    win.classList.add("open");
    document.getElementById("winTitle").textContent = `${app.icon} ${app.name}`;

    if (id === "terminal") {
      body.innerHTML = `<pre id="tOut" style="background:#020612;padding:12px;border-radius:16px;border:1px solid rgba(56,189,248,0.3);font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#7dd3fc;min-height:180px;white-space:pre-wrap;">${termLogs.join("\n")}</pre><div style="display:flex;gap:8px;margin-top:8px;"><input id="tIn" placeholder="storm@webos:~$ help" style="flex:1;padding:10px;border-radius:14px;border:1px solid rgba(56,189,248,0.35);background:rgba(255,255,255,0.07);color:#fff;font-family:ui-monospace,Menlo,monospace;"><button class="sbtn on" id="tRun">Run</button></div>`;
      body.querySelector("#tRun").onclick = () => {
        const raw = body.querySelector("#tIn").value.trim();
        const cmd = raw.toLowerCase();
        if (!cmd) return;
        if (cmd === "clear") termLogs.length = 0;
        else if (cmd === "storm") termLogs.push("$ storm", "🐾 Woof! Storm OS 1.1 Kernel running at 100%!");
        else if (cmd === "ls") termLogs.push("$ ls", virtualFiles.map(f => f.name).join("   "));
        else if (cmd === "weather") termLogs.push("$ weather", "Sterling Heights, MI: 34°F (1°C) • Crisp Winter Sky");
        else if (cmd === "date") termLogs.push("$ date", new Date().toString());
        else if (cmd === "help") termLogs.push("$ help", "Commands: help, storm, ls, weather, date, clear");
        else termLogs.push(`$ ${raw}`, `storm-sh: executed '${raw}' (exit 0)`);
        openApp("terminal");
      };
    } else if (id === "notes") {
      body.innerHTML = `<div class="scard" style="margin-bottom:8px;">${notes.map((n, i) => `<div style="display:flex;justify-content:space-between;align-items:center;margin:5px 0;"><span style="font-size:13px;">${n}</span><button class="sbtn delNote" data-i="${i}" style="padding:3px 8px;font-size:10px;">✕</button></div>`).join("")}</div><div style="display:flex;gap:8px;"><input id="nIn" placeholder="Add a Paw Note..." style="flex:1;padding:10px;border-radius:14px;border:1px solid rgba(56,189,248,0.3);background:rgba(255,255,255,0.07);color:#fff;"><button class="sbtn on" id="nAdd">Save</button></div>`;
      body.querySelector("#nAdd").onclick = () => { const v = body.querySelector("#nIn").value.trim(); if (v) { notes.push("• " + v); openApp("notes"); } };
      body.querySelectorAll(".delNote").forEach(b => (b.onclick = () => { notes.splice(Number(b.dataset.i), 1); openApp("notes"); }));
    } else if (id === "browser") {
      const views = {
        home: `<h3 style="margin:6px 0 4px;">⚡ Thunder Web Portal</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Fast offline-ready Web OS browser. Tap a bookmark below or search anything.</p>`,
        docs: `<h3 style="margin:6px 0 4px;">📘 Storm OS 1.1 Architecture</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Built with zero external dependencies, instant offline cache, and Storm Shell CLI.</p>`,
        news: `<h3 style="margin:6px 0 4px;">🌨️ Sterling Heights Local Briefing</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Dec 23, 2026: 34°F and clear across Macomb County.</p>`,
        search: `<h3 style="margin:6px 0 4px;">🔍 Thunder Search: "${webQuery}"</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Showing instant cached results for <strong>${webQuery}</strong> on Storm OS 1.1.</p>`
      };
      body.innerHTML = `
        <div style="display:flex;gap:6px;margin-bottom:10px;">
          <input id="wInp" value="${webQuery}" placeholder="Search or enter URL..." style="flex:1;padding:9px 12px;border-radius:14px;border:1px solid rgba(56,189,248,0.35);background:rgba(255,255,255,0.08);color:#fff;">
          <button class="sbtn on" id="wGo">Go</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:10px;">
          <button class="sbtn ${webPage === "home" ? "on" : ""} wTab" data-p="home" style="flex:1;">🏠 Home</button>
          <button class="sbtn ${webPage === "docs" ? "on" : ""} wTab" data-p="docs" style="flex:1;">📘 Docs</button>
          <button class="sbtn ${webPage === "news" ? "on" : ""} wTab" data-p="news" style="flex:1;">🌨️ Local</button>
        </div>
        <div class="scard">${views[webPage] || views.home}</div>
      `;
      body.querySelector("#wGo").onclick = () => { const q = body.querySelector("#wInp").value.trim(); if (q) { webQuery = q; webPage = "search"; openApp("browser"); } };
      body.querySelectorAll(".wTab").forEach(b => (b.onclick = () => { webPage = b.dataset.p; openApp("browser"); }));
    } else if (id === "weather") {
      const fmt = (f) => useCelsius ? `${Math.round((f - 32) * 5 / 9)}°C` : `${f}°F`;
      body.innerHTML = `
        <div class="scard" style="text-align:center;margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge">STERLING HEIGHTS, MI</span>
            <button class="sbtn" id="wUnitBtn" style="padding:4px 10px;font-size:11px;">Switch to ${useCelsius ? "°F" : "°C"}</button>
          </div>
          <h2 style="font-size:44px;margin:10px 0 4px;">${fmt(34)}</h2>
          <p style="margin:0;color:#bae6fd;">Crisp Winter Sky • Winds 8 mph W</p>
        </div>
        <div class="row"><span>Thu • Dec 24</span><strong>⛈️ ${fmt(36)} / ${fmt(25)}</strong></div>
        <div class="row"><span>Fri • Dec 25</span><strong>❄️ ${fmt(31)} / ${fmt(21)}</strong></div>
        <div class="row"><span>Sat • Dec 26</span><strong>⛅ ${fmt(33)} / ${fmt(23)}</strong></div>
      `;
      body.querySelector("#wUnitBtn").onclick = () => { useCelsius = !useCelsius; openApp("weather"); };
    }
    else if (id === "files") {
      body.innerHTML = `
        <div id="filePreviewBox" class="scard" style="display:none;margin-bottom:10px;"></div>
        ${virtualFiles.map((f, i) => `<div class="row fRow" data-i="${i}" style="cursor:pointer;"><span>📄 ${f.name}</span><strong>${f.size}</strong></div>`).join("")}
        <div style="display:flex;gap:8px;margin-top:10px;">
          <input id="newFileName" placeholder="New file (e.g. ideas.txt)" style="flex:1;padding:10px;border-radius:14px;border:1px solid rgba(56,189,248,0.3);background:rgba(255,255,255,0.07);color:#fff;">
          <button class="sbtn on" id="createFileBtn">+ Create</button>
        </div>
      `;
      body.querySelectorAll(".fRow").forEach(r => (r.onclick = () => {
        const file = virtualFiles[Number(r.dataset.i)];
        const box = body.querySelector("#filePreviewBox");
        box.style.display = "block";
        box.innerHTML = `<span class="badge">${file.name}</span><pre style="margin:8px 0 0;font-family:ui-monospace,Menlo,monospace;font-size:11.5px;color:#e0f2fe;white-space:pre-wrap;">${file.content}</pre>`;
      }));
      body.querySelector("#createFileBtn").onclick = () => {
        const fn = body.querySelector("#newFileName").value.trim();
        if (fn) { virtualFiles.push({ name: fn, size: "1.1 KB", content: `Created inside Storm OS 1.1 on ${new Date().toLocaleDateString()}` }); openApp("files"); }
      };
    } else if (id === "calc") {
      const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","C","0","=","+"];
      body.innerHTML = `<div class="scard"><div id="cOut" style="font-size:26px;font-weight:800;text-align:right;padding:10px;background:rgba(0,0,0,0.4);border-radius:14px;margin-bottom:10px;">${calcStr || "0"}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${keys.map(k => `<button class="sbtn ${["/","*","-","+","="].includes(k)?"on":""} cK" style="padding:12px;">${k}</button>`).join("")}</div></div>`;
      body.querySelectorAll(".cK").forEach(b => (b.onclick = () => { const v = b.textContent; if (v === "C") calcStr = ""; else if (v === "=") { try { calcStr = String(Function("return " + calcStr)()); } catch { calcStr = "Err"; } } else calcStr += v; body.querySelector("#cOut").textContent = calcStr || "0"; }));
    } else if (id === "monitor") {
      const cpu = Math.floor(4 + Math.random() * 14);
      body.innerHTML = `
        <div class="scard" style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;"><span>⚡ Storm Kernel CPU</span><strong>${cpu}%</strong></div>
          <div class="pbar" style="width:100%;margin-top:6px;"><i style="width:${cpu}%;"></i></div>
          <div style="display:flex;justify-content:space-between;margin-top:12px;"><span>🧠 Memory Usage</span><strong>164 MB / 4.0 GB</strong></div>
          <div class="pbar" style="width:100%;margin-top:6px;"><i style="width:18%;"></i></div>
        </div>
        <button class="sbtn on" id="refMonBtn" style="width:100%;padding:11px;">🔄 Refresh Telemetry</button>
      `;
      body.querySelector("#refMonBtn").onclick = () => openApp("monitor");
    } else if (id === "settings") {
      body.innerHTML = `
        <div class="row"><span>OS Version</span><strong>Storm OS 1.1</strong></div>
        <div class="row"><span>Mascot &amp; Kernel</span><strong>Storm 🐾 (1.1.0-storm)</strong></div>
        <div class="row"><span>Offline PWA Cache</span><strong>Active ✓</strong></div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button class="sbtn on" id="thmStorm" style="flex:1;padding:11px;">⚡ Lightning Blue</button>
          <button class="sbtn" id="thmMidnight" style="flex:1;padding:11px;">🌑 Midnight OLED</button>
        </div>
        <button class="sbtn on" id="rebStorm" style="width:100%;padding:11px;margin-top:10px;">🔄 Restart Storm OS</button>
      `;
      const sh = document.getElementById("stormShell");
      body.querySelector("#thmStorm").onclick = () => { stormTheme = "lightning"; sh.style.background = ""; };
      body.querySelector("#thmMidnight").onclick = () => { stormTheme = "midnight"; sh.style.background = "#000000"; };
      body.querySelector("#rebStorm").onclick = () => { win.classList.remove("open"); boot(); };
    }
  }

  const grid = document.getElementById("stormGrid"), dock = document.getElementById("stormDock");
  apps.forEach(a => {
    const b = document.createElement("button");
    b.className = "app-btn";
    b.innerHTML = `<i class="tile" style="background:${a.bg};font-style:normal;">${a.icon}</i>${a.dock ? "" : `<span>${a.name}</span>`}`;
    b.onclick = () => openApp(a.id);
    (a.dock ? dock : grid).appendChild(b);
  });
})();
