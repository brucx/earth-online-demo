// Earth Online v8-all Batch 2 — Restored Legacy Content Pack
// Preserves original prose & mechanics from china-server-demo.html, chapter-2.html, and v4 app/public/
// Strict separation: fictional/imagined stories & game-rule summaries are explicitly labeled and never mixed with real statistics.

export const PLAYER_SPIRITS = [
  {
    id: "dawn",
    name: "晨光漫游者",
    tone: "暖金",
    accent: "#f4ce8d",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="spDawnG" cx="50%" cy="42%" r="54%"><stop offset="0%" stop-color="#fff7e2"/><stop offset="55%" stop-color="#f4ce8d"/><stop offset="100%" stop-color="#c97b36" stop-opacity="0.2"/></radialGradient></defs><circle cx="40" cy="40" r="36" fill="#f4ce8d" fill-opacity="0.16"/><ellipse cx="40" cy="40" rx="30" ry="12" transform="rotate(-18 40 40)" stroke="#fde6b2" stroke-opacity="0.55" stroke-width="1.2"/><path d="M23 58 C23 41 29 31 40 31 C51 31 57 41 57 58 C51 63 29 63 23 58 Z" fill="url(#spDawnG)"/><circle cx="40" cy="28" r="12" fill="#fff7e6"/><circle cx="36" cy="27.5" r="1.4" fill="#3a2815"/><circle cx="44" cy="27.5" r="1.4" fill="#3a2815"/><path d="M37.5 31.5 Q40 33.5 42.5 31.5" stroke="#8a5a2b" stroke-width="1.2" stroke-linecap="round"/><circle cx="59" cy="24" r="2.2" fill="#fff3cf"/></svg>`
  },
  {
    id: "abyss",
    name: "深海观察者",
    tone: "静蓝",
    accent: "#60a5fa",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="spAbyssG" cx="45%" cy="38%" r="56%"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.25"/></radialGradient></defs><circle cx="40" cy="40" r="36" fill="#38bdf8" fill-opacity="0.16"/><circle cx="40" cy="40" r="27" stroke="#7dd3fc" stroke-opacity="0.42" stroke-dasharray="3 4" stroke-width="1.2"/><path d="M25 56 C25 38 31 30 40 30 C49 30 55 38 55 56 C49 62 31 62 25 56 Z" fill="url(#spAbyssG)"/><circle cx="40" cy="27" r="11.5" fill="#eaf7ff"/><path d="M34.5 27 Q36 25.5 37.5 27" stroke="#1e3a5f" stroke-width="1.3" stroke-linecap="round"/><path d="M42.5 27 Q44 25.5 45.5 27" stroke="#1e3a5f" stroke-width="1.3" stroke-linecap="round"/><path d="M55 21 A6 6 0 1 1 51 28 A4.5 4.5 0 1 0 55 21 Z" fill="#bae6fd"/></svg>`
  },
  {
    id: "breeze",
    name: "风栖创造者",
    tone: "薄荷青",
    accent: "#6ee7b7",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="spBreezeG" cx="50%" cy="38%" r="55%"><stop offset="0%" stop-color="#ecfdf5"/><stop offset="58%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#0d9488" stop-opacity="0.22"/></radialGradient></defs><circle cx="40" cy="40" r="36" fill="#6ee7b7" fill-opacity="0.16"/><path d="M16 44 Q40 28 64 40" stroke="#a7f3d0" stroke-opacity="0.55" stroke-width="1.3" stroke-linecap="round"/><path d="M24 57 C25 40 31 31 40 31 C49 31 55 40 56 57 C49 62 31 62 24 57 Z" fill="url(#spBreezeG)"/><circle cx="40" cy="28" r="11.5" fill="#f0fdfa"/><path d="M40 16 C40 12 45 10 47 13 C45 16 42 16 40 16 Z" fill="#6ee7b7"/><circle cx="36.2" cy="27.5" r="1.35" fill="#134e4a"/><circle cx="43.8" cy="27.5" r="1.35" fill="#134e4a"/></svg>`
  },
  {
    id: "ember",
    name: "星火同行者",
    tone: "霞紫",
    accent: "#c4b5fd",
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="spEmberG" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="#f5f3ff"/><stop offset="56%" stop-color="#c4b5fd"/><stop offset="100%" stop-color="#7c3aed" stop-opacity="0.24"/></radialGradient></defs><circle cx="40" cy="40" r="36" fill="#c4b5fd" fill-opacity="0.16"/><ellipse cx="40" cy="42" rx="31" ry="11" transform="rotate(16 40 42)" stroke="#ddd6fe" stroke-opacity="0.52" stroke-width="1.2"/><path d="M24 57 C25 40 31 31 40 31 C49 31 55 40 56 57 C49 62 31 62 24 57 Z" fill="url(#spEmberG)"/><circle cx="40" cy="28" r="11.5" fill="#faf5ff"/><circle cx="36.2" cy="27.5" r="1.35" fill="#3b0764"/><circle cx="43.8" cy="27.5" r="1.35" fill="#3b0764"/><path d="M58 23 L59.4 26.2 L62.6 27.6 L59.4 29 L58 32.2 L56.6 29 L53.4 27.6 L56.6 26.2 Z" fill="#fde68a"/></svg>`
  }
];

