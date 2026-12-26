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

  // 7. AJAX Contact Form (Private Cloudflare Worker — spam-free direct email delivery)
  const form = document.getElementById('inquiry');
  const statusEl = document.getElementById('status');
  const submitBtn = document.getElementById('submit-btn');

  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const endpoint =
        form.getAttribute('data-ajax-endpoint') || form.getAttribute('action');
      const formData = new FormData(form);
      const payload = {};
      formData.forEach((value, key) => {
        payload[key] = typeof value === 'string' ? value : '';
      });

      const originalLabel = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending inquiry…</span><span>···</span>';
      statusEl.className = 'form-status';
      statusEl.textContent = 'Submitting your brief securely…';

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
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
      } catch (_err) {
        statusEl.className = 'form-status is-error';
        statusEl.textContent =
          'Your message could not be delivered right now due to a network interruption. Your text is still saved above — please check your connection and try sending again.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    });
  }

  // 8. Guides Metadata Rendering (Homepage Smart Selection & /guides/ Directory Filter)
  const guidesData = Array.isArray(window.GUIDES_DATA) ? window.GUIDES_DATA : [];
  const guidesCategories = Array.isArray(window.GUIDES_CATEGORIES)
    ? window.GUIDES_CATEGORIES
    : [];

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const formatPubDate = (isoDate) => {
    const parsed = Date.parse(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(parsed)) return isoDate || '';
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(parsed));
  };

  const sortGuidesByDateDesc = (list) =>
    list
      .map((item, idx) => ({ ...item, _idx: idx }))
      .sort((a, b) => {
        const diff = Date.parse(b.pubDate) - Date.parse(a.pubDate);
        return diff !== 0 ? diff : a._idx - b._idx;
      });

  const selectHomepageGuides = (list) => {
    const byDateDesc = sortGuidesByDateDesc(list);
    const selected = [];
    const usedSlugs = new Set();

    // 1) Latest 2 articles by pubDate desc -> "Latest"
    byDateDesc.slice(0, 2).forEach((item) => {
      selected.push({ ...item, highlightTag: 'Latest' });
      usedSlugs.add(item.slug);
    });

    // 2) From remaining articles, take up to 4 with views > 0 sorted by views desc -> "Most Read"
    const popular = byDateDesc
      .filter((item) => !usedSlugs.has(item.slug) && (item.views || 0) > 0)
      .sort((a, b) => {
        const viewDiff = (b.views || 0) - (a.views || 0);
        if (viewDiff !== 0) return viewDiff;
        const dateDiff = Date.parse(b.pubDate) - Date.parse(a.pubDate);
        return dateDiff !== 0 ? dateDiff : a._idx - b._idx;
      })
      .slice(0, 4);

    popular.forEach((item) => {
      selected.push({ ...item, highlightTag: 'Most Read' });
      usedSlugs.add(item.slug);
    });

    // 3) Backfill to 3-4 articles (target 4) by pubDate desc without duplicates
    const minTarget = Math.min(4, byDateDesc.length);
    if (selected.length < minTarget) {
      for (const item of byDateDesc) {
        if (selected.length >= minTarget) break;
        if (usedSlugs.has(item.slug)) continue;
        selected.push({ ...item, highlightTag: '' });
        usedSlugs.add(item.slug);
      }
    }

    return selected;
  };

  const renderGuideCardHtml = (item, showBadge, assetPrefix) => {
    let badgeHtml = '';
    if (showBadge && item.highlightTag === 'Latest') {
      badgeHtml = '<span class="guide-badge guide-badge-latest">Latest</span>';
    } else if (showBadge && item.highlightTag === 'Most Read') {
      badgeHtml = '<span class="guide-badge guide-badge-popular">Most Read</span>';
    }

    const prefix = assetPrefix || '';
    const mediaHtml = item.image
      ? `
        <a href="${escapeHtml(item.url)}" class="guide-compact-media" aria-label="Read ${escapeHtml(
          item.title
        )}">
          <img
            src="${escapeHtml(prefix + item.image)}"
            alt="${escapeHtml(item.imageAlt || item.title)}"
            loading="lazy"
          >
        </a>
      `
      : '';

    return `
      <article class="guide-compact-card">
        ${mediaHtml}
        <div class="guide-compact-body">
          <div class="guide-compact-top">
            <div class="guide-compact-tags">
              ${badgeHtml}
              <span class="guide-category-pill">${escapeHtml(item.category)}</span>
            </div>
            <time class="guide-compact-date" datetime="${escapeHtml(item.pubDate)}">${escapeHtml(
      formatPubDate(item.pubDate)
    )}</time>
          </div>
          <h3 class="guide-compact-title">
            <a href="${escapeHtml(item.url)}">${escapeHtml(item.title)}</a>
          </h3>
          <p class="guide-compact-summary">${escapeHtml(item.summary)}</p>
          <div class="guide-compact-foot">
            <a href="${escapeHtml(item.url)}" class="link-underline">
              <span>Read guide</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    `;
  };

  // Homepage featured guides mount
  const homeGuidesMount = document.getElementById('home-guides-grid');
  if (homeGuidesMount && guidesData.length) {
    const assetPrefix = homeGuidesMount.getAttribute('data-asset-prefix') || '';
    const featured = selectHomepageGuides(guidesData);
    homeGuidesMount.innerHTML = featured
      .map((item) => renderGuideCardHtml(item, true, assetPrefix))
      .join('');
  }

  // Directory page (/guides/) mount & category filtering
  const dirGuidesMount = document.getElementById('directory-guides-grid');
  const filterBar = document.getElementById('guides-filter-bar');
  const filterCountEl = document.getElementById('guides-filter-count');

  if (dirGuidesMount && filterBar && guidesData.length) {
    const assetPrefix = dirGuidesMount.getAttribute('data-asset-prefix') || '../';
    const allSorted = sortGuidesByDateDesc(guidesData);
    const tabs = ['All', ...guidesCategories];

    const getInitialCategory = () => {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get('category');
      if (fromUrl && tabs.includes(fromUrl)) return fromUrl;
      return 'All';
    };

    let activeCategory = getInitialCategory();

    const renderDirectory = () => {
      const filtered =
        activeCategory === 'All'
          ? allSorted
          : allSorted.filter((item) => item.category === activeCategory);

      if (filterCountEl) {
        if (activeCategory === 'All') {
          filterCountEl.textContent = `Showing all ${filtered.length} field guides`;
        } else {
          filterCountEl.textContent = `Showing ${filtered.length} guide${
            filtered.length === 1 ? '' : 's'
          } in ${activeCategory}`;
        }
      }

      if (!filtered.length) {
        dirGuidesMount.innerHTML = `
          <div class="guides-empty-state">
            <p class="guides-empty-title">Coming soon</p>
            <p class="guides-empty-copy">
              Field notes for <strong>${escapeHtml(
                activeCategory
              )}</strong> are currently being documented from Yueqing factories.
            </p>
          </div>
        `;
      } else {
        dirGuidesMount.innerHTML = filtered
          .map((item) => renderGuideCardHtml(item, false, assetPrefix))
          .join('');
      }

      filterBar.querySelectorAll('.guides-filter-tab').forEach((btn) => {
        const isCurrent = btn.getAttribute('data-category') === activeCategory;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });
    };

    filterBar.innerHTML = tabs
      .map(
        (cat) => `
          <button
            type="button"
            class="guides-filter-tab${cat === activeCategory ? ' is-active' : ''}"
            data-category="${escapeHtml(cat)}"
            aria-pressed="${cat === activeCategory ? 'true' : 'false'}"
          >${escapeHtml(cat)}</button>
        `
      )
      .join('');

    filterBar.addEventListener('click', (event) => {
      const btn = event.target.closest('.guides-filter-tab');
      if (!btn) return;
      const nextCat = btn.getAttribute('data-category');
      if (!nextCat || nextCat === activeCategory) return;
      activeCategory = nextCat;

      const url = new URL(window.location.href);
      if (activeCategory === 'All') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', activeCategory);
      }
      window.history.replaceState({}, '', url.toString());
      renderDirectory();
    });

    renderDirectory();
  }
})();
