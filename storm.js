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
  const termLogs = ["Storm OS Kernel v1.0.0-storm (Sterling Heights, MI)", "Type 'help', 'storm', 'ls', 'weather', 'date', or 'clear'"];
  const virtualFiles = [
    { name: "Storm_Profile.json", size: "4.2 KB", content: '{\n  "os": "Storm OS v1.0.0",\n  "mascot": "Storm 🐾",\n  "location": "Sterling Heights, MI"\n}' },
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
        else if (cmd === "storm") termLogs.push("$ storm", "🐾 Woof! Storm OS v1.0.0 Kernel running at 100%!");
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
        docs: `<h3 style="margin:6px 0 4px;">📘 Storm OS v1.0.0 Architecture</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Built with zero external dependencies, instant offline cache, and Storm Shell CLI.</p>`,
        news: `<h3 style="margin:6px 0 4px;">🌨️ Sterling Heights Local Briefing</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Dec 23, 2026: 34°F and clear across Macomb County.</p>`,
        search: `<h3 style="margin:6px 0 4px;">🔍 Thunder Search: "${webQuery}"</h3><p style="margin:0;font-size:12.5px;color:#bae6fd;">Showing instant cached results for <strong>${webQuery}</strong> on Storm OS v1.0.0.</p>`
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
        if (fn) { virtualFiles.push({ name: fn, size: "1.1 KB", content: `Created inside Storm OS v1.0.0 on ${new Date().toLocaleDateString()}` }); openApp("files"); }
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
        <div class="row"><span>OS Version</span><strong>Storm OS v1.0.0</strong></div>
        <div class="row"><span>Mascot &amp; Kernel</span><strong>Storm 🐾 (v1.0.0-storm)</strong></div>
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

// v1.1.1 Live Open-Meteo Weather for Sterling Heights, MI + City Search & Offline Cache
(function () {
  let wCache = {
    city: "Sterling Heights, MI",
    tempF: 33,
    feelsF: 26,
    windMph: 9,
    humidity: 72,
    cond: "Partly Cloudy",
    icon: "⛅",
    days: [
      { label: "Thu • Dec 24", icon: "⛅", hiF: 34, loF: 21 },
      { label: "Fri • Dec 25", icon: "❄️", hiF: 30, loF: 19 },
      { label: "Sat • Dec 26", icon: "☀️", hiF: 32, loF: 20 },
      { label: "Sun • Dec 27", icon: "☁️", hiF: 35, loF: 24 },
      { label: "Mon • Dec 28", icon: "🌨️", hiF: 31, loF: 18 }
    ],
    live: false
  };
  let unitC = false;

  const wmoMap = (code) => {
    if (code === 0) return ["Clear Sky", "☀️"];
    if ([1, 2, 3].includes(code)) return ["Partly Cloudy", "⛅"];
    if ([45, 48].includes(code)) return ["Foggy", "🌫️"];
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return ["Rain Showers", "🌧️"];
    if ([71, 73, 75, 77, 85, 86].includes(code)) return ["Snow Showers", "❄️"];
    if ([95, 96, 99].includes(code)) return ["Thunderstorm", "⛈️"];
    return ["Cloudy", "☁️"];
  };

  function syncHomeWeatherBanner() {
    const tStr = unitC ? `${Math.round((wCache.tempF - 32) * 5 / 9)}°C` : `${Math.round(wCache.tempF)}°F`;
    const h2 = document.querySelector("#stormHome h2");
    const lockSub = document.querySelector("#stormLock small");
    if (h2) h2.textContent = `Wed, Dec 23 • ${tStr}`;
    if (lockSub) lockSub.textContent = `Wednesday, Dec 23 • ${tStr} ${wCache.city}`;
  }

  async function fetchLiveWeather(lat = 42.5803, lon = -83.0302, cityName = "Sterling Heights, MI") {
    try {
      const url = `https://open-meteo.com{lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=5`;
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      const [cond, icon] = wmoMap(data.current.weather_code);
      wCache = {
        city: cityName,
        tempF: Math.round(data.current.temperature_2m),
        feelsF: Math.round(data.current.apparent_temperature),
        windMph: Math.round(data.current.wind_speed_10m),
        humidity: Math.round(data.current.relative_humidity_2m),
        cond,
        icon,
        live: true,
        days: data.daily.time.map((dt, i) => {
          const [, dIcon] = wmoMap(data.daily.weather_code[i]);
          const dObj = new Date(dt + "T12:00:00");
          const lbl = dObj.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
          return {
            label: lbl,
            icon: dIcon,
            hiF: Math.round(data.daily.temperature_2m_max[i]),
            loF: Math.round(data.daily.temperature_2m_min[i])
          };
        })
      };
      syncHomeWeatherBanner();
      if (document.getElementById("winTitle")?.textContent.includes("Weather")) {
        window.renderAccurateWeatherApp();
      }
    } catch (_) {}
  }

  window.renderAccurateWeatherApp = function () {
    const body = document.getElementById("winBody");
    if (!body) return;
    const fmt = (f) => unitC ? `${Math.round((f - 32) * 5 / 9)}°C` : `${Math.round(f)}°F`;

    body.innerHTML = `
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <input id="wCityInp" placeholder="Search city (e.g. Detroit, Tokyo)..." style="flex:1;padding:9px 12px;border-radius:14px;border:1px solid rgba(56,189,248,0.35);background:rgba(255,255,255,0.08);color:#fff;">
        <button class="sbtn on" id="wCityGo">Search</button>
      </div>

      <div class="scard" style="text-align:center;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span class="badge">${wCache.live ? "🟢 LIVE" : "📡 CACHED"} • ${wCache.city.toUpperCase()}</span>
          <button class="sbtn" id="wToggleUnit" style="padding:4px 10px;font-size:11px;">${unitC ? "°F" : "°C"}</button>
        </div>
        <div style="font-size:42px;margin:8px 0 0;">${wCache.icon}</div>
        <h2 style="font-size:44px;margin:2px 0;">${fmt(wCache.tempF)}</h2>
        <p style="margin:0 0 8px;color:#bae6fd;font-size:13px;">${wCache.cond} • Feels like ${fmt(wCache.feelsF)}</p>
        <div style="display:flex;justify-content:center;gap:14px;font-size:11.5px;color:#7dd3fc;">
          <span>💨 Wind: ${wCache.windMph} mph</span>
          <span>💧 Humidity: ${wCache.humidity}%</span>
        </div>
      </div>

      ${wCache.days.map((d) => `
        <div class="row">
          <span>${d.label}</span>
          <strong>${d.icon} ${fmt(d.hiF)} / <span style="opacity:0.75;">${fmt(d.loF)}</span></strong>
        </div>
      `).join("")}

      ${wCache.city !== "Sterling Heights, MI" ? `<button class="sbtn" id="wResetLocal" style="width:100%;padding:10px;margin-top:6px;">📍 Reset to Sterling Heights, MI</button>` : ""}
    `;

    body.querySelector("#wToggleUnit").onclick = () => { unitC = !unitC; syncHomeWeatherBanner(); window.renderAccurateWeatherApp(); };
    if (body.querySelector("#wResetLocal")) {
      body.querySelector("#wResetLocal").onclick = () => fetchLiveWeather(42.5803, -83.0302, "Sterling Heights, MI");
    }
    body.querySelector("#wCityGo").onclick = async () => {
      const q = body.querySelector("#wCityInp").value.trim();
      if (!q) return;
      try {
        const gRes = await fetch(`https://open-meteo.com{encodeURIComponent(q)}&count=1&language=en&format=json`);
        const gData = await gRes.json();
        if (gData.results && gData.results[0]) {
          const r = gData.results[0];
          const label = r.admin1 ? `${r.name}, ${r.admin1}` : `${r.name}, ${r.country}`;
          fetchLiveWeather(r.latitude, r.longitude, label);
        }
      } catch (_) {}
    };
  };

  // Hook into Weather app tile click and fetch live Sterling Heights weather on boot
  const weatherTile = document.querySelectorAll("#stormGrid .app-btn")[0];
  if (weatherTile) {
    weatherTile.onclick = () => {
      document.getElementById("stormWin").classList.add("open");
      document.getElementById("winTitle").textContent = "⛈️ Weather";
      window.renderAccurateWeatherApp();
      fetchLiveWeather();
    };
  }
  fetchLiveWeather();
})();

// v1.2 Custom Storm OS Vector SVG Line-Art App Icons (Home Screen & Dock)
(function () {
  const ns = "http://" + "www.w3.org" + "/2000/svg";
  const makeStormSvg = (paths) =>
    `<svg xmlns="${ns}" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 2px 6px rgba(2,132,199,0.55));">${paths}</svg>`;

  const stormIcons = {
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    notes: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
    browser: '<circle cx="12" cy="12" r="10"/><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    weather: '<path d="M19 16.9A5 5 0 0 0 18 7h-1.26a8 8 0 1 0-11.62 9"/><polyline points="13 11 9 17 15 17 11 23"/>',
    "storm files": '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    calculator: '<rect x="4" y="2" width="16" height="20" rx="3"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="10" y2="16"/><line x1="14" y1="16" x2="16" y2="16"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>'
  };

  const dockIds = ["terminal", "notes", "browser", "settings"];

  function applyStormVectorIcons() {
    document.querySelectorAll("#stormDock .app-btn").forEach((btn, i) => {
      const tile = btn.querySelector(".tile");
      const key = dockIds[i];
      if (tile && stormIcons[key] && !tile.dataset.svgReady) {
        tile.dataset.svgReady = "1";
        tile.innerHTML = makeStormSvg(stormIcons[key]);
      }
    });

    document.querySelectorAll("#stormGrid .app-btn").forEach((btn) => {
      const tile = btn.querySelector(".tile");
      const lbl = btn.querySelector("span")?.textContent?.trim().toLowerCase();
      if (tile && lbl && stormIcons[lbl] && !tile.dataset.svgReady) {
        tile.dataset.svgReady = "1";
        tile.innerHTML = makeStormSvg(stormIcons[lbl]);
      }
    });
  }

  applyStormVectorIcons();
  setInterval(applyStormVectorIcons, 250);
})();

// Software Update Center inside System Settings (Stable v1.0.1 & Beta v1.1.0)
(function () {
  let ch = "beta", curVer = "Storm OS v1.0.0";
  const catalog = {
    stable: { ver: "Storm OS v1.0.1", size: "142 MB", notes: "• Improves offline Service Worker sync\n• Adds live Open-Meteo caching refinements" },
    beta: { ver: "Storm OS v1.1.0 Beta 1", size: "485 MB", notes: "• Thunder Core performance boost\n• Enhanced Storm Shell & Paw Notes responsiveness" }
  };

  window.openStormUpdate = function () {
    const title = document.getElementById("winTitle"), body = document.getElementById("winBody");
    title.textContent = "🔄 Software Update";
    const rel = catalog[ch], upToDate = curVer === rel.ver;
    body.innerHTML = `
      <div class="scard" style="margin-bottom:10px;">
        <div style="display:flex;gap:8px;margin-bottom:8px;">
          <button class="sbtn ${ch==="stable"?"on":""}" id="suSt" style="flex:1;">🛡️ Stable</button>
          <button class="sbtn ${ch==="beta"?"on":""}" id="suBt" style="flex:1;">🧪 Beta</button>
        </div>
        <small style="color:#bae6fd;">Installed: <strong>${curVer}</strong></small>
      </div>
      <div class="scard">
        <span class="badge">${upToDate ? "UP TO DATE ✓" : "UPDATE AVAILABLE"}</span>
        <h3 style="margin:8px 0 2px;">${rel.ver}</h3>
        <small style="color:#7dd3fc;">Size: ${rel.size}</small>
        <pre style="font-family:inherit;font-size:12px;color:#e0f2fe;white-space:pre-wrap;margin:10px 0;">${rel.notes}</pre>
        <div id="suProg" style="display:none;margin-bottom:10px;"><small id="suTxt">Downloading 0%...</small><div class="pbar" style="width:100%;"><i id="suBar" style="width:0%;"></i></div></div>
        ${!upToDate ? `<button class="sbtn on" id="suGo" style="width:100%;padding:11px;">⬇️ Download &amp; Install</button>` : ""}
      </div>`;
    body.querySelector("#suSt").onclick = () => { ch = "stable"; window.openStormUpdate(); };
    body.querySelector("#suBt").onclick = () => { ch = "beta"; window.openStormUpdate(); };
    const go = body.querySelector("#suGo");
    if (go) go.onclick = () => {
      go.style.display = "none"; body.querySelector("#suProg").style.display = "block";
      let p = 0;
      const tm = setInterval(() => {
        p += 10; body.querySelector("#suBar").style.width = p + "%";
        body.querySelector("#suTxt").textContent = p < 50 ? `Downloading ${rel.size} (${p * 2}%)...` : `Installing ${rel.ver} (${(p - 50) * 2}%)...`;
        if (p >= 100) {
          clearInterval(tm); curVer = rel.ver;
          document.querySelector("#stormHome .badge").textContent = `⚡ ${curVer.toUpperCase()} • CUSTOM WEB OS`;
          document.getElementById("stormWin").classList.remove("open");
          document.getElementById("stormBoot").style.display = "flex";
          setTimeout(() => { document.getElementById("stormBoot").style.display = "none"; document.getElementById("stormLock").style.display = "flex"; }, 1100);
        }
      }, 220);
    };
  };

  setInterval(() => {
    const title = document.getElementById("winTitle"), body = document.getElementById("winBody");
    if (!title || !body || !title.textContent.includes("System")) return;
    body.querySelectorAll(".row").forEach(r => { if (r.textContent.includes("OS Version")) r.querySelector("strong").textContent = curVer; });
    if (!body.querySelector("#stormUpdRow")) {
      const row = document.createElement("div");
      row.id = "stormUpdRow"; row.className = "row";
      row.innerHTML = `<span>🔄 Software Update<br><small style="color:#7dd3fc;">${curVer}</small></span><button class="sbtn on" id="openSuBtn">Check</button>`;
      body.insertBefore(row, body.querySelector("#rebStorm"));
      row.querySelector("#openSuBtn").onclick = window.openStormUpdate;
    }
  }, 200);
})();

// Swipe-Down Storm Control Center (Brightness & Volume Sliders + Quick Toggles)
(function () {
  const shell = document.getElementById("stormShell");
  const topBar = document.getElementById("stormTopBar");
  if (!shell || !topBar) return;

  const cc = document.createElement("section");
  cc.id = "stormControlCenter";
  cc.className = "win";
  cc.style.cssText = "z-index:68;transform:translateY(-104%);background:rgba(4,9,20,0.84);backdrop-filter:blur(34px);-webkit-backdrop-filter:blur(34px);";
  cc.innerHTML = `
    <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="badge">⚡ STORM CONTROL CENTER</span>
      <button class="sbtn" id="closeStormCc">✕</button>
    </header>
    <div class="scard" style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>☀️ Display Brightness</span><span id="sccBrtVal">100%</span></div>
      <input type="range" id="sccBrt" min="45" max="100" value="100" style="width:100%;margin:8px 0 12px;accent-color:#38bdf8;" />
      <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>🔊 System Volume</span><span id="sccVolVal">80%</span></div>
      <input type="range" id="sccVol" min="0" max="100" value="80" style="width:100%;margin-top:8px;accent-color:#38bdf8;" />
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px;">
      <button class="sbtn on sccTog" style="padding:12px;">📶 Wi-Fi • Connected</button>
      <button class="sbtn on sccTog" style="padding:12px;">🔵 Bluetooth • On</button>
      <button class="sbtn on sccTog" style="padding:12px;">⚡ Thunder Boost</button>
      <button class="sbtn sccTog" style="padding:12px;">🌙 Do Not Disturb</button>
      <button class="sbtn sccTog" id="sccFlash" style="padding:12px;">🔦 Flashlight</button>
      <button class="sbtn" id="sccLock" style="padding:12px;">🔒 Lock Screen</button>
    </div>
  `;
  shell.appendChild(cc);

  const openCc = () => { cc.style.transform = "translateY(0)"; cc.style.opacity = "1"; cc.style.pointerEvents = "auto"; };
  const closeCc = () => { cc.style.transform = "translateY(-104%)"; cc.style.opacity = "0"; cc.style.pointerEvents = "none"; };

  topBar.onclick = openCc;
  cc.querySelector("#closeStormCc").onclick = closeCc;
  cc.querySelector("#sccLock").onclick = () => { closeCc(); document.getElementById("stormLock").style.display = "flex"; };

  cc.querySelector("#sccBrt").oninput = (e) => {
    cc.querySelector("#sccBrtVal").textContent = e.target.value + "%";
    shell.style.filter = `brightness(${e.target.value}%)`;
  };
  cc.querySelector("#sccVol").oninput = (e) => {
    cc.querySelector("#sccVolVal").textContent = e.target.value + "%";
  };
  cc.querySelectorAll(".sccTog").forEach((b) => {
    b.onclick = () => {
      b.classList.toggle("on");
      if (b.id === "sccFlash") {
        shell.style.boxShadow = b.classList.contains("on") ? "inset 0 0 95px rgba(186,230,253,0.45)" : "none";
      }
    };
  });

  let sy = 0;
  shell.addEventListener("touchstart", (e) => { if (e.touches[0]) sy = e.touches[0].clientY; }, { passive: true });
  shell.addEventListener("touchend", (e) => {
    if (!e.changedTouches[0]) return;
    const dy = e.changedTouches[0].clientY - sy;
    if (sy < 150 && dy > 42 && cc.style.pointerEvents !== "auto") openCc();
    else if (cc.style.pointerEvents === "auto" && dy < -45) closeCc();
  }, { passive: true });
})();
