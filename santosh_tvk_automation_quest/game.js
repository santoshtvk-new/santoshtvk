(() => {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  let W = canvas.width;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function fitCanvas() {
    W = canvas.width = innerWidth < 700 ? 720 : 1360;
  }
  fitCanvas();
  window.addEventListener("resize", () => {
    fitCanvas();
    cameraX = Math.max(0, Math.min(world.width-W, player.x-W*.36));
    render();
  });

  let audio, sound = false, boost = false, jumpHeld = false;
  const audioButton = document.getElementById("audio");
  audioButton.hidden = !window.AudioContext;
  audioButton.onclick = () => {
    audio ??= new AudioContext();
    audio.resume();
    sound = !sound;
    audioButton.textContent = sound ? "Sound on" : "Sound off";
    audioButton.setAttribute("aria-pressed", String(sound));
    effect(520);
  };
  function effect(hz) {
    if (!sound) return;
    const osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime;
    osc.frequency.setValueAtTime(hz,t);
    osc.frequency.exponentialRampToValueAtTime(hz*1.7,t+.11);
    gain.gain.setValueAtTime(.055,t);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.16);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t+.17);
  }
  const H = canvas.height;

  const scoreEl = document.getElementById("score");
  const stageEl = document.getElementById("stageName");
  const gemsEl = document.getElementById("gems");
  const livesEl = document.getElementById("lives");
  const restartBtn = document.getElementById("restartBtn");
  const toastEl = document.getElementById("toast");
  const timelineEl = document.getElementById("timeline");
  const legendStagesEl = document.getElementById("legendStages");

  const playerImage = new Image();
  playerImage.src = "../portfolio/assets/images/portrait-formal.jpg";

  const rewardPalettes = {
    edu: { fill: "#f4c95d", stroke: "#9a6e08", text: "#3b2a02" },
    skill: { fill: "#6ee7f0", stroke: "#0e6670", text: "#0b2d31" },
    company: { fill: "#f9a8d4", stroke: "#8d315f", text: "#42182d" },
    ai: { fill: "#a7f3d0", stroke: "#20714d", text: "#153725" },
  };

  const milestones = [
    {
      period: "2007 - 2008",
      name: "School Roots",
      title: "St. Joseph High School, Srikakulam",
      detail: "Built discipline, communication, and curiosity before the engineering track began.",
      x: 220,
      color: "#f4c95d",
      rewards: [
        { label: "ICSE", full: "ICSE", palette: "edu", dx: 52, dy: 372 },
        { label: "DISC", full: "Discipline", palette: "company", dx: 108, dy: 326 },
        { label: "CUR", full: "Curiosity", palette: "ai", dx: 164, dy: 372 },
      ],
    },
    {
      period: "2010 - 2014",
      name: "EEE B.Tech",
      title: "GMR Institute of Technology",
      detail: "Strengthened systems thinking with electrical and electronics engineering foundations.",
      x: 760,
      color: "#79d2ff",
      rewards: [
        { label: "EEE", full: "EEE Core", palette: "edu", dx: 42, dy: 372 },
        { label: "SYS", full: "Systems Thinking", palette: "skill", dx: 100, dy: 316 },
        { label: "CTRL", full: "Control Logic", palette: "skill", dx: 166, dy: 372 },
      ],
    },
    {
      period: "2015",
      name: "Customer Empathy",
      title: "HGS: Customer Relationship Officer",
      detail: "Learned issue handling, empathy, and user-first communication under live support pressure.",
      x: 1300,
      color: "#a7f3d0",
      rewards: [
        { label: "CARE", full: "Customer Care", palette: "company", dx: 44, dy: 370 },
        { label: "EMP", full: "Empathy", palette: "company", dx: 102, dy: 320 },
        { label: "VOICE", full: "Issue Resolution", palette: "skill", dx: 164, dy: 370 },
      ],
    },
    {
      period: "2015 - 2016",
      name: "Industrial Execution",
      title: "Galada Power & Telecommunication",
      detail: "Handled manpower, targets, and plant downtime with execution accountability.",
      x: 1840,
      color: "#f9a8d4",
      rewards: [
        { label: "TEAM", full: "Team Lead", palette: "company", dx: 42, dy: 372 },
        { label: "OPS", full: "Operations", palette: "company", dx: 100, dy: 318 },
        { label: "EXEC", full: "Execution", palette: "skill", dx: 164, dy: 372 },
      ],
    },
    {
      period: "2016 - 2019",
      name: "Aerospace Simulation",
      title: "DRDL / DRDO: Embedded Engineer",
      detail: "Worked on Linux-based simulation units with C/C++, Python, Qt, communication buses, and FPGA tooling.",
      x: 2380,
      color: "#c4b5fd",
      rewards: [
        { label: "LIN", full: "Linux", palette: "skill", dx: 42, dy: 372 },
        { label: "CPP", full: "Embedded C/C++", palette: "skill", dx: 98, dy: 316 },
        { label: "FPGA", full: "FPGA / Xilinx", palette: "company", dx: 160, dy: 372 },
      ],
    },
    {
      period: "2018 - 2020",
      name: "M.Tech Embedded",
      title: "BITS Pilani: Embedded Engineering",
      detail: "Added advanced embedded grounding with thesis work on acoustic noise and echo cancellation in Simulink.",
      x: 2940,
      color: "#fde68a",
      rewards: [
        { label: "MTEC", full: "M.Tech", palette: "edu", dx: 40, dy: 372 },
        { label: "DSP", full: "Signal Processing", palette: "edu", dx: 102, dy: 320 },
        { label: "SIM", full: "Simulink", palette: "skill", dx: 160, dy: 372 },
      ],
    },
    {
      period: "2019 - 2021",
      name: "Multimedia Automation",
      title: "Qualcomm / Votary: Android, Audio, IoT",
      detail: "Built Python modules for playback, record, voice operations, pyAudio analysis, and Android automation.",
      x: 3500,
      color: "#93c5fd",
      rewards: [
        { label: "AUD", full: "Audio Validation", palette: "skill", dx: 40, dy: 372 },
        { label: "ANDR", full: "Android Automation", palette: "company", dx: 112, dy: 316 },
        { label: "PYAU", full: "Python + pyAudio", palette: "skill", dx: 188, dy: 372 },
      ],
    },
    {
      period: "2021 - 2023",
      name: "Clinical Trials QA",
      title: "Signant Health: Dynamic Automation",
      detail: "Built 6+ end-to-end clinical automation frameworks with Robot Framework, Python, SQL, REST, GraphQL, and Cosmos DB.",
      x: 4160,
      color: "#86efac",
      rewards: [
        { label: "RBT", full: "Robot Framework", palette: "skill", dx: 44, dy: 372 },
        { label: "GQL", full: "GraphQL APIs", palette: "skill", dx: 102, dy: 318 },
        { label: "COS", full: "Cosmos DB", palette: "company", dx: 160, dy: 372 },
      ],
    },
    {
      period: "2024 - Present",
      name: "Finance Automation",
      title: "S&P Global: Senior QA Automation Engineer",
      detail: "Improved ratings application automation with Pytest projects, SQL, Databricks, Oracle validation, and Azure Key Vault workflows.",
      x: 4820,
      color: "#fca5a5",
      rewards: [
        { label: "PYT", full: "Pytest Automation", palette: "skill", dx: 42, dy: 372 },
        { label: "DBX", full: "Databricks", palette: "company", dx: 100, dy: 318 },
        { label: "ORCL", full: "Oracle + SQL", palette: "skill", dx: 166, dy: 372 },
      ],
    },
    {
      period: "Ongoing",
      name: "ML Explorer",
      title: "Data Visualization, ML, NLP Curiosity",
      detail: "Extended the stack into ML, clustering, recommendation ideas, regression, classification, and data visualization using Python modules.",
      x: 5480,
      color: "#67e8f9",
      rewards: [
        { label: "ML", full: "Machine Learning", palette: "ai", dx: 44, dy: 372 },
        { label: "NLP", full: "NLP Interest", palette: "ai", dx: 102, dy: 316 },
        { label: "VIZ", full: "Data Visualization", palette: "skill", dx: 160, dy: 372 },
      ],
    },
    {
      period: "Current",
      name: "Pynfinity Builder",
      title: "Pynfinity, Portfolio, Mentoring, AI-First Quality",
      detail: "Combines platform thinking, Python learning utilities, mentoring, AI-assisted quality ideas, and builder-led product direction.",
      x: 6140,
      color: "#67f0c0",
      rewards: [
        { label: "PYN", full: "Pynfinity", palette: "ai", dx: 44, dy: 372 },
        { label: "MENT", full: "Mentoring", palette: "company", dx: 112, dy: 316 },
        { label: "AIQA", full: "AI-First Quality", palette: "ai", dx: 190, dy: 372 },
      ],
    },
  ];

  milestones.forEach((milestone) => { milestone.done = false; });

  const world = { width: 7020, ground: 560, gravity: 0.74, friction: 0.84 };
  const keys = { left: false, right: false, jump: false };
  let cameraX = 0;
  let score = 0;
  let lives = 3;
  let gameOver = false;
  let won = false;
  let lastToast = 0;
  let currentMilestone = "Start";
  let collectedGems = 0;

  const player = {
    x: 70, y: 430, w: 46, h: 76, vx: 0, vy: 0, speed: 0.82, maxV: 7.9, jump: 15.5,
    onGround: false, invincible: 0, facing: 1,
  };

  const platforms = [
    { x: 0, y: 560, w: 860, h: 80 }, { x: 940, y: 560, w: 760, h: 80 }, { x: 1780, y: 560, w: 720, h: 80 },
    { x: 2580, y: 560, w: 720, h: 80 }, { x: 3380, y: 560, w: 760, h: 80 }, { x: 4220, y: 560, w: 760, h: 80 },
    { x: 5060, y: 560, w: 760, h: 80 }, { x: 5900, y: 560, w: 1120, h: 80 },
    { x: 520, y: 440, w: 210, h: 22 }, { x: 1100, y: 390, w: 220, h: 22 }, { x: 1600, y: 430, w: 210, h: 22 },
    { x: 2200, y: 384, w: 230, h: 22 }, { x: 2800, y: 414, w: 210, h: 22 }, { x: 3390, y: 376, w: 240, h: 22 },
    { x: 4010, y: 430, w: 220, h: 22 }, { x: 4620, y: 390, w: 220, h: 22 }, { x: 5240, y: 426, w: 230, h: 22 },
    { x: 5900, y: 382, w: 230, h: 22 }, { x: 6460, y: 332, w: 180, h: 22 },
  ];

  const gems = milestones.flatMap((milestone) =>
    milestone.rewards.map((reward) => ({
      x: milestone.x + reward.dx,
      y: reward.dy,
      size: 15,
      collected: false,
      score: 40,
      palette: reward.palette,
      label: reward.label,
      full: reward.full,
    }))
  );

  const totalGems = gems.length;

  const enemies = [
    { name: "Manual Queue", x: 1040, y: 526, w: 48, h: 34, vx: 1.15, min: 980, max: 1160, alive: true },
    { name: "Downtime", x: 1820, y: 526, w: 48, h: 34, vx: -1.1, min: 1760, max: 1920, alive: true },
    { name: "Kernel Drift", x: 2460, y: 526, w: 52, h: 34, vx: 1.05, min: 2380, max: 2560, alive: true },
    { name: "Driver Noise", x: 3580, y: 526, w: 50, h: 34, vx: -1.2, min: 3480, max: 3680, alive: true },
    { name: "Flaky Suite", x: 4320, y: 526, w: 52, h: 34, vx: 1.15, min: 4250, max: 4420, alive: true },
    { name: "Prod Fire", x: 4980, y: 526, w: 52, h: 34, vx: -1.1, min: 4900, max: 5080, alive: true },
    { name: "Data Drift", x: 5660, y: 526, w: 52, h: 34, vx: 1.15, min: 5580, max: 5760, alive: true },
    { name: "Scope Creep", x: 6300, y: 526, w: 52, h: 34, vx: -1.25, min: 6220, max: 6400, alive: true },
  ];

  const spikes = [
    { x: 880, y: 542, w: 52, h: 18 }, { x: 1710, y: 542, w: 52, h: 18 }, { x: 2510, y: 542, w: 52, h: 18 },
    { x: 3330, y: 542, w: 52, h: 18 }, { x: 4170, y: 542, w: 52, h: 18 }, { x: 5010, y: 542, w: 52, h: 18 },
    { x: 5850, y: 542, w: 52, h: 18 },
  ];

  function rects(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function showToast(html) {
    toastEl.innerHTML = html;
    toastEl.classList.add("show");
    lastToast = performance.now();
  }

  function updateHud() {
    badge.textContent = won ? "Quest complete ✦" :
      milestones.filter(m => m.done).length + "/11 chapters" + (shield ? " · Shield ready" : "");
    scoreEl.textContent = String(score);
    stageEl.textContent = currentMilestone;
    gemsEl.textContent = `${collectedGems} / ${totalGems}`;
    livesEl.textContent = `${lives} | ${"♥".repeat(Math.max(lives, 0))}`;
  }

  function renderMetaPanels() {
    timelineEl.innerHTML = milestones.map((milestone, index) => `
      <article class="mile-card" data-stage="${index}">
        <div class="mile-meta">
          <span>${milestone.period}</span>
          <span>${String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3>${milestone.name}</h3>
        <p class="mile-copy"><strong>${milestone.title}</strong><br>${milestone.detail}</p>
        <div class="reward-row">
          ${milestone.rewards.map((reward) => `<span class="reward-pill reward-${reward.palette}">${reward.full}</span>`).join("")}
        </div>
      </article>
    `).join("");

    legendStagesEl.innerHTML = milestones.map((milestone, index) => `
      <div data-stage="${index}">
        <span class="legend-dot" style="background:${milestone.color}"></span>
        <div>
          <b>${milestone.name}</b>
          <span>${milestone.period} | ${milestone.title}</span>
        </div>
      </div>
    `).join("");
  }

  function markActiveStage() {
    const activeIndex = milestones.findIndex((milestone) => milestone.name === currentMilestone);
    document.querySelectorAll("[data-stage]").forEach((node) => {
      node.classList.toggle("is-active", Number(node.getAttribute("data-stage")) === activeIndex);
    });
  }

  const pause = document.getElementById("pause");
  const restore = document.getElementById("restore");
  const badge = document.getElementById("badge");
  const saveKey = "tvk.quest.v2";
  let shield = false, paused = false, checkpoint;
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (data && Number.isInteger(data.stage) && milestones[data.stage] &&
        Array.isArray(data.gems) && Array.isArray(data.cleared) && Number.isFinite(data.score)) {
      checkpoint = data;
      restore.disabled = false;
    }
  } catch { /* Private mode can disable storage. */ }

  function setPaused(value) {
    paused = value;
    keys.left = keys.right = keys.jump = false;
    pause.textContent = paused ? "Resume" : "Pause";
  }
  pause.onclick = () => setPaused(!paused);
  window.addEventListener("blur", () => setPaused(true));
  restore.onclick = () => {
    if (!checkpoint) return;
    reset();
    const stage = milestones[checkpoint.stage];
    milestones.forEach((m,i) => m.done = i <= checkpoint.stage);
    currentMilestone = stage.name;
    score = checkpoint.score;
    gems.forEach((g,i) => g.collected = checkpoint.gems[i] === true);
    enemies.forEach((e,i) => e.alive = !checkpoint.cleared[i]);
    collectedGems = gems.filter(g => g.collected).length;
    const floors = platforms.filter(p => p.y === 560);
    const floor = floors.find(p => p.x+p.w > stage.x+60) || floors.at(-1);
    player.x = Math.max(floor.x+8,stage.x);
    player.invincible = 100;
    shield = true;
    markActiveStage();
    updateHud();
    showToast("<strong>Checkpoint restored</strong> · " + stage.name);
  };

  function reset() {
    setPaused(false);
    boost = jumpHeld = shield = false;
    player.onGround = false;
    player.x = 70;
    player.y = 430;
    player.vx = 0;
    player.vy = 0;
    player.invincible = 0;
    score = 0;
    lives = 3;
    gameOver = false;
    won = false;
    currentMilestone = "Start";
    cameraX = 0;
    collectedGems = 0;
    milestones.forEach((milestone) => { milestone.done = false; });
    gems.forEach((gem) => { gem.collected = false; });
    enemies.forEach((enemy) => { enemy.alive = true; });
    updateHud();
    markActiveStage();
    showToast("<strong>Mission:</strong> Cross every milestone, collect the right skill gems, and convert blockers into progress.");
  }

  function hitPlayer(reason) {
    if (player.invincible > 0 || gameOver || won) { return; }
    if (shield) {
      shield = false;
      player.invincible = 90;
      showToast("<strong>Exception shield</strong> · Blocked " + reason);
      updateHud();
      return;
    }
    lives -= 1;
    player.invincible = 110;
    player.vx = -7 * player.facing;
    player.vy = -9;
    showToast(`<strong>Obstacle hit:</strong> ${reason}. Debug, document, recover, continue.`);
    if (lives <= 0) {
      gameOver = true;
      showToast("<strong>Game Over:</strong> Too many blockers reached production. Restart the quest and rebuild momentum.");
    }
    updateHud();
  }

  function collectMilestone(milestone) {
    if (milestone.done) { return; }
    effect(440);
    milestone.done = true;
    score += 240;
    currentMilestone = milestone.name;
    shield = true;
    checkpoint = {stage: milestones.indexOf(milestone), score,
      gems: gems.map(g => g.collected), cleared: enemies.map(e => !e.alive)};
    restore.disabled = false;
    try { localStorage.setItem(saveKey, JSON.stringify(checkpoint)); } catch { /* In-memory retry */ }
    markActiveStage();
    updateHud();
    showToast(`<strong>${milestone.name}</strong><br>${milestone.title}<br><small>${milestone.detail}</small>`);
  }

  function collectGem(gem) {
    if (gem.collected) { return; }
    effect(800);
    gem.collected = true;
    collectedGems += 1;
    score += gem.score;
    updateHud();
    showToast(`<strong>${gem.label}</strong> unlocked<br><small>${gem.full}</small>`);
  }

  function physics() {
    if (gameOver || won) { return; }
    if (keys.left) { player.vx -= player.speed; player.facing = -1; }
    if (keys.right) { player.vx += player.speed; player.facing = 1; }
    if (keys.jump && (player.onGround || (boost && !jumpHeld))) {
      boost = player.onGround;
      player.vy = -player.jump;
      player.onGround = false;
      effect(boost ? 210 : 310);
    }
    jumpHeld = keys.jump;

    player.vx = Math.max(-player.maxV, Math.min(player.maxV, player.vx));
    player.vy += world.gravity;
    player.x += player.vx;
    player.y += player.vy;
    player.vx *= world.friction;
    player.onGround = false;

    platforms.forEach((platform) => {
      const prevBottom = player.y + player.h - player.vy;
      if (rects(player, platform) && prevBottom <= platform.y + 8 && player.vy >= 0) {
        player.y = platform.y - player.h;
        player.vy = 0;
        player.onGround = true;
      }
    });

    if (player.y > H + 160) {
      hitPlayer("Fell between milestones");
      player.x = Math.max(30, player.x - 180);
      player.y = 420;
      player.vy = 0;
    }

    player.x = Math.max(0, Math.min(world.width - player.w, player.x));
    cameraX = Math.max(0, Math.min(world.width - W, player.x - W * 0.36));

    gems.forEach((gem) => {
      if (!gem.collected && player.x < gem.x + 18 && player.x + player.w > gem.x - 18 && player.y < gem.y + 18 && player.y + player.h > gem.y - 18) {
        collectGem(gem);
      }
    });

    enemies.forEach((enemy) => {
      if (!enemy.alive) { return; }
      enemy.x += enemy.vx;
      if (enemy.x < enemy.min || enemy.x > enemy.max) { enemy.vx *= -1; }
      if (rects(player, enemy)) {
        if (player.vy > 3 && player.y + player.h - 8 < enemy.y + 12) {
          enemy.alive = false;
          player.vy = -10;
          score += 100;
          updateHud();
          showToast(`<strong>${enemy.name}</strong> cleared<br><small>The blocker became learning instead of drag.</small>`);
        } else {
          hitPlayer(enemy.name);
        }
      }
    });

    spikes.forEach((spike) => {
      if (rects(player, spike)) { hitPlayer("Hazard spike"); }
    });

    milestones.forEach((milestone) => {
      if (Math.abs(player.x + player.w / 2 - (milestone.x + 90)) < 95) { collectMilestone(milestone); }
    });

    if (player.x > world.width - 250) {
      won = true;
      effect(650);
      score += 1000;
      updateHud();
      showToast("<strong>Quest complete</strong><br><small>From embedded systems to enterprise automation, AI curiosity, and Pynfinity. Return to the portfolio to continue the story.</small>");
    }

    if (player.invincible > 0) { player.invincible -= 1; }
    if (performance.now() - lastToast > 6200) { toastEl.classList.remove("show"); }
  }

  function sky() {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    const stage = milestones.filter(m => m.done).length;
    const hue = [219,228,242,267,295,334,250,200,174,213,255,207][stage];
    grad.addColorStop(0, "#060e24");
    grad.addColorStop(.72, "hsl("+hue+",65%,45%)");
    grad.addColorStop(1, "#ffb86b");
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,W,H);
    ctx.save();
    const offset = reduced.matches ? 0 : cameraX;
    for (let i=0;i<110;i++) {
      ctx.fillStyle = i%4 ? "#ffffff99" : "#ffdf83";
      ctx.fillRect((i*113+W-offset*.06)%W, (i*i*31)%360,2,2);
    }
    const sun = W*.84-offset*.016;
    ctx.fillStyle = "#ffdb88";
    for (let y=-74;y<74;y+=8) {
      const w = Math.sqrt(5476-y*y);
      ctx.fillRect(sun-w,148+y,w*2,6);
    }
    for (let layer=1;layer<=3;layer++) {
      const shift = offset*layer*.13;
      const start = Math.floor(shift/80);
      for (let i=start;i<start+W/80+2;i++) {
        const x=i*80-shift, y=265+layer*58+Math.sin(i*13+stage)*80;
        ctx.fillStyle=["","#293977","#192857","#0b1936"][layer];
        ctx.fillRect(x,y,78,H-y);
        ctx.fillStyle=stage%2 ? "#ffd66c66" : "#5ce4ff66";
        for(let j=0;j<7;j++) ctx.fillRect(x+9,y+j*16+8,12+(i*j)%43,3);
      }
    }
    // Each stage projects a different wireframe landmark onto the skyline.
    const shapes = [[1,1,1],[2,1,.2],[1,2,.45],[1.6,1,.7],[.35,2,.35],
      [2,.45,1],[1,1,.25],[.7,1.6,.25],[1.5,.6,.5],[.8,1.8,.8],[1,1,1],[1.8,1,.45]];
    const labels = ["START","ICSE","EEE","CRM","PLC","SIM","RTOS","AUDIO","QA","SQL","ML","PY"];
    const [sx,sy,sz] = shapes[stage];
    const angle = .48 + offset*.001;
    ctx.translate(W*.24,132);
    ctx.strokeStyle = "#75edff99";
    ctx.lineWidth = 1.6;
    for (let j=-2;j<=2;j++) {
      ctx.beginPath();
      for (let i=0;i<=4;i++) {
        const x = (i===1 || i===2 ? 42 : -42)*sx;
        const z = (i===2 || i===3 ? 42 : -42)*sz;
        const depth = z*Math.cos(angle)-x*Math.sin(angle);
        const scale = 360/(360-depth);
        ctx.lineTo((x*Math.cos(angle)+z*Math.sin(angle))*scale,(j*19*sy+depth*.27)*scale);
      }
      ctx.stroke();
    }
    ctx.fillStyle="#e1faff";
    ctx.font="bold 20px monospace";
    ctx.textAlign="center";
    ctx.fillText(labels[stage],0,7);
    ctx.restore();
  }

  function drawBlock(x, y, w, h, color = "#132342") {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#69efff";
    ctx.fillRect(x, y, w, 8);
    ctx.strokeStyle = "rgba(0,0,0,0.22)";
    ctx.lineWidth = 2;
    for (let i = x; i < x + w; i += 38) { ctx.strokeRect(i, y, 38, h); }
  }

  function drawMilestone(milestone) {
    const x = milestone.x - cameraX;
    ctx.fillStyle = "rgba(17, 24, 39, 0.88)";
    roundRect(x, 240, 238, 106, 16, true, false);
    ctx.strokeStyle = milestone.color;
    ctx.lineWidth = 3;
    roundRect(x, 240, 238, 106, 16, false, true);
    ctx.fillStyle = milestone.color;
    ctx.font = "800 18px Segoe UI";
    ctx.fillText(milestone.name, x + 16, 268);
    ctx.fillStyle = "#dfe9fb";
    ctx.font = "700 12px Segoe UI";
    ctx.fillText(milestone.period, x + 16, 288);
    wrapText(milestone.title, x + 16, 308, 200, 15);
    ctx.fillStyle = milestone.done ? "#45d48f" : "#f4c95d";
    ctx.beginPath();
    ctx.arc(x + 210, 264, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#081018";
    ctx.font = "900 12px Segoe UI";
    ctx.fillText(milestone.done ? "OK" : "GO", x + 201, 268);
  }

  function drawGem(gem) {
    if (gem.collected) { return; }
    const x = gem.x - cameraX;
    const palette = rewardPalettes[gem.palette];
    ctx.fillStyle = palette.fill;
    ctx.strokeStyle = palette.stroke;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, gem.y - gem.size);
    ctx.lineTo(x + gem.size, gem.y);
    ctx.lineTo(x, gem.y + gem.size);
    ctx.lineTo(x - gem.size, gem.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = palette.text;
    ctx.font = "900 9px Segoe UI";
    ctx.textAlign = "center";
    ctx.fillText(gem.label, x, gem.y + 3);
    ctx.textAlign = "left";
  }

  function drawEnemy(enemy) {
    if (!enemy.alive) { return; }
    const x = enemy.x - cameraX;
    ctx.fillStyle = "#ef4444";
    roundRect(x, enemy.y, enemy.w, enemy.h, 10, true, false);
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.arc(x + 14, enemy.y + 12, 4, 0, Math.PI * 2);
    ctx.arc(x + 32, enemy.y + 12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 14, enemy.y + 25);
    ctx.lineTo(x + 33, enemy.y + 23);
    ctx.stroke();
    ctx.fillStyle = "rgba(15,23,42,0.84)";
    ctx.font = "700 10px Segoe UI";
    ctx.fillText(enemy.name, x - 6, enemy.y - 8);
  }

  function drawSpike(spike) {
    const x = spike.x - cameraX;
    ctx.fillStyle = "#4b5563";
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x + i * 17, spike.y + spike.h);
      ctx.lineTo(x + i * 17 + 8.5, spike.y);
      ctx.lineTo(x + i * 17 + 17, spike.y + spike.h);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawPlayer() {
    const x = player.x - cameraX;
    const y = player.y;
    if (player.invincible > 0 && Math.floor(player.invincible / 6) % 2 === 0) { return; }

    const stride = reduced.matches ? 0 : player.onGround ?
      Math.sin(player.x*.13)*Math.min(7,Math.abs(player.vx)*2) : 7;
    ctx.fillStyle = "#1f2937";
    roundRect(x + 4 - stride, y + player.h - 8 - Math.max(0,stride), 16, 10, 4, true, false);
    roundRect(x + 26 + stride, y + player.h - 8 + Math.min(0,stride), 16, 10, 4, true, false);

    ctx.fillStyle = "#2563eb";
    roundRect(x + 8, y + 34, 30, 34, 8, true, false);
    ctx.fillStyle = "#f4c95d";
    ctx.fillRect(x + 15, y + 38, 14, 9);
    ctx.fillStyle = "#0f172a";
    ctx.font = "900 11px Segoe UI";
    ctx.fillText("PY", x + 14, y + 60);

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 46);
    ctx.lineTo(x - 2, y + 54 + stride);
    ctx.moveTo(x + 36, y + 46);
    ctx.lineTo(x + 48, y + 52 - stride);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(x + 22, y + 20, 21, 0, Math.PI * 2);
    ctx.clip();
    if (playerImage.complete && playerImage.naturalWidth) {
      ctx.filter = "saturate(1.2) contrast(1.08) brightness(1.03)";
      ctx.drawImage(playerImage, x + 1, y - 1, 42, 42);
      ctx.filter = "none";
    } else {
      ctx.fillStyle = "#f7c59f";
      ctx.fillRect(x + 1, y - 1, 42, 42);
      ctx.fillStyle = "#111827";
      ctx.font = "900 14px Segoe UI";
      ctx.fillText("ST", x + 13, y + 24);
    }
    ctx.restore();

    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + 22, y + 20, 21, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#f97316";
    ctx.beginPath();
    ctx.ellipse(x + 22, y + 3, 21, 10, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#fb923c";
    ctx.fillRect(x + 12, y - 4, 20, 9);
  }

  function drawFinish() {
    const x = world.width - 180 - cameraX;
    ctx.fillStyle = "#111827";
    ctx.fillRect(x, 240, 10, 320);
    for (let i = 0; i < 7; i += 1) {
      ctx.fillStyle = i % 2 ? "#fff" : "#111827";
      ctx.fillRect(x + 10, 240 + i * 22, 60, 22);
    }
    ctx.fillStyle = "#0f172a";
    roundRect(x - 86, 186, 194, 42, 12, true, false);
    ctx.fillStyle = "#67e8f9";
    ctx.font = "900 18px Segoe UI";
    ctx.fillText("PYNFINITY", x - 62, 214);
  }

  function render() {
    sky();
    platforms.forEach((platform) => drawBlock(platform.x - cameraX, platform.y, platform.w, platform.h));
    spikes.forEach(drawSpike);
    milestones.forEach(drawMilestone);
    gems.forEach(drawGem);
    enemies.forEach(drawEnemy);
    drawFinish();
    drawPlayer();
    if (shield) {
      ctx.save();
      ctx.strokeStyle = "#75faff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(player.x-cameraX+23,player.y+38,51,0,Math.PI*2);
      ctx.stroke();
      ctx.restore();
    }

    if (gameOver || won) {
      ctx.fillStyle = "rgba(15,23,42,0.72)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = won ? "#67e8f9" : "#fca5a5";
      ctx.font = "900 54px Georgia";
      ctx.textAlign = "center";
      ctx.fillText(won ? "Quest Complete" : "Game Over", W / 2, H / 2 - 18);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 19px Segoe UI";
      ctx.fillText(won ? "Return to the portfolio and continue the story." : "Restart and automate the blockers again.", W / 2, H / 2 + 22);
      ctx.textAlign = "left";
    }
  }

  function roundRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) { ctx.fill(); }
    if (stroke) { ctx.stroke(); }
  }

  function wrapText(text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    words.forEach((word, index) => {
      const test = `${line}${word} `;
      if (ctx.measureText(test).width > maxWidth && index > 0) {
        ctx.fillText(line, x, y);
        line = `${word} `;
        y += lineHeight;
      } else {
        line = test;
      }
    });
    ctx.fillText(line, x, y);
  }

  function setKeyState(code, isDown) {
    if (["ArrowLeft", "KeyA"].includes(code)) { keys.left = isDown; }
    if (["ArrowRight", "KeyD"].includes(code)) { keys.right = isDown; }
    if (["ArrowUp", "KeyW", "Space"].includes(code)) { keys.jump = isDown; }
  }

  document.addEventListener("keydown", (event) => {
    if (event.code === "Space" && event.target.tagName === "BUTTON" && event.target.matches(":focus-visible")) return;
    if (["ArrowLeft","ArrowRight"].includes(event.code)) event.preventDefault();
    setKeyState(event.code, true);
    if (["ArrowUp", "KeyW", "Space"].includes(event.code)) { event.preventDefault(); }
  });
  document.addEventListener("keyup", (event) => { setKeyState(event.code, false); });

  document.querySelectorAll("[data-key]").forEach((button) => {
    const applyState = (isDown) => {
      const key = button.getAttribute("data-key");
      if (key === "left") { keys.left = isDown; }
      if (key === "right") { keys.right = isDown; }
      if (key === "jump") { keys.jump = isDown; }
    };

    ["touchstart", "mousedown"].forEach((eventName) => {
      button.addEventListener(eventName, (event) => {
        event.preventDefault();
        applyState(true);
      });
    });

    ["touchend", "touchcancel", "mouseup", "mouseleave"].forEach((eventName) => {
      button.addEventListener(eventName, () => applyState(false));
    });
  });

  restartBtn.addEventListener("click", reset);

  let previous = 0, lag = 0;
  function loop(now = 0) {
    lag += Math.min(80, now-previous);
    previous = now;
    while (lag >= 1000/60) {
      if (!paused) physics();
      lag -= 1000/60;
    }
    if (!paused) render();
    requestAnimationFrame(loop);
  }

  renderMetaPanels();
  reset();
  loop();
})();

