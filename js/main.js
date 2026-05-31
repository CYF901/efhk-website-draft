// ============================================
// 香港腦癇症基金會 — JavaScript
// Epilepsy Foundation of Hong Kong
// ============================================

document.addEventListener('DOMContentLoaded', function() {

  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function() {
      mainNav.classList.toggle('active');
      navToggle.textContent = mainNav.classList.contains('active') ? '✕' : '☰';
    });
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Active Navigation Highlighting
  const currentPath = window.location.pathname.split('/').filter(Boolean);
  const currentPage = currentPath[currentPath.length - 1] || 'index.html';

  document.querySelectorAll('.main-nav a, .sub-nav a').forEach(link => {
    const href = link.getAttribute('href').split('/').filter(Boolean).pop();
    if (href === currentPage) {
      link.classList.add('current-page');
    }
  });

  // Close mobile nav on outside click
  document.addEventListener('click', function(e) {
    if (mainNav && mainNav.classList.contains('active') &&
        !mainNav.contains(e.target) && !navToggle.contains(e.target)) {
      mainNav.classList.remove('active');
      if (navToggle) navToggle.textContent = '☰';
    }
  });
});