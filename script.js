document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('mouseenter', () => element.style.transitionDuration = '.16s');
});

const canvas = document.createElement('canvas');
canvas.className = 'heart-burst-canvas';
canvas.setAttribute('aria-hidden', 'true');
document.body.appendChild(canvas);
const context = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function heartPath(size) {
  context.beginPath();
  context.moveTo(0, size * 0.3);
  context.bezierCurveTo(0, -size * 0.25, -size, -size * 0.25, -size, size * 0.25);
  context.bezierCurveTo(-size, size * 0.75, 0, size * 0.95, 0, size);
  context.bezierCurveTo(0, size * 0.95, size, size * 0.75, size, size * 0.25);
  context.bezierCurveTo(size, -size * 0.25, 0, -size * 0.25, 0, size * 0.3);
  context.closePath();
}

function burst(x, y, count = 28) {
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
    const speed = 1.8 + Math.random() * 4.6;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 1.3,
      size: 3 + Math.random() * 5, life: 1,
      decay: 0.012 + Math.random() * 0.012,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.12,
      color: ['#b94f67', '#d68a98', '#7f3447', '#f4b0bd'][Math.floor(Math.random() * 4)]
    });
  }
}

function animate() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((particle) => particle.life > 0);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.06;
    particle.vx *= 0.99;
    particle.life -= particle.decay;
    particle.rotation += particle.spin;
    context.save();
    context.translate(particle.x, particle.y);
    context.rotate(particle.rotation);
    context.globalAlpha = Math.max(particle.life, 0);
    context.fillStyle = particle.color;
    heartPath(particle.size);
    context.fill();
    context.restore();
  });
  requestAnimationFrame(animate);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
burst(window.innerWidth / 2, window.innerHeight * 0.44, 34);
document.addEventListener('click', (event) => burst(event.clientX, event.clientY, 24));
animate();

const forgiveButton = document.getElementById('forgiveButton');
if (forgiveButton) {
  forgiveButton.addEventListener('click', () => {
    document.getElementById('hiddenMessage').classList.add('show');
    forgiveButton.innerHTML = 'Hug received <span>♥</span>';
    const rect = forgiveButton.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 54);
  });
}