export const MBTI_AXES = [
  { key: "ei", posCode: "E", posLabel: "外向连接", negCode: "I", negLabel: "内在蓄能" },
  { key: "ns", posCode: "N", posLabel: "直觉想象", negCode: "S", negLabel: "踏实感知" },
  { key: "tf", posCode: "T", posLabel: "理性结构", negCode: "F", negLabel: "温情共鸣" },
  { key: "jp", posCode: "J", posLabel: "秩序笃定", negCode: "P", negLabel: "开放随风" }
];

export const MBTI_POETIC_RHYTHMS = {
  ENFP: "微风探索者", INFP: "星海守梦人", ENTP: "灵感破局者", INTP: "深空思考者",
  INFJ: "安静点灯人", ENFJ: "温热引路人", INTJ: "星图架构师", ENTJ: "远航领舵者",
  ISFJ: "烟火守护者", ESFJ: "暖席连接者", ISTJ: "稳步筑城者", ESTJ: "秩序践行者",
  ISFP: "当下感受者", ESFP: "光影体验家", ISTP: "冷静实干家", ESTP: "破风行动派"
};

export function computeFourBalances(records) {
  const tally = { E: 0, I: 0, N: 0, S: 0, T: 0, F: 0, J: 0, P: 0 };
  for (const r of (records || [])) {
    for (const [k, v] of Object.entries(r.mbti || {})) {
      if (k in tally) tally[k] += v;
    }
  }
  const pct = (pos, neg) => {
    const sum = pos + neg;
    if (!sum) return 50;
    return Math.max(18, Math.min(82, Math.round((pos / sum) * 100)));
  };
  return [
    { ...MBTI_AXES[0], posPct: pct(tally.E, tally.I) },
    { ...MBTI_AXES[1], posPct: pct(tally.N, tally.S) },
    { ...MBTI_AXES[2], posPct: pct(tally.T, tally.F) },
    { ...MBTI_AXES[3], posPct: pct(tally.J, tally.P) }
  ];
}

export function computeChinaTrajectorySummary(records) {
  const list = records || [];
  const total = Math.max(1, list.length);
  const forks = list.filter((r) => r.pathKind === "fork" || Boolean(r.forkBadge)).length;
  const scars = list.filter((r) => r.pathKind === "scar" || Boolean(r.scarBadge)).length;
  const complianceRate = Math.round(((total - forks) / total) * 100);
  const badges = list.map((r) => r.stageBadge || r.forkBadge || r.scarBadge).filter(Boolean);
  let title = "主线观察者";
  if (forks >= 3) title = "清醒破壁者";
  else if (forks === 2) title = "轨外行者";
  else if (forks === 1) title = "温柔偏离者";
  else if (scars > 0) title = "微光守望者";
  return { title, forks, scars, complianceRate, badges: [...new Set(badges)] };
}

