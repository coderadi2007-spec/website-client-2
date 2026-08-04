/* ============================================
   YMDO-SL — Shared Components (Navbar + Footer)
   Injects consistent navbar and footer across all pages
   ============================================ */

(function () {
  'use strict';

  var navItems = [
    { label: 'Home', href: 'index.html' },
    {
      label: 'About', href: 'about.html',
      children: [
        { label: 'About Us', href: 'about.html' },
        { label: 'Vision & Mission', href: 'vision-mission.html' },
        { label: 'Leadership', href: 'leadership.html' },
        { label: 'Board of Directors', href: 'board.html' },
      ]
    },
    {
      label: 'What We Do', href: 'programs.html',
      children: [
        { label: 'Programs', href: 'programs.html' },
        { label: 'Projects', href: 'projects.html' },
        { label: 'Strategic Plan', href: 'strategic-plan.html' },
      ]
    },
    { label: 'Gallery', href: 'gallery.html' },
    { label: 'Partners', href: 'partners.html' },
    { label: 'News & Events', href: 'news.html' },
    { label: 'Downloads', href: 'downloads.html' },
    { label: 'Contact', href: 'contact.html' },
  ];

  function buildNavHTML() {
    var menuHTML = navItems.map(function (item) {
      if (item.children) {
        var childrenHTML = item.children.map(function (child) {
          return '<li><a href="' + child.href + '">' + child.label + '</a></li>';
        }).join('');
        return '<li class="nav-dropdown">' +
          '<a href="' + item.href + '">' + item.label + ' <i class="fas fa-chevron-down"></i></a>' +
          '<ul class="nav-dropdown-menu">' + childrenHTML + '</ul>' +
        '</li>';
      }
      return '<li><a href="' + item.href + '">' + item.label + '</a></li>';
    }).join('');

    return '<nav class="navbar">' +
      '<div class="container">' +
        '<a href="index.html" class="nav-logo">' +
          '<img src="assets/images/logo.svg" alt="YMDO-SL Logo" onerror="this.style.display=\'none\'">' +
          '<span class="nav-logo-text">YMDO<span>-SL</span></span>' +
        '</a>' +
        '<ul class="nav-menu">' + menuHTML + '</ul>' +
        '<div class="nav-actions">' +
          '<button class="theme-toggle" aria-label="Toggle dark mode"><i class="fas fa-moon"></i></button>' +
          '<a href="donate.html" class="btn btn-accent btn-sm">Donate</a>' +
          '<button class="nav-toggle" aria-label="Open menu"><i class="fas fa-bars"></i></button>' +
        '</div>' +
      '</div>' +
    '</nav>' +
    '<div class="mobile-menu-overlay" id="mobile-menu-overlay"></div>' +
    '<aside class="mobile-menu" id="mobile-menu">' +
      '<div class="mobile-menu-header">' +
        '<a href="index.html" class="nav-logo">' +
          '<img src="assets/images/logo.svg" alt="YMDO-SL Logo" style="height:40px" onerror="this.style.display=\'none\'">' +
          '<span class="nav-logo-text" style="color:var(--navy-900)">YMDO<span>-SL</span></span>' +
        '</a>' +
        '<button class="mobile-menu-close" aria-label="Close menu"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<nav><ul>' + navItems.map(function (item) {
        var html = '<li><a href="' + item.href + '">' + item.label + '</a></li>';
        if (item.children) {
          html += item.children.map(function (c) {
            return '<li style="padding-left:1.5rem"><a href="' + c.href + '">' + c.label + '</a></li>';
          }).join('');
        }
        return html;
      }).join('') + '</ul></nav>' +
    '</aside>';
  }

  function buildFooterHTML() {
    return '<footer class="footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<img src="assets/images/logo-white.svg" alt="YMDO-SL Logo" onerror="this.style.display=\'none\'">' +
            '<h3>YMDO-SL</h3>' +
            '<p>Youth Movement for Development and Opportunity &mdash; Sierra Leone. Empowering young people to build a brighter future through education, health, and sustainable development.</p>' +
            '<div class="footer-social">' +
              '<a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>' +
              '<a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>' +
              '<a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>' +
              '<a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>' +
              '<a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>' +
            '</div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Organization</h4>' +
            '<ul>' +
              '<li><a href="about.html">About Us</a></li>' +
              '<li><a href="vision-mission.html">Vision & Mission</a></li>' +
              '<li><a href="leadership.html">Leadership</a></li>' +
              '<li><a href="board.html">Board of Directors</a></li>' +
              '<li><a href="strategic-plan.html">Strategic Plan</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>What We Do</h4>' +
            '<ul>' +
              '<li><a href="programs.html">Programs</a></li>' +
              '<li><a href="projects.html">Projects</a></li>' +
              '<li><a href="gallery.html">Gallery</a></li>' +
              '<li><a href="news.html">News & Events</a></li>' +
              '<li><a href="downloads.html">Downloads</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Get Involved</h4>' +
            '<ul>' +
              '<li><a href="donate.html">Donate</a></li>' +
              '<li><a href="partners.html">Partners</a></li>' +
              '<li><a href="contact.html">Contact Us</a></li>' +
              '<li><a href="privacy.html">Privacy Policy</a></li>' +
              '<li><a href="terms.html">Terms & Conditions</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<p>&copy; ' + new Date().getFullYear() + ' Youth Movement for Development and Opportunity &mdash; Sierra Leone. All rights reserved.</p>' +
          '<ul class="footer-bottom-links">' +
            '<li><a href="privacy.html">Privacy</a></li>' +
            '<li><a href="terms.html">Terms</a></li>' +
            '<li><a href="contact.html">Contact</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  function injectComponents() {
    var navPlaceholder = document.getElementById('navbar-placeholder');
    var footerPlaceholder = document.getElementById('footer-placeholder');

    if (navPlaceholder) {
      navPlaceholder.innerHTML = buildNavHTML();
      // Re-run main.js init for newly injected elements
      if (window.initSharedComponents) window.initSharedComponents();
    }
    if (footerPlaceholder) {
      footerPlaceholder.innerHTML = buildFooterHTML();
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectComponents);
  } else {
    injectComponents();
  }

  // Re-initialize interactive elements after injection
  window.initSharedComponents = function () {
    // Mobile menu
    var navToggle = document.querySelector('.nav-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    var mobileOverlay = document.getElementById('mobile-menu-overlay');
    var mobileClose = document.querySelector('.mobile-menu-close');

    if (navToggle) navToggle.onclick = function () {
      mobileMenu.classList.add('open');
      mobileOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    if (mobileClose) mobileClose.onclick = function () {
      mobileMenu.classList.remove('open');
      mobileOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };
    if (mobileOverlay) mobileOverlay.onclick = function () {
      mobileMenu.classList.remove('open');
      mobileOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    // Theme toggle
    var themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
      var savedTheme = localStorage.getItem('ymdosl-theme');
      if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        var icon = themeToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-sun';
      }
      themeToggle.onclick = function () {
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
      };
    }

    // Active nav link
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a, .mobile-menu a').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPage) link.classList.add('active');
    });

    // Navbar scroll
    var navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
      if (!navbar) return;
      if (window.scrollY > 60) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    });
  };

})();
