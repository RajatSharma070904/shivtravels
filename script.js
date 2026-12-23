// ==========================================================================
// SHIV TRAVELS — MINIMAL INTERACTIONS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const WA_BASE_URL = 'https://wha.life/shivonlinebook';
  const copyToast = document.getElementById('copyToast');
  let toastTimer = null;

  function showToast(message) {
    if (!copyToast) return;
    copyToast.textContent = message;
    copyToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => copyToast.classList.remove('show'), 2800);
  }

  function copyBrief(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast('Trip details copied — paste in WhatsApp.'))
        .catch(() => {});
    }
  }

  // Sticky header shadow
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  });

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('active');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.m-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Destination filter tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const destCards = document.querySelectorAll('.dest-card');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      destCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Itinerary quick-view modal
  const modalBackdrop = document.getElementById('caseStudyModal');
  const modalContent = document.getElementById('modalDynamicContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const itineraries = {
    'modal-p1': {
      title: 'Royal Rajasthan',
      tag: 'India · 5N / 6D',
      image: 'images/portfolio-domestic.jpg',
      overview: 'Jaipur, Jodhpur, and Udaipur with heritage hotels, breakfast, and private AC car transfers.',
      includes: 'Heritage stays, daily breakfast, private sedan, guided sightseeing.',
      price: 'From ₹18,999 per person (mention SHIV 10% for welcome discount).'
    },
    'modal-p2': {
      title: 'Maldives Escape',
      tag: 'International · 4N / 5D',
      image: 'images/portfolio-international.jpg',
      overview: 'Overwater villa stay in a calm turquoise lagoon with airport transfers and romantic dining.',
      includes: 'Water villa, meals, speedboat or seaplane transfers, honeymoon perks.',
      price: 'From ₹64,999 per person.'
    },
    'modal-p3': {
      title: 'Kashmir & Gulmarg',
      tag: 'India · 5N / 6D',
      image: 'images/portfolio-mountain.jpg',
      overview: 'Srinagar, Dal Lake houseboat night, Gulmarg snow peaks, and Pahalgam valleys.',
      includes: '4N hotel + 1N houseboat, breakfast & dinner, private SUV, Shikara ride.',
      price: 'From ₹21,499 per person.'
    },
    'modal-p4': {
      title: 'Goa Resort + Flights',
      tag: 'Combo · 3N / 4D',
      image: 'images/portfolio-flights-hotels.jpg',
      overview: 'Round-trip flights bundled with oceanfront boutique stays and airport transfers.',
      includes: 'Return flights, 4/5-star resort, airport pickup, daily breakfast.',
      price: 'Save up to 22% vs separate bookings.'
    },
    'modal-p5': {
      title: 'Dubai Highlights',
      tag: 'International · 4N / 5D',
      image: 'images/portfolio-international.jpg',
      overview: 'City sightseeing, Burj Khalifa, desert safari BBQ, and Marina dhow dinner cruise.',
      includes: 'Tourist e-visa, central 4-star hotel, transfers, safari & cruise.',
      price: 'From ₹42,999 per person.'
    },
    'modal-p6': {
      title: 'Group & Corporate Desk',
      tag: 'Group · 10+ Travelers',
      image: 'images/portfolio-flights-hotels.jpg',
      overview: 'End-to-end bookings for family reunions, destination weddings, and team offsites.',
      includes: 'Wholesale airfares, room blocks, coaches, dedicated coordinator, GST invoice.',
      price: 'Custom quote on WhatsApp.'
    }
  };

  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = itineraries[btn.getAttribute('data-modal')];
      if (!data || !modalBackdrop || !modalContent) return;
      const msg = `Hi Shiv Travels, please share details for ${data.title} (SHIV 10%).`;

      modalContent.innerHTML = `
        <div class="modal-tag">${data.tag}</div>
        <h3>${data.title}</h3>
        <img src="${data.image}" alt="${data.title}" class="modal-img" />
        <div class="modal-block">
          <h4>Overview</h4>
          <p>${data.overview}</p>
        </div>
        <div class="modal-block">
          <h4>Included</h4>
          <p>${data.includes}</p>
        </div>
        <div class="modal-block">
          <h4>Pricing</h4>
          <p><strong>${data.price}</strong></p>
        </div>
        <div class="modal-actions">
          <a href="${WA_BASE_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full" id="modalWaBtn">
            Ask on WhatsApp
          </a>
        </div>
      `;

      const modalWaBtn = document.getElementById('modalWaBtn');
      if (modalWaBtn) modalWaBtn.addEventListener('click', () => copyBrief(msg));

      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Trip estimator
  const state = {
    title: 'India Tour',
    base: 15000,
    scaleName: '3-Star Comfort',
    scaleMult: 1.0,
    speedName: '3–4 Nights',
    speedMult: 1.0
  };

  const specEl = document.getElementById('estSpecText');
  const priceEl = document.getElementById('estPriceDisplay');
  const estWaBtn = document.getElementById('estWhatsAppTrigger');
  let latestMsg = '';

  function updateEstimator() {
    const total = Math.round(state.base * state.scaleMult * state.speedMult);
    const formatted = total.toLocaleString('en-IN');
    if (specEl) specEl.textContent = `${state.title} · ${state.scaleName} · ${state.speedName}`;
    if (priceEl) priceEl.textContent = `₹${formatted}`;
    latestMsg = `Hi Shiv Travels, looking for an estimate (SHIV 10%):\n• Trip: ${state.title}\n• Stay: ${state.scaleName}\n• Duration: ${state.speedName}\n• Approx budget: ₹${formatted}`;
  }

  document.querySelectorAll('#serviceOptions .est-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#serviceOptions .est-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.title = btn.getAttribute('data-title');
      state.base = parseFloat(btn.getAttribute('data-base')) || 15000;
      updateEstimator();
    });
  });

  document.querySelectorAll('#scaleOptions .est-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#scaleOptions .est-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.scaleName = btn.getAttribute('data-scale-name');
      state.scaleMult = parseFloat(btn.getAttribute('data-multiplier')) || 1.0;
      updateEstimator();
    });
  });

  document.querySelectorAll('#speedOptions .est-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#speedOptions .est-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.speedName = btn.getAttribute('data-speed-name');
      state.speedMult = parseFloat(btn.getAttribute('data-multiplier')) || 1.0;
      updateEstimator();
    });
  });

  if (estWaBtn) estWaBtn.addEventListener('click', () => copyBrief(latestMsg));
  updateEstimator();

  // Contact quick topics
  const presetBtns = document.querySelectorAll('.preset-btn');
  const directBtn = document.getElementById('directConnectBtn');
  let contactMsg = 'Hi Shiv Travels, I want to inquire about an India Tour Package (SHIV 10%).';

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      contactMsg = `Hi Shiv Travels, I want to inquire about ${btn.getAttribute('data-topic')} (SHIV 10%).`;
    });
  });

  if (directBtn) directBtn.addEventListener('click', () => copyBrief(contactMsg));

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        const otherQ = other.querySelector('.faq-question');
        if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
      });
      if (!wasActive) {
        item.classList.add('active');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
