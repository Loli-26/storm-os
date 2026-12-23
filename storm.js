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

  const notes = ["• Walk Storm 🐾", "• Build Storm OS v1.1 windowing & apps"];
  const termLogs = ["Storm OS Kernel 1.0.0-storm (Sterling Heights, MI)", "Type 'help', 'storm', 'date', or 'clear'"];
  let calcStr = "";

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
      body.innerHTML = `<pre id="tOut" style="background:#020612;padding:12px;border-radius:16px;border:1px solid rgba(56,189,248,0.3);font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#7dd3fc;min-height:170px;white-space:pre-wrap;">${termLogs.join("\n")}</pre><div style="display:flex;gap:8px;margin-top:8px;"><input id="tIn" placeholder="storm@webos:~$ help" style="flex:1;padding:10px;border-radius:14px;border:1px solid rgba(56,189,248,0.35);background:rgba(255,255,255,0.07);color:#fff;font-family:ui-monospace,Menlo,monospace;"><button class="sbtn on" id="tRun">Run</button></div>`;
      body.querySelector("#tRun").onclick = () => {
        const cmd = body.querySelector("#tIn").value.trim().toLowerCase();
        if (!cmd) return;
        if (cmd === "clear") { termLogs.length = 0; }
        else if (cmd === "storm") { termLogs.push("$ storm", "🐾 Woof! Storm OS 1.0 running at peak speed!"); }
        else if (cmd === "date") { termLogs.push("$ date", new Date().toString()); }
        else if (cmd === "help") { termLogs.push("$ help", "Commands: help, storm, date, clear"); }
        else { termLogs.push(`$ ${cmd}`, `storm-sh: command executed (${cmd})`); }
        openApp("terminal");
      };
    } else if (id === "notes") {
      body.innerHTML = `<div class="scard" style="margin-bottom:8px;">${notes.map(n => `<p style="margin:5px 0;font-size:13px;">${n}</p>`).join("")}</div><div style="display:flex;gap:8px;"><input id="nIn" placeholder="Add a Paw Note..." style="flex:1;padding:10px;border-radius:14px;border:1px solid rgba(56,189,248,0.3);background:rgba(255,255,255,0.07);color:#fff;"><button class="sbtn on" id="nAdd">Save</button></div>`;
      body.querySelector("#nAdd").onclick = () => { const v = body.querySelector("#nIn").value.trim(); if (v) { notes.push("• " + v); openApp("notes"); } };
    } else if (id === "browser") {
      body.innerHTML = `<div class="scard"><span class="badge">THUNDER WEB BROWSER</span><h3 style="margin:8px 0 4px;">Welcome to Storm OS 1.0</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Fast, offline-capable Web OS built by Loli-26.</p></div>`;
    } else if (id === "weather") {
      body.innerHTML = `<div class="scard" style="text-align:center;"><span class="badge">STERLING HEIGHTS, MI</span><h2 style="font-size:42px;margin:8px 0;">34°F</h2><p style="margin:0;color:#bae6fd;">Crisp Winter Sky • Winds 8 mph W</p></div>`;
    } else if (id === "files") {
      body.innerHTML = `<div class="row"><span>🐾 Storm_Profile.json</span><strong>4 KB</strong></div><div class="row"><span>📝 Paw_Notes.txt</span><strong>${notes.length} entries</strong></div><div class="row"><span>⚡ Storm_Kernel.wasm</span><strong>1.0.0</strong></div>`;
    } else if (id === "calc") {
      const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","C","0","=","+"];
      body.innerHTML = `<div class="scard"><div id="cOut" style="font-size:26px;font-weight:800;text-align:right;padding:10px;background:rgba(0,0,0,0.4);border-radius:14px;margin-bottom:10px;">${calcStr || "0"}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${keys.map(k => `<button class="sbtn ${["/","*","-","+","="].includes(k)?"on":""} cK" style="padding:12px;">${k}</button>`).join("")}</div></div>`;
      body.querySelectorAll(".cK").forEach(b => (b.onclick = () => { const v = b.textContent; if (v === "C") calcStr = ""; else if (v === "=") { try { calcStr = String(Function("return " + calcStr)()); } catch { calcStr = "Err"; } } else calcStr += v; body.querySelector("#cOut").textContent = calcStr || "0"; }));
    } else if (id === "monitor") {
      body.innerHTML = `<div class="row"><span>Storm Kernel Load</span><strong>4% (Idle)</strong></div><div class="row"><span>Memory Usage</span><strong>148 MB / 4 GB</strong></div><div class="row"><span>Offline Cache</span><strong>Active ✓</strong></div>`;
    } else if (id === "settings") {
      body.innerHTML = `<div class="row"><span>OS Name</span><strong>Storm OS 1.0</strong></div><div class="row"><span>Named After</span><strong>Storm 🐾</strong></div><div class="row"><span>Author</span><strong>Loli-26</strong></div><button class="sbtn on" id="rebStorm" style="width:100%;padding:11px;margin-top:8px;">🔄 Restart Storm OS</button>`;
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
