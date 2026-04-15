function safeQuery(selector) {
  try { return document.querySelector(selector); } catch(e) { return null; }
}

// Smooth scroll behavior
function smoothScroll(target) {
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Initialize on page load
window.addEventListener("load", () => {
  // Add show class to hero on index page
  const hero = document.getElementById("hero");
  if (hero) {
    hero.classList.add("show");
  }

  // Smooth scroll for navigation anchors and buttons with data-scroll
  document.querySelectorAll('a[href^="#"], button[data-scroll]').forEach(el => {
    el.addEventListener('click', (e) => {
      const targetSelector = el.getAttribute('href') || el.dataset.scroll;
      if (!targetSelector || !targetSelector.startsWith('#')) return;
      const target = safeQuery(targetSelector);
      if (target) {
        e.preventDefault();
        smoothScroll(target);
        history.pushState(null, '', targetSelector);
      }
    });
  });

  // Contact form handling
  initContactForm();
});

// Contact form initialization and validation
function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Reset status
    status.textContent = '';
    status.style.color = '#9ca3af';

    // Get form values
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Validation
    if (!name || !email || !message) {
      status.textContent = '❌ Please complete all fields before sending.';
      status.style.color = '#f97316';
      return;
    }

    // Email validation
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      status.textContent = '❌ Please enter a valid email address.';
      status.style.color = '#f97316';
      return;
    }

    // Name validation (basic)
    if (name.length < 2) {
      status.textContent = '❌ Please enter a valid name.';
      status.style.color = '#f97316';
      return;
    }

    // Disable submit button while processing
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;

    // Simulate sending
    status.textContent = '⏳ Sending message...';
    status.style.color = '#3b82f6';

    setTimeout(() => {
      status.textContent = '✅ Thanks for reaching out! I\'ll respond within 24 hours.';
      status.style.color = '#22c55e';
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;

      // Clear success message after 5 seconds
      setTimeout(() => {
        status.textContent = '';
      }, 5000);
    }, 1000);
  });

  // Clear error messages on input
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('focus', () => {
      status.textContent = '';
      status.style.color = '#9ca3af';
    });
  });
}

// Add active state to current navigation link
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.href.includes(currentPage) || 
        (currentPage === '' && link.href.includes('index.html'))) {
      link.style.color = '#22c55e';
      link.style.fontWeight = '700';
    }
  });
});
