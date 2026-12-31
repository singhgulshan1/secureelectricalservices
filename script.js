/* ==========================================================================
   Secure Electrical Services - Interactive Behavior
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '917903882121';

  /* ------------------------------------------------------------------------
     1. Footer Current Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll Shadow
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const updateHeaderState = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  const closeMenu = () => {
    if (!mobileToggle || !navLinks) return;
    navLinks.classList.remove('active');
    mobileToggle.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
  };

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('active', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('active') &&
        !navLinks.contains(event.target) &&
        !mobileToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Nav Link Highlighting on Scroll
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-link');

  if (sections.length && navItems.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navItems.forEach((item) => {
            item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Gallery Graceful Fallback Handling
     ------------------------------------------------------------------------ */
  const galleryImages = document.querySelectorAll('.gallery-img');
  galleryImages.forEach((img) => {
    const handleLoad = () => img.classList.add('loaded');
    const handleError = () => img.classList.add('error');

    if (img.complete) {
      if (img.naturalWidth > 0) {
        handleLoad();
      } else {
        handleError();
      }
    } else {
      img.addEventListener('load', handleLoad, { once: true });
      img.addEventListener('error', handleError, { once: true });
    }
  });

  /* ------------------------------------------------------------------------
     6. Pre-select Service from Service Cards
     ------------------------------------------------------------------------ */
  const serviceSelect = document.getElementById('service');
  document.querySelectorAll('[data-service-select]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-service-select');
      if (serviceSelect && value) {
        serviceSelect.value = value;
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Copy Udyam Registration Number
     ------------------------------------------------------------------------ */
  const copyUdyamBtn = document.getElementById('copyUdyamBtn');
  const copyUdyamLabel = document.getElementById('copyUdyamLabel');
  const udyamCode = document.getElementById('udyamCode');

  if (copyUdyamBtn && copyUdyamLabel && udyamCode) {
    copyUdyamBtn.addEventListener('click', async () => {
      const text = udyamCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (_err) {
        // Fallback for older browsers or non-HTTPS file:// contexts
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      copyUdyamLabel.textContent = 'Copied!';
      window.setTimeout(() => {
        copyUdyamLabel.textContent = 'Copy';
      }, 2000);
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     9. WhatsApp Inquiry Form Submission
     ------------------------------------------------------------------------ */
  const inquiryForm = document.getElementById('inquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('name');
      const phoneInput = document.getElementById('phone');
      const companyInput = document.getElementById('company');
      const serviceInput = document.getElementById('service');
      const messageInput = document.getElementById('message');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const company = companyInput ? companyInput.value.trim() : '';
      const service = serviceInput ? serviceInput.value : 'Electrical Services';
      const details = messageInput ? messageInput.value.trim() : '';

      // Clear previous error styling
      [nameInput, phoneInput].forEach((input) => input && input.classList.remove('invalid'));
      if (formFeedback) {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
      }

      if (!name) {
        if (nameInput) {
          nameInput.classList.add('invalid');
          nameInput.focus();
        }
        if (formFeedback) {
          formFeedback.textContent = 'Please enter your full name.';
          formFeedback.classList.add('error');
        }
        return;
      }

      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        if (phoneInput) {
          phoneInput.classList.add('invalid');
          phoneInput.focus();
        }
        if (formFeedback) {
          formFeedback.textContent = 'Please enter a valid 10-digit phone number.';
          formFeedback.classList.add('error');
        }
        return;
      }

      const lines = [
        'Hello Secure Electrical Services,',
        '',
        `*Name:* ${name}`,
        `*Phone:* ${phone}`
      ];

      if (company) {
        lines.push(`*Company / Facility:* ${company}`);
      }

      lines.push(`*Required Service:* ${service}`);
      lines.push(
        `*Project Details:* ${details || 'Please contact me regarding this service.'}`
      );

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        lines.join('\n')
      )}`;

      if (formFeedback) {
        formFeedback.textContent = 'Opening WhatsApp with your inquiry details...';
        formFeedback.classList.add('success');
      }

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
