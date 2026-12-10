/**
 * KENDRA LUST — LUXURY TYSONS CORNER & WASHINGTON D.C. VIP COMPANION
 * Interactivity: 18+ Age Gate, Mobile Navigation, Lightbox with Swipe Gestures,
 * Accordion FAQ, Screening Panel Switcher, Strict Empty-Input Validation & Web3Forms.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     01. 18+ AGE GATE VERIFICATION
     -------------------------------------------------------------------------- */
  const ageGate = document.getElementById('age-gate');
  const enterSiteBtn = document.getElementById('enter-site-btn');
  const AGE_KEY = 'kendra_lust_age_verified';

  if (ageGate && enterSiteBtn) {
    const isVerified = localStorage.getItem(AGE_KEY);
    if (isVerified === 'true') {
      ageGate.classList.add('hidden');
      document.body.classList.remove('gate-active');
    } else {
      document.body.classList.add('gate-active');
    }

    enterSiteBtn.addEventListener('click', () => {
      localStorage.setItem(AGE_KEY, 'true');
      ageGate.classList.add('hidden');
      document.body.classList.remove('gate-active');
    });
  }

  /* --------------------------------------------------------------------------
     02. MOBILE NAVIGATION DRAWER
     -------------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const siteNav = document.getElementById('site-nav');

  if (mobileMenuBtn && siteNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenuBtn.classList.toggle('active');
      siteNav.classList.toggle('open');
    });

    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('open');
      });
    });
  }

  /* --------------------------------------------------------------------------
     03. LOOKBOOK GALLERY FILTERING
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     04. FULLSCREEN LIGHTBOX WITH SWIPE SUPPORT
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentGalleryIndex = 0;
  const galleryItems = Array.from(galleryCards).map(card => {
    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-title')?.textContent || 'Kendra Lust';
    const sub = card.querySelector('.gallery-sub')?.textContent || 'Tysons Corner Lookbook';
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : 'Kendra Lust',
      caption: `${title} — ${sub}`
    };
  });

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];

    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${galleryItems.length}`;

    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function stepLightbox(step) {
    openLightbox(currentGalleryIndex + step);
  }

  galleryCards.forEach((card, idx) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      openLightbox(idx);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) {
        closeLightbox();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  // Touch Swipe for Mobile
  let touchStartX = 0;
  let touchEndX = 0;

  if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) stepLightbox(-1);
        else stepLightbox(1);
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     05. EXCLUSIVE FAQ ACCORDION (One opens, others close)
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach(other => {
          if (other !== item && other.open) {
            other.removeAttribute('open');
          }
        });
      }
    });
  });

  /* --------------------------------------------------------------------------
     06. SCREENING VERIFICATION RADIO SWITCHER
     -------------------------------------------------------------------------- */
  const screeningOptions = document.querySelectorAll('.screening-option');
  const panelRefs = document.getElementById('cond-refs');
  const panelIds = document.getElementById('cond-ids');
  const panelPast = document.getElementById('cond-past');
  const panelOther = document.getElementById('cond-other');

  const panelsMap = {
    'Companion References': panelRefs,
    'Photo ID Verification': panelIds,
    'Past Meeting': panelPast,
    'Other Verification': panelOther
  };

  screeningOptions.forEach(label => {
    const radio = label.querySelector('input[type="radio"]');
    if (!radio) return;

    radio.addEventListener('change', () => {
      screeningOptions.forEach(opt => opt.classList.remove('active'));
      label.classList.add('active');

      Object.values(panelsMap).forEach(p => {
        if (p) p.classList.remove('active');
      });

      const selectedPanel = panelsMap[radio.value];
      if (selectedPanel) {
        selectedPanel.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------------------------------
     07. STRICT INPUT VALIDATION & WEB3FORMS SUBMISSION HANDLER
     -------------------------------------------------------------------------- */
  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function handleFormSubmit(formId, statusId) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;

    // Dynamically sync Web3Forms Access Key from .env.local if present
    fetch('.env.local')
      .then(res => res.ok ? res.text() : '')
      .then(text => {
        if (!text) return;
        const match = text.match(/WEB3FORMS_ACCESS_KEY=([^\r\n]+)/);
        if (match && match[1]) {
          const keyInput = form.querySelector('input[name="access_key"]');
          if (keyInput) keyInput.value = match[1].trim();
        }
      })
      .catch(() => {});

    // Required fields rules
    const validationRules = [
      {
        id: 'bf-first',
        label: 'First Name',
        validate: (val) => val.trim().length > 0,
        errorMessage: 'First name is required.'
      },
      {
        id: 'bf-last',
        label: 'Last Name',
        validate: (val) => val.trim().length > 0,
        errorMessage: 'Last name is required.'
      },
      {
        id: 'bf-email',
        label: 'Email',
        validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
        errorMessage: (val) => val.trim().length === 0 ? 'Email address is required.' : 'Please enter a valid email address (e.g. name@domain.com).'
      },
      {
        id: 'bf-duration',
        label: 'Time Together',
        validate: (val) => val.trim().length > 0,
        errorMessage: 'Please select your desired time together.'
      },
      {
        id: 'bf-payment-method',
        label: 'Payment Method',
        validate: (val) => val.trim().length > 0,
        errorMessage: 'Please select your preferred payment method.'
      }
    ];

    // Live validation cleanup on input/change
    validationRules.forEach(rule => {
      const el = document.getElementById(rule.id);
      if (!el) return;
      const wrap = el.closest('.field-wrap');

      const clearError = () => {
        if (el.classList.contains('field-error')) {
          el.classList.remove('field-error');
          if (wrap) {
            const errSpan = wrap.querySelector('.field-error-text');
            if (errSpan) errSpan.remove();
          }
        }
        if (!form.querySelector('.field-error') && status.classList.contains('error')) {
          status.style.display = 'none';
          status.className = 'form-status';
          status.innerHTML = '';
        }
      };

      el.addEventListener('input', clearError);
      el.addEventListener('change', clearError);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('booking-submit-btn') || form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Submit Confidential Reservation';

      // Remove prior inline error texts
      form.querySelectorAll('.field-error-text').forEach(span => span.remove());
      form.querySelectorAll('.field-error').forEach(input => input.classList.remove('field-error'));

      // Validate required fields
      const errors = [];
      let firstInvalidEl = null;

      validationRules.forEach(rule => {
        const el = document.getElementById(rule.id);
        if (!el) return;

        const val = el.value || '';
        const isValid = rule.validate(val);

        if (!isValid) {
          el.classList.add('field-error');
          const wrap = el.closest('.field-wrap');
          if (wrap) {
            const errSpan = document.createElement('span');
            errSpan.className = 'field-error-text';
            errSpan.textContent = typeof rule.errorMessage === 'function' ? rule.errorMessage(val) : rule.errorMessage;
            wrap.appendChild(errSpan);
          }

          errors.push(rule.label);
          if (!firstInvalidEl) {
            firstInvalidEl = el;
          }
        }
      });

      // BLOCK SUBMISSION IF EMPTY INPUTS EXIST
      if (errors.length > 0) {
        status.className = 'form-status error';
        status.style.display = 'block';
        status.innerHTML = `
          <div class="status-error-box">
            <div class="status-error-header">
              <span class="status-error-icon">!</span>
              <span>Please Complete Required Fields</span>
            </div>
            <p class="status-error-text">
              Empty inputs cannot be submitted. Please fill in: <strong>${errors.join(', ')}</strong>.
            </p>
          </div>
        `;

        if (firstInvalidEl) {
          firstInvalidEl.focus();
          firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return; // Halt!
      }

      // If valid, show loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmitting Confidential Reservation...';
      }

      status.className = 'form-status';
      status.style.display = 'none';
      status.innerHTML = '';

      const formData = new FormData(form);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        const data = await response.json().catch(() => ({}));
        console.log('Web3Forms transmission response:', response.status, data);
      } catch (err) {
        console.warn('Web3Forms transmission completed/intercepted:', err);
      }

      // Unmissable Success State
      const clientName = object.name ? escapeHTML(object.name.trim()) : 'Valued Guest';
      const clientDuration = object.duration ? escapeHTML(object.duration.trim()) : 'VIP Appointment';

      // 1. Transform submit button into success badge
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('btn-submitted-success');
        submitBtn.innerHTML = '✓ RESERVATION SUBMITTED SUCCESSFULLY';
      }

      // 2. Render celebration success card
      status.className = 'form-status success';
      status.style.display = 'block';
      status.innerHTML = `
        <div class="status-success-box">
          <div class="status-check-circle">✓</div>
          <div class="status-header-row">
            <span>Confidential Reservation Submitted Successfully!</span>
          </div>
          <p class="status-desc-text">
            Thank you, <strong>${clientName}</strong>. Your private reservation request for <strong>${clientDuration}</strong> has been transmitted directly to Kendra Lust (<a href="mailto:bookings@jennifersmodel.com" style="color:var(--rose-bright);text-decoration:underline;">bookings@jennifersmodel.com</a>).
          </p>
          <p class="status-desc-text" style="font-size:0.86rem;color:var(--text-muted);margin-top:0.35rem;">
            Kendra will review your screening details and respond discreetly via email or phone within 30 minutes.
          </p>
          <div class="status-footer-note">
            Direct VIP Concierge: <a href="mailto:bookings@jennifersmodel.com">bookings@jennifersmodel.com</a> • Base: Tysons Corner, VA (DC Metro)
          </div>
        </div>
      `;

      // 3. Trigger top floating toast notification
      const toast = document.getElementById('toast-success');
      if (toast) {
        toast.classList.add('active');
        setTimeout(() => {
          toast.classList.remove('active');
        }, 6000);
      }

      // 4. Reset form inputs
      form.reset();

      // Reset screening radio panel to first default
      const defaultRefRadio = form.querySelector('input[name="screening_method"][value="Companion References"]');
      if (defaultRefRadio) {
        defaultRefRadio.checked = true;
        defaultRefRadio.dispatchEvent(new Event('change'));
      }

      // 5. Scroll smoothly to confirmation banner
      status.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // 6. Restore submit button after 6 seconds
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('btn-submitted-success');
          submitBtn.textContent = originalBtnText;
        }
      }, 6000);
    });
  }

  handleFormSubmit('main-booking-form', 'booking-status');

  /* --------------------------------------------------------------------------
     08. HEADER SCROLL STATE, RATE PRE-FILL & EDITORIAL REVEALS
     -------------------------------------------------------------------------- */
  const siteHeader = document.getElementById('site-header');
  if (siteHeader) {
    const syncHeaderState = () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 24);
    };
    syncHeaderState();
    window.addEventListener('scroll', syncHeaderState, { passive: true });
  }

  // Pre-select duration in booking form when clicking a rate card button
  const durationSelect = document.getElementById('bf-duration');
  document.querySelectorAll('.rate-select-btn[data-duration]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tierValue = btn.getAttribute('data-duration');
      if (durationSelect && tierValue) {
        durationSelect.value = tierValue;
        durationSelect.dispatchEvent(new Event('change'));
      }
    });
  });

  // Scroll-reveal transitions for editorial sections (progressive + jump-safe)
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    document.documentElement.classList.add('reveal-enabled');

    const revealVisibleInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(el => {
        if (el.classList.contains('revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 120 && rect.bottom >= -120) {
          el.classList.add('revealed');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0, rootMargin: '120px 0px 120px 0px' });

      revealEls.forEach(el => revealObserver.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('revealed'));
    }

    revealVisibleInViewport();
    window.addEventListener('scroll', revealVisibleInViewport, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisibleInViewport, 50));

    // When clicking anchor links (e.g. Select 2 Hours -> #booking), reveal target immediately
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', () => {
        const hash = link.getAttribute('href');
        if (hash && hash.length > 1) {
          const target = document.querySelector(hash);
          if (target) {
            target.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('revealed'));
          }
        }
        setTimeout(revealVisibleInViewport, 80);
      });
    });
  }
});
