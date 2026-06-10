function showFireworks() {
  document.getElementById('card-screen').style.display = 'none';
  const fs = document.getElementById('fireworks-screen');
  fs.style.display = 'block';
  startFireworks();
}

function startFireworks() {
  const canvas = document.getElementById('fw-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  const hearts = [];

  const COLORS = [
    '#ff6eb4','#ff3d7f','#ffb3cc','#ff69b4',
    '#ffd700','#ff4500','#00cfff','#a855f7',
    '#ff8c00','#39ff14','#fff'
  ];

  class Particle {
    constructor(x, y, color) {
      this.x = x; this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = 0.012 + Math.random() * 0.018;
      this.radius = 2 + Math.random() * 3;
      this.gravity = 0.07;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= 0.98;
      this.alpha -= this.decay;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  class Heart {
    constructor(x, y, color) {
      this.x = x; this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 1;
      this.alpha = 1;
      this.decay = 0.008 + Math.random() * 0.012;
      this.size = 10 + Math.random() * 14;
      this.gravity = 0.05;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= 0.98;
      this.alpha -= this.decay;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.font = this.size + 'px serif';
      ctx.textAlign = 'center';
      ctx.fillText('♥', this.x, this.y);
      ctx.restore();
    }
  }

  function explode(x, y) {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const count = 60 + Math.floor(Math.random() * 50);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(x, y, color));
    }
    for (let i = 0; i < 8; i++) {
      hearts.push(new Heart(x, y, COLORS[Math.floor(Math.random() * COLORS.length)]));
    }
  }

  function launchRocket() {
    const x = canvas.width * (0.15 + Math.random() * 0.7);
    const y = canvas.height * (0.15 + Math.random() * 0.55);
    explode(x, y);
  }

  let frameCount = 0;
  let interval = 55;

  function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = 'rgba(10,0,21,0.22)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    frameCount++;
    if (frameCount % interval === 0) {
      launchRocket();
      if (frameCount % (interval * 3) === 0) launchRocket();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
    for (let i = hearts.length - 1; i >= 0; i--) {
      hearts[i].update();
      hearts[i].draw();
      if (hearts[i].alpha <= 0) hearts.splice(i, 1);
    }
  }

  for (let i = 0; i < 5; i++) setTimeout(launchRocket, i * 300);
  animate();
}
