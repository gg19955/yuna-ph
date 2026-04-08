/* ============================================
   YUNA PRODUCT HOUSE — JAVASCRIPT
   ============================================ */

(function () {
  'use strict';

  /* ------------------------------------------
     NAV — SCROLL BACKGROUND
     ------------------------------------------ */
  var nav = document.querySelector('.nav');

  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 100) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }
    }, { passive: true });
  }

  /* ------------------------------------------
     NAV — MOBILE TOGGLE
     ------------------------------------------ */
  var mobileToggle = document.querySelector('.nav__mobile-toggle');
  var mobileMenu = document.querySelector('.nav__mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('is-open');
      mobileToggle.textContent = isOpen ? 'Close' : 'Menu';
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  /* ------------------------------------------
     PDP — IMAGE SWAP
     ------------------------------------------ */
  var thumbnails = document.querySelectorAll('.pdp__thumbnail');
  var mainImage = document.querySelector('.pdp__main-image');

  if (thumbnails.length && mainImage) {
    var mainLabel = mainImage.querySelector('span');
    var colours = ['#A0A09C', '#8A8A86', '#B0B0AC'];

    thumbnails.forEach(function (thumb, index) {
      thumb.addEventListener('click', function () {
        var label = thumb.querySelector('span');
        if (mainLabel && label) {
          mainLabel.textContent = label.textContent;
        }
        mainImage.style.background = colours[index] || colours[0];

        thumbnails.forEach(function (t) { t.classList.remove('is-active'); });
        thumb.classList.add('is-active');
      });
    });
  }

  /* ------------------------------------------
     PDP — SIZE SELECTOR
     ------------------------------------------ */
  var sizeButtons = document.querySelectorAll('.pdp__size-btn');

  sizeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sizeButtons.forEach(function (b) { b.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
    });
  });

  /* ------------------------------------------
     EMAIL CAPTURE — SUBMIT STATE
     ------------------------------------------ */
  var emailForm = document.querySelector('.email-capture__form');

  if (emailForm) {
    emailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var parent = emailForm.parentNode;
      emailForm.remove();

      var thanks = document.createElement('p');
      thanks.className = 'email-capture__thanks font-serif-italic type-body';
      thanks.textContent = 'Thank you. Your Ritual Guide is on its way.';

      var note = parent.querySelector('.email-capture__note');
      if (note) {
        parent.insertBefore(thanks, note);
        note.remove();
      } else {
        parent.appendChild(thanks);
      }
    });
  }

  /* ------------------------------------------
     INTERSECTION OBSERVER — STAGGERED FADE-UP
     ------------------------------------------ */
  var cells = document.querySelectorAll('.grid-cell');

  if ('IntersectionObserver' in window && cells.length) {
    var revealIndex = 0;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var cell = entry.target;
          var delay = revealIndex * 150;
          revealIndex++;

          cell.style.transitionDelay = delay + 'ms';
          cell.classList.add('in-view');
          observer.unobserve(cell);

          /* Reset the stagger counter after a pause so
             the next batch of cells entering the viewport
             starts its own stagger sequence */
          clearTimeout(observer._resetTimer);
          observer._resetTimer = setTimeout(function () {
            revealIndex = 0;
          }, 600);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -60px 0px'
    });

    cells.forEach(function (cell) {
      observer.observe(cell);
    });
  }
})();
