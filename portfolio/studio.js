(() => {
  const el = id => document.getElementById(id);
  const root = document.documentElement;
  el('theme').onclick = () => {
    el('theme').textContent = root.classList.toggle('light') ? 'Dark' : 'Light';
    draw();
  };

  // Project a trefoil, sorting cross sections from back to front.
  const canvas = el('loopArt'), ctx = canvas.getContext('2d');
  const {sin, cos, PI} = Math;
  let phase = 0, tilt = 0, visible = false, frame, last = 0;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw() {
    ctx.clearRect(0,0,900,900);
    ctx.strokeStyle = '#639de640';
    for (let r of [335,399,407]) {
      ctx.beginPath();
      ctx.arc(450,450,r,0,2*PI);
      ctx.stroke();
    }
    const points = [];
    const a = .32 + tilt + sin(phase)*.23;
    for(let i=0;i<420;i++){
      const t = i*PI/210, u = 2*t + .25;
      const r = 222 + 94*cos(3*t);
      const x = r*sin(u), y = -r*cos(u), z = 130*sin(3*t);
      points.push({x,y:y*cos(a)-z*sin(a),z:y*sin(a)+z*cos(a),t,i});
    }
    for(const p of points.sort((a,b)=>a.z-b.z)){
      const k = 1180/(1180-p.z);
      const x = 450+p.x*k, y = 450+p.y*k, r = 51*k;
      const gold = sin(3*p.t-phase) > .72;
      const gradient = ctx.createRadialGradient(x-r*.36,y-r*.4,0,x,y,r);
      gradient.addColorStop(0,gold?'#fffbd4':'#c5ffff');
      gradient.addColorStop(.58,gold?'#ffca48':'#28caff');
      gradient.addColorStop(1,gold?'#a84d13':'#173abe');
      ctx.beginPath();
      ctx.arc(x,y,r,0,2*PI);
      ctx.fillStyle=gradient;
      ctx.fill();
      ctx.strokeStyle=p.i%4?'#08182c44':'#ffffffaa';
      ctx.stroke();
    }
    ctx.font='bold 22px monospace';
    ['PYTHON','PYTEST','SQL','CI/CD'].forEach((name,i)=>{
      const t = i*PI/2+.63+phase*.06;
      const x=450+365*cos(t), y=450+365*sin(t);
      ctx.fillStyle='#101d34';
      ctx.fillRect(x-54,y-22,108,44);
      ctx.fillStyle='#f2f7ff';
      ctx.textAlign='center';
      ctx.fillText(name,x,y+7);
    });
  }
  function tick(now){
    if(now-last>32){
      phase+=Math.min(60,now-last)*.00055;
      last=now;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    el('motion').textContent=paused?'Play motion':'Pause motion';
    if(visible && !paused && !document.hidden) frame=requestAnimationFrame(tick);
  }
  canvas.onpointermove=e=>{if(!paused) tilt=(e.offsetX/canvas.clientWidth-.5)*.85};
  el('motion').onclick=()=>{paused=!paused;sync()};
  document.addEventListener('visibilitychange',sync);
  draw();
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);

  const examples=[
    ['page.goto("/login")','page.fill("#user", "Santosh")','page.click("#login")','assert title == "Dashboard"','Dashboard','Access denied'],
    ['client = TestClient(app)','r = client.get("/jobs/42")','assert r.status_code == 200','assert r.json()["state"] == "done"','done','pending'],
    ['db = connect_fixture()','sql = "SELECT COUNT(*) FROM jobs"','count = db.execute(sql).fetchone()[0]','assert count == 42','42','41']
  ];
  const select=el('scenario'), run=el('run'), fault=el('fault');
  select.onchange=()=>{
    el('code').textContent=examples[select.selectedIndex].slice(0,4).join('\n');
    el('output').textContent='Ready · synthetic data';
    el('sample').textContent='';
  };
  select.onchange();
  run.onclick=async()=>{
    const steps=examples[select.selectedIndex];
    run.disabled=select.disabled=fault.disabled=true;
    el('output').textContent='';
    el('sample').textContent='';
    for(let i=0;i<4;i++){
      await new Promise(resolve=>setTimeout(resolve,350));
      const failed=i===3 && fault.checked;
      el('output').textContent+=(failed?'FAIL':'PASS')+'  '+steps[i]+'\n';
    }
    el('sample').textContent=fault.checked?'AssertionError · Expected '+steps[4]+', received '+steps[5]:'4 checks passed · '+steps[4];
    run.disabled=select.disabled=fault.disabled=false;
  };
  const terminal=el('terminal');
  el('cmd').onclick=()=>terminal.showModal();
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();terminal.showModal()}
  });
  el('promptForm').onsubmit=e=>{
    e.preventDefault();
    const cmd=el('command').value.trim().toLowerCase();
    if(['skills','projects','quest','lab','contact'].includes(cmd)){
      terminal.close();
      location.hash=cmd;
    }else el('reply').textContent=cmd==='whoami'?'Santosh TVK · Senior Python Automation Engineer':'Choose one of the commands above.';
    el('command').value='';
  };
})();
