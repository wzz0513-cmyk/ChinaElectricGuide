/* ==========================================================================
   China Electric Sourcing Guide — Interactive Behavior
   ========================================================================== */

(() => {
  'use strict';

  // 1. Dynamic copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky header elevation on scroll
  const header = document.querySelector('.site-header');
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // 3. Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });
  }

  // 4. Scroll-reveal animations with safe fallback
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 5. Active desktop nav highlight while scrolling
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    observedSections.forEach((section) => navObserver.observe(section));
  }

  // 6. Product category quick-inquiry pre-fill
  const productInput = document.getElementById('field-product');
  document.querySelectorAll('[data-prefill-product]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const category = trigger.getAttribute('data-prefill-product');
      if (productInput && category) {
        productInput.value = category;
        setTimeout(() => productInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  // 7. AJAX Contact Form (Web3Forms) with graceful direct-email fallback
  const form = document.getElementById('inquiry');
  const statusEl = document.getElementById('status');
  const submitBtn = document.getElementById('submit-btn');

  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const accessKeyInput = form.querySelector('input[name="access_key"]');
      const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '';
      const contactEmail = form.getAttribute('data-fallback-email') || 'info@chinaelectricguide.com';

      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const service = String(formData.get('service') || '').trim();
      const product = String(formData.get('product') || '').trim();
      const message = String(formData.get('message') || '').trim();

      const buildMailtoLink = () => {
        const subject = encodeURIComponent(
          `Sourcing Inquiry${product ? ` — ${product}` : ''} (${name || 'Website Visitor'})`
        );
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nService: ${service}\nProduct / Project: ${product}\n\nRequirements:\n${message}`
        );
        return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      };

      // If Web3Forms key is not yet configured, open a clean mailto fallback rather than failing
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        statusEl.className = 'form-status is-success';
        statusEl.innerHTML =
          `Your inquiry draft is ready. <a href="${buildMailtoLink()}">Click here to send via your email client</a>, or reach out directly via WhatsApp on the left.`;
        window.location.href = buildMailtoLink();
        return;
      }

      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending inquiry…</span><span>···</span>';
      statusEl.className = 'form-status';
      statusEl.textContent = 'Submitting your brief securely…';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });

        const result = await response.json();

        if (response.ok && result.success) {
          form.reset();
          statusEl.className = 'form-status is-success';
          statusEl.textContent =
            'Thank you — your sourcing brief has been received. I will review the details and reply directly, typically within 12 hours.';
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (_err) {
        statusEl.className = 'form-status is-error';
        statusEl.innerHTML =
          `Direct form delivery could not be completed right now. Please <a href="${buildMailtoLink()}">send your brief via email</a> or message on WhatsApp instead.`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    });
  }
})();
