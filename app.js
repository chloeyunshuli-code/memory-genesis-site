function splitTextIntoWords(el) {
  if (el.dataset.splitDone === '1') return;
  if (el.children.length > 0) return;

  const text = el.textContent.replace(/\s+/g, ' ').trim();
  if (!text) return;

  el.textContent = '';
  el.classList.add('text-pop');
  el.dataset.splitDone = '1';

  const words = text.split(' ');
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.style.setProperty('--word-delay', `${index * 28}ms`);
    span.textContent = word;
    el.appendChild(span);
    if (index < words.length - 1) {
      el.appendChild(document.createTextNode(' '));
    }
  });
}

const wordRevealTargets = [
  ...document.querySelectorAll('.panel .eyebrow'),
  ...document.querySelectorAll('.panel .org-kicker'),
  ...document.querySelectorAll('.panel h2'),
  ...document.querySelectorAll('.panel h3'),
  ...document.querySelectorAll('.panel .lead-sm'),
  ...document.querySelectorAll('.panel .chip p'),
  ...document.querySelectorAll('.panel .chip strong'),
  ...document.querySelectorAll('.panel .timeline-item p'),
  ...document.querySelectorAll('.panel .timeline-item strong'),
  ...document.querySelectorAll('.panel details summary'),
  ...document.querySelectorAll('.panel details p'),
];
wordRevealTargets.forEach(splitTextIntoWords);

const reveals = [...document.querySelectorAll('.reveal')];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
reveals.forEach((el) => observer.observe(el));

const bar = document.getElementById('scrollBar');
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
  bar.style.width = `${progress}%`;
});
