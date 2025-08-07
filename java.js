<script>
const card = document.querySelector('.card');
const scene = document.querySelector('.scene');

scene.addEventListener('mousemove', (e) => {
  const x = e.offsetX;
  const y = e.offsetY;
  const centerX = scene.offsetWidth / 2;
  const centerY = scene.offsetHeight / 2;

  const rotateX = -(y - centerY) / 15;
  const rotateY = (x - centerX) / 15;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

scene.addEventListener('mouseleave', () => {
  card.style.transform = `rotateX(0deg) rotateY(0deg)`;
});
</script>
