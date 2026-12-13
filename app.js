document.getElementById('year').textContent = new Date().getFullYear();
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  themeToggle.setAttribute('aria-pressed', String(dark));
});
document.getElementById('noteForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  document.getElementById('formStatus').textContent = `Thanks, ${name}! Your note is ready (demo only).`;
  event.currentTarget.reset();
});
