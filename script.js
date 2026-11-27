/* =========================================================
   InAmigos Foundation — Interactive Behavior (Vanilla JS)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollSpy();
  initRevealAnimations();
  initProjectFilters();
  initProjectModal();
});

/* ---------------------------------------------------------
   1. Responsive Mobile Navigation
   --------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('is-open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------------------------------------------------------
   2. Active Navigation Link on Scroll
   --------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   3. Subtle Scroll Reveal Animations
   --------------------------------------------------------- */
function initRevealAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   4. Project Category Filtering
   --------------------------------------------------------- */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-selected', String(isSelected));
      });

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/* ---------------------------------------------------------
   5. Interactive Project Detail Modal
   --------------------------------------------------------- */
const PROJECT_DATA = {
  seva: {
    title: 'Project SEVA — Serving Humanity with Compassion',
    status: 'Active Core Initiative',
    image: 'assets/images/project-seva.jpg',
    description:
      'Project SEVA tackles hunger and inadequate clothing among impoverished communities by providing nutritious meals and essential clothing, fostering dignity and raising awareness about food security.',
    beneficiaries: 'Underprivileged, homeless, and impoverished individuals & families.',
    impact: '50,000+ meals and clothing items distributed (per official About Us page).',
    url: 'https://www.inamigosfoundation.org.in/single/inamigos-foundation-transforming-lives',
  },
  bachpanshala: {
    title: 'Project BACHPANSHALA — Nurturing Young Minds',
    status: 'Active Core Initiative (Blog: Jan 2025)',
    image: 'assets/images/project-bachpanshala.jpg',
    description:
      'BachpanShala bridges educational gaps for underprivileged children through school education support, basic digital literacy, extracurricular arts, summer camps, healthcare awareness, and volunteer mentorship in safe spaces.',
    beneficiaries: 'Underprivileged and underserved children.',
    impact: 'Contributes to InAmigos Foundation’s 50,000+ total beneficiaries; no standalone count published.',
    url: 'https://www.inamigosfoundation.org.in/single/bachpanshala-shaping-dreams-with-inamigos',
  },
  jeev: {
    title: 'Project JEEV — Animal Welfare & Protection',
    status: 'Active Core Initiative (Blog: Jan 2025)',
    image: 'assets/images/project-jeev.jpg',
    description:
      'Project JEEV supports stray dogs, cats, cows, and abandoned animals through daily volunteer feeding drives, makeshift shelters against harsh weather, medical care, emotional care, and rehoming efforts.',
    beneficiaries: 'Stray and abandoned animals (dogs, cats, cows, and others).',
    impact: '50+ stray animals fed daily through the volunteer network.',
    url: 'https://www.inamigosfoundation.org.in/single/project-jeev-in-this-life-save-a-life',
  },
  udaan: {
    title: 'Project UDAAN — Women’s Empowerment',
    status: 'Active Core Initiative (Blog: Jan 2025)',
    image: 'assets/images/project-udaan.jpg',
    description:
      'Project UDAAN collaborates with rural self-help groups to equip women with tailoring, handicraft, digital, and entrepreneurship skills—connecting them to markets, microfinance, and menstrual hygiene awareness.',
    beneficiaries: 'Women and young girls in rural and underserved communities.',
    impact: '900+ women empowered toward financial independence.',
    url: 'https://www.inamigosfoundation.org.in/single/udaan-women-rise-dreams-soar-change-begins',
  },
  prakriti: {
    title: 'Project PRAKRITI — Environmental Sustainability',
    status: 'Active Core Initiative (Event: Mar 2025)',
    image: 'assets/images/project-prakriti.jpg',
    description:
      'Aligned with Mission LiFE and the UN SDGs, Project PRAKRITI organizes large-scale tree-planting drives, clean-up campaigns, eco-friendly agriculture support, and water/plastic conservation workshops.',
    beneficiaries: 'Local communities, students, and ecosystems across India.',
    impact: '20,000+ saplings planted and eco-friendly agriculture supported.',
    url: 'https://www.inamigosfoundation.org.in/single/mission-life-sustainable-future-inamigos-foundation',
  },
  vikas: {
    title: 'Project VIKAS — Internships & Employability',
    status: 'Active / Ongoing (Updated Mar 2025)',
    image: 'assets/images/project-vikas.jpg',
    description:
      'Project VIKAS bridges the education-to-employment gap PAN India via structured internships (Digital Marketing, Content Writing, Design, HR, PR, CSR, Research, Operations), industry webinars, and resume/interview prep.',
    beneficiaries: 'College students, fresh graduates, and youth across India.',
    impact: '30,000+ interns trained over 4 years; 100,000+ engaged; 1,000+ opportunities.',
    url: 'https://www.inamigosfoundation.org.in/single/Project-Vikas-Transforming-Careers-One-Internship-at-a-Time',
  },
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const triggers = document.querySelectorAll('.project-modal-trigger');
  if (!modal || !modalClose || !triggers.length) return;

  const modalTitle = document.getElementById('modalTitle');
  const modalStatus = document.getElementById('modalStatus');
  const modalImage = document.getElementById('modalImage');
  const modalDescription = document.getElementById('modalDescription');
  const modalBeneficiaries = document.getElementById('modalBeneficiaries');
  const modalImpact = document.getElementById('modalImpact');
  const modalOfficialLink = document.getElementById('modalOfficialLink');

  let lastTrigger = null;

  function openModal(key, triggerEl) {
    const data = PROJECT_DATA[key];
    if (!data) return;

    lastTrigger = triggerEl;
    modalTitle.textContent = data.title;
    modalStatus.textContent = data.status;
    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalDescription.textContent = data.description;
    modalBeneficiaries.textContent = data.beneficiaries;
    modalImpact.textContent = data.impact;
    modalOfficialLink.href = data.url;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
  });

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}
