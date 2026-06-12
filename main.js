
const dom = {
  menuToggle: document.getElementById('menu-toggle'),
  menuClose: document.getElementById('menu-close'),
  mobileMenu: document.getElementById('mobile-menu'),
  navBar: document.querySelector('header nav'),
  heroTitle: document.querySelector('.hero-title'),
  heroSubtitle: document.querySelector('.hero-sub'),
  heroCtas: document.querySelectorAll('#hero-ctas .cta-button'),
  heroImage: document.querySelector('.hero-image'),
  featureCards: document.querySelectorAll('.feature-card'),
  pricingButtons: document.querySelectorAll('.pricing-button'),
  pricingCards: document.querySelectorAll('.pricing-card'),
  tabButtons: document.querySelectorAll('.tab-btn'),
  tabPanels: document.querySelectorAll('.tab-panel'),
  chartCanvas: document.getElementById('overviewChart'),
  metricItems: document.querySelectorAll('[data-target]'),
  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterMessage: document.getElementById('newsletter-message'),
  showcaseSection: document.getElementById('showcase'),
  featuresSection: document.getElementById('features'),
  pricingSection: document.getElementById('pricing'),
};

const state = {
  metricsAnimated: false,
};

function openMobileMenu() {
  dom.mobileMenu.classList.remove('hidden');
  gsap.fromTo(dom.mobileMenu, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power4.out' });
}

function closeMobileMenu() {
  gsap.to(dom.mobileMenu, {
    opacity: 0,
    duration: 0.35,
    ease: 'power4.in',
    onComplete: () => dom.mobileMenu.classList.add('hidden'),
  });
}

function initMobileMenu() {
  if (!dom.menuToggle || !dom.menuClose || !dom.mobileMenu) {
    return;
  }

  dom.menuToggle.addEventListener('click', openMobileMenu);
  dom.menuClose.addEventListener('click', closeMobileMenu);
}

function initIntroAnimation() {
  if (!window.gsap) {
    return;
  }

  // Register GSAP ScrollTrigger before using it.
  gsap.registerPlugin(ScrollTrigger);

  gsap.registerPlugin(ScrollTrigger);

  gsap.timeline({ defaults: { duration: 1.05, ease: 'expo.out' } })
    .from(dom.navBar, { y: -50, opacity: 0 })
    .from([dom.heroTitle, dom.heroSubtitle, ...dom.heroCtas], {
      y: 30,
      opacity: 0,
      stagger: 0.15,
    },
    '-=0.8')
    .from(dom.heroImage, { y: 20, opacity: 0, scale: 0.98 }, '-=0.8');
}

function initSectionReveal() {
  if (!window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.utils.toArray(dom.featureCards).forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: dom.featuresSection,
        start: 'top 80%',
        once: true,
      },
      opacity: 0,
      y: 30,
      scale: 0.95,
      duration: 0.85,
      ease: 'power2.out',
      delay: index * 0.08,
    });
  });

  gsap.from(dom.showcaseSection, {
    scrollTrigger: {
      trigger: dom.showcaseSection,
      start: 'top 80%',
      once: true,
    },
    opacity: 0,
    y: 45,
    duration: 0.9,
    ease: 'power2.out',
  });
