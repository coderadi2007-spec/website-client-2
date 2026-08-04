/* ============================================
   YMDO-SL — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  /* ---------- Loading Screen ---------- */
  window.addEventListener('load', function () {
    var screen = document.getElementById('loading-screen');
    if (screen) {
      setTimeout(function () { screen.classList.add('hidden'); }, 800);
    }
  });

  /* ---------- Scroll Progress ---------- */
  var progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', function () {
    if (!progressBar) return;
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });

  /* ---------- Navbar Scroll Effect ---------- */
  var navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  /* ---------- Mobile Menu ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileOverlay = document.getElementById('mobile-menu-overlay');
  var mobileClose = document.querySelector('.mobile-menu-close');

  function openMobile() {
    if (mobileMenu) mobileMenu.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobile() {
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (navToggle) navToggle.addEventListener('click', openMobile);
  if (mobileClose) mobileClose.addEventListener('click', closeMobile);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobile);

  /* ---------- Dark Mode Toggle ---------- */
  var themeToggle = document.querySelector('.theme-toggle');
  var savedTheme = localStorage.getItem('ymdosl-theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    var icon = themeToggle ? themeToggle.querySelector('i') : null;
    if (icon) icon.className = 'fas fa-sun';
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var icon = themeToggle.querySelector('i');
      if (current === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('ymdosl-theme', 'light');
        if (icon) icon.className = 'fas fa-moon';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('ymdosl-theme', 'dark');
        if (icon) icon.className = 'fas fa-sun';
      }
    });
  }

  /* ---------- Back to Top ---------- */
  var backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', function () {
    if (!backToTop) return;
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- AOS-like Scroll Animations ---------- */
  var aosElements = document.querySelectorAll('[data-aos]');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  aosElements.forEach(function (el) { observer.observe(el); });

  /* ---------- Image Reveal ---------- */
  var revealElements = document.querySelectorAll('.image-reveal');
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealElements.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Counter Animation ---------- */
  var counters = document.querySelectorAll('[data-counter]');
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-counter'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var duration = 2000;
        var start = 0;
        var startTime = null;
        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.floor(eased * (target - start) + start);
          el.textContent = current.toLocaleString() + suffix;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target.toLocaleString() + suffix;
          }
        }
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { counterObserver.observe(el); });

  /* ---------- Parallax ---------- */
  var parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', function () {
      parallaxElements.forEach(function (el) {
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.3;
        var offset = window.scrollY * speed;
        el.style.transform = 'translateY(' + offset + 'px)';
      });
    });
  }

  /* ---------- Lightbox Gallery ---------- */
  var galleryItems = document.querySelectorAll('.masonry-item');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxClose = document.querySelector('.lightbox-close');
  var lightboxPrev = document.querySelector('.lightbox-prev');
  var lightboxNext = document.querySelector('.lightbox-next');
  var currentImageIndex = 0;
  var galleryImages = [];

  galleryItems.forEach(function (item, index) {
    var img = item.querySelector('img');
    if (img) {
      galleryImages.push(img.src);
      item.addEventListener('click', function () {
        currentImageIndex = index;
        if (lightboxImg) lightboxImg.src = img.src;
        if (lightbox) lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    }
  });

  function showImage(index) {
    if (galleryImages.length === 0) return;
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentImageIndex];
  }
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { showImage(currentImageIndex - 1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { showImage(currentImageIndex + 1); });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showImage(currentImageIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentImageIndex + 1);
  });

  /* ---------- Contact Form ---------- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      var original = btn ? btn.textContent : '';
      if (btn) { btn.textContent = 'Sending...'; btn.disabled = true; }
      setTimeout(function () {
        var successMsg = document.getElementById('form-success');
        if (successMsg) {
          successMsg.style.display = 'block';
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        contactForm.reset();
        if (btn) { btn.textContent = original; btn.disabled = false; }
        setTimeout(function () {
          if (successMsg) successMsg.style.display = 'none';
        }, 5000);
      }, 1200);
    });
  }

  /* ---------- Donate Form ---------- */
  var donateForm = document.getElementById('donate-form');
  if (donateForm) {
    donateForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = donateForm.querySelector('button[type="submit"]');
      var original = btn ? btn.textContent : '';
      if (btn) { btn.textContent = 'Processing...'; btn.disabled = true; }
      setTimeout(function () {
        var successMsg = document.getElementById('donate-success');
        if (successMsg) {
          successMsg.style.display = 'block';
        }
        if (btn) { btn.textContent = original; btn.disabled = false; }
      }, 1500);
    });
  }

  /* ---------- Active Nav Link ---------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var navLinks = document.querySelectorAll('.nav-menu a, .mobile-menu a');
  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = navbar ? navbar.offsetHeight : 80;
        var targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

})();
