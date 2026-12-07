document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn) {
    menuBtn.addEventListener('click', function() {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });
  }

  // Dark Mode - saves choice
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark');
      themeBtn.textContent = 'Light Mode';
    }
    themeBtn.addEventListener('click', function() {
      const isDark = document.body.classList.toggle('dark');
      this.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // Project Filter - only on projects.html
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
      });
    });
  });

  // Form Validation - only on contact.html
  const form = document.getElementById('contactForm');
  if (form) {
    const formMessage = document.getElementById('formMessage');
    function showError(id, msg) {
      document.getElementById(id + 'Error').textContent = msg;
      document.getElementById(id).classList.add('invalid');
    }
    function clearError(id) {
      document.getElementById(id + 'Error').textContent = '';
      document.getElementById(id).classList.remove('invalid');
    }
    ['fullName', 'email', 'phone', 'message'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => clearError(id));
    });
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      let valid = true;
      const name = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const msg = document.getElementById('message').value.trim();
      if (name === '') { showError('fullName', 'Please enter your full name.'); valid = false; }
      if (email === '') { showError('email', 'Please enter your email address.'); valid = false; }
      else if (!email.includes('@') || !email.includes('.')) { showError('email', 'Please enter a valid email (must contain @).'); valid = false; }
      if (phone === '') { showError('phone', 'Please enter your phone number.'); valid = false; }
      if (msg === '') { showError('message', 'Please enter a message.'); valid = false; }
      if (!valid) { formMessage.textContent = 'Please fix the errors above.'; return; }
      formMessage.textContent = `Thanks, ${name}! Your message was sent.`;
      formMessage.className = 'success';
      form.reset();
    });
  }

  // fetch() API - only on projects.html
  const tipBtn = document.getElementById('tipBtn');
  if (tipBtn) {
    tipBtn.addEventListener('click', function() {
      const out = document.getElementById('apiResult');
      out.textContent = 'Loading...';
      fetch('https://official-joke-api.appspot.com/random_joke')
        .then(r => { if (!r.ok) throw new Error('Bad response'); return r.json(); })
        .then(d => { out.textContent = `${d.setup} — ${d.punchline}`; })
        .catch(() => { out.textContent = 'Could not load tip. Please try again.'; });
    });
  }
});