const countdownEl = document.getElementById('countdown');
const eventDate = new Date('2026-04-04T09:00:00-07:00').getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, eventDate - now);
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  countdownEl.textContent = `${d}d ${h}h ${m}m`;
}

updateCountdown();
setInterval(updateCountdown, 30000);

const judgeTrack = document.getElementById('judgeTrack');
document.getElementById('prevJudge').addEventListener('click', () => {
  judgeTrack.scrollBy({ left: -280, behavior: 'smooth' });
});
document.getElementById('nextJudge').addEventListener('click', () => {
  judgeTrack.scrollBy({ left: 280, behavior: 'smooth' });
});

const stepsHost = document.getElementById('steps');
const stepNodes = [...document.querySelectorAll('.step')];
const form = document.getElementById('signupForm');
const prevBtn = document.getElementById('prevStep');
const nextBtn = document.getElementById('nextStep');
const submitBtn = document.getElementById('submitBtn');
const success = document.getElementById('successMessage');
let step = 1;

for (let i = 1; i <= stepNodes.length; i += 1) {
  const marker = document.createElement('span');
  marker.dataset.stepMarker = String(i);
  stepsHost.appendChild(marker);
}

function validateCurrentStep() {
  const active = form.querySelector(`.step[data-step="${step}"]`);
  const fields = [...active.querySelectorAll('input,select,textarea')];
  for (const field of fields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return false;
    }
  }
  return true;
}

function drawFormState() {
  stepNodes.forEach((node) => {
    node.classList.toggle('visible', Number(node.dataset.step) === step);
  });

  [...stepsHost.children].forEach((node, idx) => {
    node.classList.toggle('current', idx + 1 <= step);
  });

  prevBtn.style.display = step === 1 ? 'none' : 'inline-flex';
  nextBtn.style.display = step === stepNodes.length ? 'none' : 'inline-flex';
  submitBtn.style.display = step === stepNodes.length ? 'inline-flex' : 'none';
}

prevBtn.addEventListener('click', () => {
  step = Math.max(1, step - 1);
  drawFormState();
});

nextBtn.addEventListener('click', () => {
  if (!validateCurrentStep()) return;
  step = Math.min(stepNodes.length, step + 1);
  drawFormState();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validateCurrentStep()) return;

  const payload = Object.fromEntries(new FormData(form).entries());
  const id = `BFH-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  localStorage.setItem(
    'betaFundHackSignup',
    JSON.stringify({
      ...payload,
      id,
      submittedAt: new Date().toISOString(),
    })
  );

  success.textContent = `Application submitted. ID: ${id} (Demo mode).`;
  form.reset();
  step = 1;
  drawFormState();
});

drawFormState();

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
