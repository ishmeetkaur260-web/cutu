// Pip's Little Corner: small interactions for the sample site.
document.getElementById('year').textContent = new Date().getFullYear();

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.querySelector('span').textContent = dark ? 'Day mode' : 'Night mode';
  themeToggle.firstChild.textContent = dark ? '☀ ' : '☾ ';
});

const guide = document.getElementById('pipGuide');
const sectionNotes = new Map([
  ['top', 'Welcome to my cozy corner. Start here and take a big, soft breath!'],
  ['features', 'This is our tiny tour. Each card has one small thing you can try.'],
  ['contact', 'Here’s the note spot! Write whatever you like; this demo keeps it on this page.']
]);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) {
      guide.innerHTML = `${sectionNotes.get(visible.target.id)} <span>♡</span>`;
    }
  }, { threshold: [0.2, 0.5] });
  document.querySelectorAll('#top, #features, #contact')
    .forEach((section) => observer.observe(section));
}

document.querySelectorAll('[data-mood]').forEach((button) => {
  button.addEventListener('click', () => {
    const replies = {
      good: 'Yay, I’m glad! I hope that good feeling sticks around. Want to tell me a tiny win?',
      meh: 'That’s okay too. You don’t have to turn the day around. Let’s just take one breath together. ♡',
      hug: 'Oh, friend. Sending you the coziest bunny hug. You don’t have to explain a thing. 🫂'
    };
    guide.textContent = replies[button.dataset.mood];
  });
});

document.getElementById('noteForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  document.getElementById('formStatus').textContent =
    `Pip’s ears perked right up, ${name}! Thanks for sharing a little with me. ♡`;
  guide.textContent = `Thank you for sharing, ${name}. I’m glad you stopped by. ♡`;
  event.currentTarget.reset();
});
