const cube = document.querySelector('.cube');
const scene = document.querySelector('.scene');

let rotationX = -20;
let rotationY = 20;

// Start at center
let posX = window.innerWidth / 2 - 100;
let posY = window.innerHeight / 2 - 100;

let lastX = 0;
let lastY = 0;
let isDragging = false;

function updateTransform() {
  cube.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
  scene.style.transform = `translate(${posX}px, ${posY}px)`;
}

// Initial transform
updateTransform();

cube.addEventListener('pointerdown', (e) => {
  isDragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
  cube.style.cursor = 'grabbing';
});

document.addEventListener('pointerup', () => {
  isDragging = false;
  cube.style.cursor = 'grab';
});

document.addEventListener('pointermove', (e) => {
  if (!isDragging) return;

  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;

  rotationY += dx * 0.3;
  rotationX -= dy * 0.3;
  rotationX = Math.max(-90, Math.min(90, rotationX));

  posX += dx * 0.3;  // increase multiplier to see noticeable movement
  posY += dy * 0.3;

  // Clamp within window
  posX = Math.max(0, Math.min(posX, window.innerWidth - 200));
  posY = Math.max(0, Math.min(posY, window.innerHeight - 200));

  updateTransform();

  lastX = e.clientX;
  lastY = e.clientY;
});

