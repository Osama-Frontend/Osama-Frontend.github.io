/* ============ Theme Toggle ============ */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
html.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = next;
  localStorage.setItem('theme', next);
});

/* ============ Active Nav Link ============ */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__link').forEach(link => {
  const linkPage = link.getAttribute('href').split('/').pop();
  if (linkPage === currentPage) link.classList.add('active');
});

/* ============ Mobile Nav ============ */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ============ Scroll Reveal ============ */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

/* ============ Footer Year ============ */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============ Contact Form (contact.html only) ============
   Sends via EmailJS. Fill in the 3 values below from your EmailJS dashboard
   (https://www.emailjs.com → Account → General for the Public Key,
   Email Services for the Service ID, Email Templates for the Template ID). */
const EMAILJS_CONFIG = {
  serviceId: 'service_cuivfdc',
  templateId: 'template_uaebd0d',
  publicKey: 'lb00o54Tb7nvSwYu0'
};

const emailJsReady = Object.values(EMAILJS_CONFIG).every(v => v && !v.startsWith('YOUR_'));

const form = document.getElementById('contactForm');

if (form) {
  const status = document.getElementById('formStatus');

  const validators = {
    name: value => value.trim().length >= 2 || 'Please enter your name.',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Please enter a valid email address.',
    message: value => value.trim().length >= 10 || 'Message should be at least 10 characters.'
  };

  function setFieldState(input, message) {
    const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);
    input.classList.toggle('invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  }

  Object.keys(validators).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener('input', () => {
      const result = validators[id](input.value);
      setFieldState(input, result === true ? '' : result);
    });
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    status.textContent = '';
    status.className = 'form-status';

    let valid = true;
    Object.keys(validators).forEach(id => {
      const result = validators[id](document.getElementById(id).value);
      if (result !== true) {
        setFieldState(document.getElementById(id), result);
        valid = false;
      } else {
        setFieldState(document.getElementById(id), '');
      }
    });

    if (!valid) {
      status.textContent = 'Please fix the highlighted fields.';
      status.classList.add('error');
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const button = form.querySelector('button[type="submit"]');

    async function sendViaEmailJs() {
      const response = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          name: data.name,
          email: data.email,
          message: data.message
        },
        EMAILJS_CONFIG.publicKey
      );
      return response.status === 200;
    }

    function sendViaMailto() {
      const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:osama.frontend.dev@gmail.com?subject=${subject}&body=${body}`;
    }

    if (!emailJsReady) {
      // EmailJS not configured yet — fall back to the visitor's mail client.
      sendViaMailto();
      status.textContent = 'Opening your email client…';
      status.classList.add('success');
      form.reset();
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      await sendViaEmailJs();
      status.textContent = 'Message sent! I\'ll get back to you soon.';
      status.classList.add('success');
      form.reset();
    } catch (err) {
      console.error('EmailJS failed:', err);
      status.textContent = 'Something went wrong. Please try again or email me directly.';
      status.classList.add('error');
    } finally {
      button.disabled = false;
      button.textContent = 'Send Message';
    }
  });
}
