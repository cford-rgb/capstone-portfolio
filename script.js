// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Dark mode
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = 'Light Mode';
  }
}

// Project filters
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
    });
  });
});

// Contact form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const check = (id, errId, test, msg) => {
      const input = document.getElementById(id);
      const err = document.getElementById(errId);
      if (!test(input.value.trim())) {
        err.textContent = msg;
        input.classList.add('invalid');
        valid = false;
      } else {
        err.textContent = '';
        input.classList.remove('invalid');
      }
    };
    check('fullName', 'fullNameError', v => v.length >= 2, 'Please enter your full name.');
    check('email', 'emailError', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.');
    check('phone', 'phoneError', v => /^[0-9\s\-()+]{7,}$/.test(v), 'Please enter a valid phone number.');
    check('topic', 'topicError', v => v !== '', 'Please choose a topic.');
    check('message', 'messageError', v => v.length >= 10, 'Please enter a message of at least 10 characters.');
    const msgBox = document.getElementById('formMessage');
    if (valid) {
      msgBox.textContent = 'Thank you! Your message was received. I will get back to you within 1 business day.';
      msgBox.className = 'success';
      form.reset();
    } else {
      msgBox.textContent = '';
      msgBox.className = '';
    }
  });
}

// API tip button
const tipBtn = document.getElementById('tipBtn');
const apiResult = document.getElementById('apiResult');
if (tipBtn && apiResult) {
  tipBtn.addEventListener('click', async () => {
    apiResult.textContent = 'Loading...';
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
      const data = await res.json();
      apiResult.innerHTML = '<strong>Forensics Principle:</strong> Document everything. ' + data.title + ' — Always preserve the original, work from a verified copy, and log every step for chain of custody.';
    } catch {
      apiResult.textContent = 'Forensics Principle: Document everything. Always preserve the original, work from a verified copy, and log every step for chain of custody.';
    }
  });
}