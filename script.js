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

  // 7. AJAX Contact Form (FormSubmit — pure-form spam-free inquiry handling)
  const form = document.getElementById('inquiry');
  const statusEl = document.getElementById('status');
  const submitBtn = document.getElementById('submit-btn');

  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const endpoint =
        form.getAttribute('data-ajax-endpoint') || form.getAttribute('action');
      const formData = new FormData(form);
      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending inquiry…</span><span>···</span>';
      statusEl.className = 'form-status';
      statusEl.textContent = 'Submitting your brief securely…';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });

        const result = await response.json();
        const isSuccess =
          response.ok && (result.success === true || result.success === 'true');

        if (isSuccess) {
          form.reset();
          statusEl.className = 'form-status is-success';
          statusEl.textContent =
            'Thank you — your brief has been received. John will review your requirements and reply directly via email or WhatsApp (if provided), typically within 12 hours.';
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (err) {
        statusEl.className = 'form-status is-error';
        const msg = err && err.message ? String(err.message) : '';
        if (/activat/i.test(msg)) {
          statusEl.textContent =
            'Form activation email has been sent to the site owner inbox. Once activated, submissions will deliver automatically.';
        } else {
          statusEl.textContent =
            'Your message could not be delivered right now due to a network interruption. Your text is still saved above — please check your connection and try sending again.';
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    });
  }
})();
