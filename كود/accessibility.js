/**
 * ف hotel كلاب سعيد - سكريبت إمكانيات الوصول
 * Accessibility Features Script
 */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  // Create accessibility toolbar
  createAccessibilityToolbar();
  
  // Load saved preferences
  loadPreferences();
  
  // Check system preferences for dark mode
  checkSystemPreferences();
  
  // Initialize other features
  initSmoothScroll();
  initLazyLoading();
  initFormValidation();
});

/**
 * Create accessibility toolbar
 */
function createAccessibilityToolbar() {
  const toolbar = document.createElement('div');
  toolbar.className = 'accessibility-toolbar';
  toolbar.setAttribute('role', 'toolbar');
  toolbar.setAttribute('aria-label', 'أدوات إمكانية الوصول');
  
  toolbar.innerHTML = `
    <button onclick="toggleDarkMode()" aria-label="تبديل الوضع الداكن">
      🌙 الوضع الداكن
    </button>
    
    <div class="font-controls">
      <span>حجم الخط:</span>
      <button onclick="changeFontSize('small')" aria-label="خط صغير">صغير</button>
      <button onclick="changeFontSize('medium')" aria-label="خط متوسط">متوسط</button>
      <button onclick="changeFontSize('large')" aria-label="خط كبير">كبير</button>
      <button onclick="changeFontSize('x-large')" aria-label="خط كبير جداً">كبير جداً</button>
    </div>
    
    <button onclick="resetAccessibility()" aria-label="إعادة ضبط الإعدادات">
      🔄 إعادة ضبط
    </button>
  `;
  
  // Insert before body
  document.body.insertBefore(toolbar, document.body.firstChild);
  
  // Adjust body padding for fixed toolbar
  document.body.style.paddingBottom = '70px';
}

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  
  if (currentTheme === 'dark') {
    html.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  } else {
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }
}

/**
 * Change font size
 */
function changeFontSize(size) {
  const html = document.documentElement;
  html.setAttribute('data-font-size', size);
  localStorage.setItem('fontSize', size);
}

/**
 * Reset all accessibility settings
 */
function resetAccessibility() {
  const html = document.documentElement;
  
  // Reset theme
  html.removeAttribute('data-theme');
  localStorage.removeItem('theme');
  
  // Reset font size
  html.removeAttribute('data-font-size');
  localStorage.removeItem('fontSize');
}

/**
 * Load saved preferences from localStorage
 */
function loadPreferences() {
  // Load theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  
  // Load font size
  const savedFontSize = localStorage.getItem('fontSize');
  if (savedFontSize) {
    document.documentElement.setAttribute('data-font-size', savedFontSize);
  }
}

/**
 * Check system preferences for dark mode
 */
function checkSystemPreferences() {
  // Only apply if no saved preference
  if (!localStorage.getItem('theme')) {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }
}

// Listen for system theme changes
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    if (!localStorage.getItem('theme')) {
      if (e.matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    }
  });
}

/**
 * Add skip link functionality
 */
function addSkipLink() {
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.className = 'skip-link';
  skipLink.textContent = 'انتقل إلى المحتوى الرئيسي';
  document.body.insertBefore(skipLink, document.body.firstChild);
}

// Add skip link
addSkipLink();

/**
 * Initialize smooth scroll for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Set focus for accessibility
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus();
      }
    });
  });
}

/**
 * Initialize lazy loading for images
 */
function initLazyLoading() {
  // Check if IntersectionObserver is supported
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.classList.add('loaded');
          }
          observer.unobserve(img);
        }
      });
    });
    
    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

/**
 * Initialize form validation
 */
function initFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
          
          // Add error message
          const errorMsg = document.createElement('small');
          errorMsg.className = 'error-message';
          errorMsg.style.color = '#e74c3c';
          errorMsg.textContent = 'هذا الحقل مطلوب';
          
          // Remove previous error message if exists
          const prevError = field.parentNode.querySelector('.error-message');
          if (prevError) prevError.remove();
          
          field.parentNode.appendChild(errorMsg);
        } else {
          field.classList.remove('error');
          const errorMsg = field.parentNode.querySelector('.error-message');
          if (errorMsg) errorMsg.remove();
        }
      });
      
      if (!isValid) {
        e.preventDefault();
      }
    });
    
    // Remove error class on input
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', function() {
        this.classList.remove('error');
        const errorMsg = this.parentNode.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
      });
    });
  });
}

/**
 * Add animation on scroll
 */
function initScrollAnimation() {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.service-card, section').forEach(el => {
      observer.observe(el);
    });
  }
}

// Initialize scroll animation
initScrollAnimation();

/**
 * Add mobile menu toggle
 */
function initMobileMenu() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  
  // Create mobile menu button
  const menuBtn = document.createElement('button');
  menuBtn.className = 'mobile-menu-btn';
  menuBtn.setAttribute('aria-label', 'فتح القائمة');
  menuBtn.innerHTML = '☰';
  
  // Insert before nav
  nav.parentNode.insertBefore(menuBtn, nav);
  
  // Toggle menu
  menuBtn.addEventListener('click', function() {
    nav.classList.toggle('active');
    this.setAttribute('aria-label', nav.classList.contains('active') ? 'إغلاق القائمة' : 'فتح القائمة');
  });
  
  // Close menu on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      menuBtn.setAttribute('aria-label', 'فتح القائمة');
    });
  });
}

// Initialize mobile menu
initMobileMenu();