export const SEASONS_PREVIEW = [
  { key: "spring", name: "春镜 · 第一印象", prompt: "朋友眼中你最容易亮起来的样子" },
  { key: "summer", name: "夏镜 · 热烈时刻", prompt: "朋友记得你最有生命力的一件事" },
  { key: "autumn", name: "秋镜 · 稳住的底盘", prompt: "朋友觉得你可以放心托付的地方" },
  { key: "winter", name: "冬镜 · 安静微光", prompt: "你平时没察觉、但被他们看见的温柔" }
];

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/* ============================================================================
   CHAPTER 2 INTERACTIVE MODULE ("关掉一句「应该」 · 只改一个变量")
   Restored from chapter-2.html with single draggable 3D ball & 小满 demo!
============================================================================ */
export function mountChapter2Modal({ host, onClose }) {
  const XIAOMAN_DEMO = {
    isDemo: true,
    person: "小满（虚构示例）",
    scene: "小满毕业后，留在了家里的照相馆。家里人常说「学完这行就该回来接店，守住这份安稳」。",
    shouldLine: "就该回来接店",
    shouldOrigin: "父母和街坊常挂在嘴边的那句「家里有现成的店，别折腾」",
    variableType: "support", // "action" | "support"
    variableText: "当时多一种支持：表姐周末来顶半天柜台，让小满能腾出周六下午去市里旁听剪辑课。",
    change: "也许会去旁听一堂剪辑课，认识两个也在小城拍短片的同龄人。",
    tradeoff: "要凑路费，还要再约一次互相帮忙看店的时间。",
    unknown: "听完以后会不会真的想继续学、或者还是更喜欢照相馆，现在还不知道。"
  };

  let st = {
    step: 0, // 0: ball & should, 1: mute should, 2: one variable, 3: maybe/cost/unknown, 4: today small step
    data: { ...XIAOMAN_DEMO },
    muted: false,
    todayPick: ""
  };

  let orbYaw = 0.2, orbPitch = 0.15, dragging = false, lx = 0, ly = 0, rafId = 0;

  function drawSingleBall(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 148;
    if (canvas.width !== size * dpr) { canvas.width = size * dpr; canvas.height = size * dpr; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2, cy = size / 2, r = 56;
    const halo = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.32);
    halo.addColorStop(0, st.muted ? "rgba(241,200,139,0.28)" : "rgba(156,199,238,0.22)");
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, r * 1.32, 0, Math.PI * 2); ctx.fill();

    const g = ctx.createRadialGradient(cx - r * 0.34, cy - r * 0.36, r * 0.06, cx, cy, r);
    g.addColorStop(0, "#fffdf8");
    g.addColorStop(0.54, st.muted ? "#f3e3c6" : "#d8e4ef");
    g.addColorStop(0.88, "#7e95ab");
    g.addColorStop(1, "#334457");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();

    // Draggable 3D ping-pong seam + inner light dots
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.translate(cx, cy);
    ctx.rotate(orbPitch * 0.6);
    ctx.strokeStyle = "rgba(86, 108, 130, 0.44)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.98, Math.max(5, Math.abs(Math.sin(orbYaw)) * r * 0.45), 0, 0, Math.PI * 2);
    ctx.stroke();
    // 3 glowing memory dots moving with yaw
    for (let i = 0; i < 3; i++) {
      const a = orbYaw + i * 2.1;
      const dx = Math.sin(a) * r * 0.58;
      const dy = Math.cos(a + orbPitch) * r * 0.36;
      const z = Math.cos(a);
      if (z > -0.2) {
        ctx.fillStyle = st.muted ? `rgba(255,222,158,${0.4 + z * 0.5})` : `rgba(220,240,255,${0.4 + z * 0.5})`;
        ctx.beginPath(); ctx.arc(dx, dy, 3.2 + z * 2, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  function render() {
    const body = host.querySelector("#ch2-body");
    if (!body) return;
    const d = st.data;
    const stepsNav = ["01 看见这颗球", "02 关掉一句「应该」", "03 只改一个变量", "04 也许会 · 代价 · 未知", "05 回到今天"]
      .map((lbl, i) => `<button type="button" class="ch2-tab${st.step === i ? " is-active" : ""}" data-ch2-step="${i}">${lbl}</button>`).join("");

    let content = "";
    if (st.step === 0) {
      content = `
        <div class="ch2-ball-stage">
          <canvas id="ch2-single-orb" width="148" height="148" style="width:148px;height:148px;cursor:grab;touch-action:none;"></canvas>
          <span class="grab-hint">球可以轻轻拖动观察</span>
        </div>
        <div class="ch2-mode-row">
          <button type="button" class="ghost-btn" id="ch2-use-demo">先看看小满的示例（虚构）</button>
          <button type="button" class="ghost-btn" id="ch2-use-own">换成写我自己的一句</button>
        </div>
        <p class="ch2-tag">${esc(d.person)}</p>
        <p class="ch2-text">${esc(d.scene)}</p>
        ${!d.isDemo ? `
          <div class="ch2-form">
            <label>身边人常说你「应该怎么走」？<input id="ch2-in-should" value="${esc(d.shouldLine)}" maxlength="60" placeholder="例如：读完书，考份稳定的工作，回家附近生活"></label>
            <label>这句话从哪儿来？<input id="ch2-in-origin" value="${esc(d.shouldOrigin)}" maxlength="60" placeholder="例如：家里的餐桌、亲戚或同龄人的节奏"></label>
          </div>
        ` : `<div class="ch2-quote">那句常被提起的「应该」：<strong>「${esc(d.shouldLine)}」</strong>（来自：${esc(d.shouldOrigin)}）</div>`}
        <button type="button" class="cinema-btn-primary" id="ch2-next-0">去关掉这句「应该」 →</button>
      `;
    } else if (st.step === 1) {
      content = `
        <p class="ch2-tag">关掉一层 · 只是暂时，随时可以恢复</p>
        <div class="ch2-should-card${st.muted ? " is-muted" : ""}">
          <span>「${esc(d.shouldLine)}」</span>
          <small>${st.muted ? "已暂时调小音量。没有这句期待时，你心里还剩下什么？" : "这句话此刻还在响着。试着点下面按钮暂时关掉它。"}</small>
        </div>
        <div class="ch2-mode-row">
          <button type="button" class="cinema-btn-primary" id="ch2-toggle-mute">${st.muted ? "恢复这句「应该」" : "关掉这句「应该」"}</button>
          <button type="button" class="cinema-btn-ghost" id="ch2-next-1">继续：只改一个变量 →</button>
        </div>
      `;
    } else if (st.step === 2) {
      content = `
        <p class="ch2-tag">同样的起点，只改一个变量</p>
        <div class="ch2-mode-row">
          <button type="button" class="ghost-btn${d.variableType === "action" ? " is-picked" : ""}" data-ch2-var="action">我换一种做法</button>
          <button type="button" class="ghost-btn${d.variableType === "support" ? " is-picked" : ""}" data-ch2-var="support">当时多一种支持</button>
        </div>
        <div class="ch2-form">
          <label>${d.variableType === "action" ? "如果当时我换一种做法：" : "如果当时多一种支持："}
            <input id="ch2-in-var" value="${esc(d.variableText)}" maxlength="90">
          </label>
        </div>
        <button type="button" class="cinema-btn-primary" id="ch2-next-2">看看也许会发生什么 →</button>
      `;
    } else if (st.step === 3) {
      content = `
        <p class="ch2-tag">想象中的一条路（${d.isDemo ? "小满预写示例 · 虚构" : "你自己写的"}）· 只照见，不美化</p>
        <div class="ch2-trio">
          <div class="ch2-trio-item"><strong>也许会有的一个变化</strong><p>${esc(d.change)}</p></div>
          <div class="ch2-trio-item"><strong>它的代价</strong><p>${esc(d.tradeoff)}</p></div>
          <div class="ch2-trio-item"><strong>仍无法知道的事</strong><p>${esc(d.unknown)}</p></div>
        </div>
        ${!d.isDemo ? `
          <div class="ch2-form">
            <label>也许会有的变化<input id="ch2-in-chg" value="${esc(d.change)}" maxlength="90"></label>
            <label>它的代价<input id="ch2-in-cost" value="${esc(d.tradeoff)}" maxlength="90"></label>
            <label>仍无法知道的事<input id="ch2-in-unk" value="${esc(d.unknown)}" maxlength="90"></label>
          </div>
        ` : ""}
        <button type="button" class="cinema-btn-primary" id="ch2-next-3">回到今天 →</button>
      `;
    } else {
      const picks = [
        { id: "keep", title: "继续走现在这条路", desc: "两条线都回到了球心。保留原来的选择，也是自由。" },
        { id: "try", title: "做一件很小的尝试", desc: "不必推倒重来，这周只腾出一小时试试心里惦记的那件事。" },
        { id: "hold", title: "先不决定，留着这个问题", desc: "允许问题悬在手里，不急着今天交卷。" }
      ];
      content = `
        <p class="ch2-tag">回到今天 · 两条线都回到了球心</p>
        <h4 class="ch2-h4">今天，你想自己决定哪一件小事？</h4>
        <div class="ch2-today-list">
          ${picks.map((p) => `<button type="button" class="ch2-today-btn${st.todayPick === p.id ? " is-picked" : ""}" data-ch2-today="${p.id}"><strong>${p.title}</strong><small>${p.desc}</small></button>`).join("")}
        </div>
        ${st.todayPick ? `<p class="ch2-done-echo">已记在心里。无论选哪一种，现在都是你自己点头做的决定。</p>` : ""}
        <button type="button" class="cinema-btn-ghost" id="ch2-done-close">回到星空</button>
      `;
    }

    body.innerHTML = `<div class="ch2-tabs">${stepsNav}</div><div class="ch2-panel">${content}</div>`;

    const orbCanvas = body.querySelector("#ch2-single-orb");
    if (orbCanvas) {
      drawSingleBall(orbCanvas);
      orbCanvas.onpointerdown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; orbCanvas.setPointerCapture?.(e.pointerId); };
      orbCanvas.onpointermove = (e) => {
        if (!dragging) return;
        orbYaw += (e.clientX - lx) * 0.018;
        orbPitch = Math.max(-1, Math.min(1, orbPitch + (e.clientY - ly) * 0.015));
        lx = e.clientX; ly = e.clientY;
        drawSingleBall(orbCanvas);
      };
      orbCanvas.onpointerup = () => { dragging = false; };
      orbCanvas.onpointercancel = () => { dragging = false; };
    }

    body.querySelectorAll("[data-ch2-step]").forEach((b) => b.onclick = () => { st.step = Number(b.dataset.ch2Step); render(); });
    const useDemo = body.querySelector("#ch2-use-demo");
    if (useDemo) useDemo.onclick = () => { st.data = { ...XIAOMAN_DEMO }; st.muted = false; render(); };
    const useOwn = body.querySelector("#ch2-use-own");
    if (useOwn) useOwn.onclick = () => {
      st.data = {
        isDemo: false, person: "我自己的球（本机）",
        scene: "写下一句你曾经听过、或者一直在耳边的「应该」。",
        shouldLine: "考一份稳定的工作，按部就班定下来",
        shouldOrigin: "家人与身边同龄人的默认节奏",
        variableType: "action",
        variableText: "先给自己留半年时间，认真试一次心里想做的方向",
        change: "可能会在普通的工作日里，多出一件自己真心想早起去做的事。",
        tradeoff: "短期收入与他人的理解都会慢半拍，需要自己兜住不安。",
        unknown: "半年之后会不会发现自己其实适合别的方向，现在并不知道。"
      };
      render();
    };
    const next0 = body.querySelector("#ch2-next-0");
    if (next0) next0.onclick = () => {
      const sh = body.querySelector("#ch2-in-should")?.value?.trim();
      const org = body.querySelector("#ch2-in-origin")?.value?.trim();
      if (sh) st.data.shouldLine = sh;
      if (org) st.data.shouldOrigin = org;
      st.step = 1; render();
    };
    const togMute = body.querySelector("#ch2-toggle-mute");
    if (togMute) togMute.onclick = () => { st.muted = !st.muted; render(); };
    const next1 = body.querySelector("#ch2-next-1");
    if (next1) next1.onclick = () => { st.step = 2; render(); };
    body.querySelectorAll("[data-ch2-var]").forEach((b) => b.onclick = () => {
      st.data.variableType = b.dataset.ch2Var;
      if (st.data.isDemo) {
        st.data.variableText = st.data.variableType === "action"
          ? "小满自己跟父母约好：周一到周五守店，周六下午去旁听剪辑课。"
          : XIAOMAN_DEMO.variableText;
      }
      render();
    });
    const next2 = body.querySelector("#ch2-next-2");
    if (next2) next2.onclick = () => {
      const v = body.querySelector("#ch2-in-var")?.value?.trim();
      if (v) st.data.variableText = v;
      st.step = 3; render();
    };
    const next3 = body.querySelector("#ch2-next-3");
    if (next3) next3.onclick = () => {
      const c1 = body.querySelector("#ch2-in-chg")?.value?.trim();
      const c2 = body.querySelector("#ch2-in-cost")?.value?.trim();
      const c3 = body.querySelector("#ch2-in-unk")?.value?.trim();
      if (c1) st.data.change = c1;
      if (c2) st.data.tradeoff = c2;
      if (c3) st.data.unknown = c3;
      st.step = 4; render();
    };
    body.querySelectorAll("[data-ch2-today]").forEach((b) => b.onclick = () => { st.todayPick = b.dataset.ch2Today; render(); });
    const doneBtn = body.querySelector("#ch2-done-close");
    if (doneBtn) doneBtn.onclick = () => { host.classList.remove("is-open"); if (onClose) onClose(); };
  }

  return {
    open() { st.step = 0; render(); host.classList.add("is-open"); }
  };
}

/* ============================================================================
   BALL ARCHIVE & "把我也放进一颗球" (LOCALSTORAGE ONLY)
   Strictly separates: Real Verified Balls vs Fictional Ordinary Balls vs Imagined Future Balls vs Local Player Balls
============================================================================ */
export function mountBallArchiveModal({ host, getRealBalls, getJojoBall, getFictionalBalls }) {
  const LOCAL_KEY = "earth-online.my-local-balls.v8";
  let activeTab = "real"; // "real" | "ordinary" | "future" | "mine"
  let selectedId = null;

  function loadMine() {
    try {
      const arr = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }
  function saveMine(arr) {
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(arr)); } catch {}
  }

  function render() {
    const body = host.querySelector("#archive-body");
    if (!body) return;
    const realList = [...(getRealBalls() || [])];
    const jojo = getJojoBall();
    if (jojo) realList.unshift(jojo);
    const ficList = getFictionalBalls() || [];
    const ordinaryList = ficList.filter((b) => b.id.startsWith("ord-"));
    const futureList = ficList.filter((b) => b.id.startsWith("fut-"));
    const mineList = loadMine();

    const tabsHtml = `
      <div class="ch2-tabs">
        <button type="button" class="ch2-tab${activeTab === "real" ? " is-active" : ""}" data-arch-tab="real">真实人物球（${realList.length}）</button>
        <button type="button" class="ch2-tab${activeTab === "ordinary" ? " is-active" : ""}" data-arch-tab="ordinary">普通人故事球 · 虚构（${ordinaryList.length}）</button>
        <button type="button" class="ch2-tab${activeTab === "future" ? " is-active" : ""}" data-arch-tab="future">未来样本球 · 想象（${futureList.length}）</button>
        <button type="button" class="ch2-tab${activeTab === "mine" ? " is-active" : ""}" data-arch-tab="mine">把我也放进一颗球（本机 ${mineList.length}）</button>
      </div>
    `;

    let inner = "";
    if (activeTab === "mine") {
      inner = `
        <p class="ch2-tag">把我也放进一颗球 · 仅保存在当前浏览器本机，不上传任何服务器</p>
        <form id="my-ball-form" class="ch2-form">
          <label>这颗球叫什么（昵称或代号）<input id="mb-name" required maxlength="24" placeholder="例如：阿海 / 大理旅人"></label>
          <label>时代与坐标<input id="mb-era" required maxlength="40" placeholder="例如：1997 · 中国 · 正在旅居"></label>
          <label>一句话介绍这颗球<input id="mb-summary" required maxlength="80" placeholder="例如：刚走出一条熟悉的路，正在摸索自己的节奏。"></label>
          <label>一个重要节点（年龄与发生的事）<input id="mb-node" required maxlength="90" placeholder="例如：28 岁 · 决定把喜欢的事认真试一年"></label>
          <button type="submit" class="cinema-btn-primary">生成并放进本机球池</button>
        </form>
        ${mineList.length ? `<div class="arch-list">${mineList.map((b) => `
          <div class="arch-card">
            <div class="arch-card-top"><strong>${esc(b.name)}</strong><span class="bp-badge is-live">本机自建球</span></div>
            <div class="arch-card-era">${esc(b.era)}</div>
            <div class="arch-card-sum">${esc(b.summary)}</div>
            <div class="arch-card-node">${esc(b.node)}</div>
          </div>`).join("")}</div>` : `<p class="ch2-text" style="opacity:.6">还没有放进你自己的球。填好上面四行即可生成，只存在本机。</p>`}
      `;
    } else {
      const list = activeTab === "real" ? realList : (activeTab === "ordinary" ? ordinaryList : futureList);
      const disclaimer = activeTab === "real"
        ? "全部为公开可查的真实人物传记节点（含 JOJO 本人确认球），每条均附具体出处。"
        : (activeTab === "ordinary"
          ? "声明：以下 4 颗为《地球 Online》虚构的普通人生活样本，用于照见不同节奏，非真实人物传记。"
          : "声明：以下 2 颗为对 2042 / 2068 未来生活形态的开放想象样本，非事实预测。");
      const current = list.find((b) => b.id === selectedId) || list[0];
      inner = `
        <p class="ch2-tag">${disclaimer}</p>
        <div class="arch-pills">${list.map((b) => `<button type="button" class="ghost-btn${current?.id === b.id ? " is-picked" : ""}" data-arch-ball="${esc(b.id)}">${esc(b.name)}</button>`).join("")}</div>
        ${current ? `
          <div class="arch-detail">
            <div class="arch-card-top"><strong>${esc(current.name)}${current.lifespan ? "（" + esc(current.lifespan) + "）" : ""}</strong><span class="bp-badge${activeTab === "real" ? " is-live" : ""}">${activeTab === "real" ? "真实人物" : (activeTab === "ordinary" ? "虚构样本" : "未来想象")}</span></div>
            <div class="arch-card-era">${esc(current.era)}</div>
            <div class="arch-card-sum">${esc(current.summary)}</div>
            <div class="arch-nodes">${(current.nodes || []).map((n) => `
              <div class="arch-node-row">
                <span class="arch-node-age">${n.year ? esc(n.year) + " · " : ""}${n.age != null ? esc(n.age) + " 岁" : esc(n.label || "")}</span>
                <span>${esc(n.event || n.text || n.title || "")}</span>
                ${n.source ? `<small>来源：${esc(n.source)}</small>` : ""}
              </div>`).join("")}</div>
          </div>
        ` : ""}
      `;
    }

    body.innerHTML = tabsHtml + `<div class="ch2-panel">${inner}</div>`;
    body.querySelectorAll("[data-arch-tab]").forEach((b) => b.onclick = () => { activeTab = b.dataset.archTab; selectedId = null; render(); });
    body.querySelectorAll("[data-arch-ball]").forEach((b) => b.onclick = () => { selectedId = b.dataset.archBall; render(); });
    const form = body.querySelector("#my-ball-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const item = {
          id: "local-" + Date.now(),
          name: body.querySelector("#mb-name").value.trim(),
          era: body.querySelector("#mb-era").value.trim(),
          summary: body.querySelector("#mb-summary").value.trim(),
          node: body.querySelector("#mb-node").value.trim()
        };
        if (!item.name) return;
        const arr = loadMine();
        arr.unshift(item);
        saveMine(arr);
        render();
      };
    }
  }

  return {
    open(initialTab = "real") { activeTab = initialTab; selectedId = null; render(); host.classList.add("is-open"); }
  };
}
