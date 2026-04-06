(function () {
  const canvas = document.createElement('canvas');
  canvas.id = 'bg';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  let W, H, stars = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function mkStars() {
    stars = [];
    const n = Math.floor(W * H / 4000);
    for (let i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.7 + 0.15,
        speed: Math.random() * 0.3 + 0.05,
        dir: Math.random() > 0.5 ? 1 : -1
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      // vert foncé
      ctx.fillStyle = `rgba(10, 100, 10, ${s.a})`;
      ctx.shadowBlur = 5;
      ctx.shadowColor = `rgba(20, 160, 20, ${s.a * 0.6})`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function tick() {
    for (const s of stars) {
      s.a += s.speed * 0.007 * s.dir;
      if (s.a > 0.9 || s.a < 0.1) s.dir *= -1;
    }
    draw();
    requestAnimationFrame(tick);
  }

  resize();
  mkStars();
  tick();
  window.addEventListener('resize', () => { resize(); mkStars(); });
})();
