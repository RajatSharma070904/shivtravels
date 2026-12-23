// ==========================================================================
// SHIV TRAVELS ONLINE BOOK - CORE LOGIC & INTERACTIONS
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
    toastTimer = setTimeout(() => {
      copyToast.classList.remove('show');
    }, 3200);
  }

  function copyTripBrief(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Trip details copied! Paste in WhatsApp chat.');
      }).catch(() => {});
    }
  }

  // ------------------------------------------------------------------------
  // 1. STICKY HEADER & SCROLL BEHAVIOR
  // ------------------------------------------------------------------------
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ------------------------------------------------------------------------
  // 2. MOBILE MENU DRAWER
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.m-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. FILTERABLE DESTINATIONS SHOWCASE
  // ------------------------------------------------------------------------
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.transition = 'all 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ------------------------------------------------------------------------
  // 4. INTERACTIVE ITINERARY MODALS
  // ------------------------------------------------------------------------
  const modalBackdrop = document.getElementById('caseStudyModal');
  const modalContent = document.getElementById('modalDynamicContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const quickViewBtns = document.querySelectorAll('.quick-view-btn');

  const itineraryData = {
    'modal-p1': {
      title: 'Royal Rajasthan: Udaipur, Jaipur & Jodhpur Trail',
      category: '🏔️ Domestic Heritage Tour',
      badgeClass: 'badge-purple',
      image: 'images/portfolio-domestic.jpg',
      overview: '5 Nights / 6 Days covering Jaipur’s Amber Fort, Jodhpur’s Mehrangarh Citadel, and Udaipur’s romantic Lake Pichola with private AC chauffeur transfers.',
      highlights: 'Sunset boat cruise on Lake Pichola, authentic Rajasthani cultural dinner, boutique heritage havelis with daily breakfast, and zero-rush guided sightseeing.',
      inclusions: 'Heritage Hotels • Daily Breakfast • Private AC Sedan • Sightseeing • Taxes',
      pricing: 'Starting ₹18,999 per person (Flat 10% OFF welcome offer applicable).'
    },
    'modal-p2': {
      title: 'Maldives Overwater Villa Honeymoon & Island Escape',
      category: '🌍 International Island Escape',
      badgeClass: 'badge-cyan',
      image: 'images/portfolio-international.jpg',
      overview: '4 Nights / 5 Days in a turquoise private lagoon overwater villa designed for couples seeking privacy, luxury, and crystal-clear waters.',
      highlights: 'Round-trip speedboat/seaplane transfers, floating breakfast, romantic candlelit beach dinner, snorkeling gear, and special honeymoon bed decor.',
      inclusions: 'Overwater Villa • All-Inclusive Meals • Airport Transfers • Honeymoon Perks',
      pricing: 'Starting ₹64,999 per person (Custom flight & villa upgrades available).'
    },
    'modal-p3': {
      title: 'Kashmir & Gulmarg Alpine Paradise Getaway',
      category: '🏔️ Domestic Mountain Tour',
      badgeClass: 'badge-purple',
      image: 'images/portfolio-mountain.jpg',
      overview: '5 Nights / 6 Days exploring Srinagar’s Mughal Gardens, Dal Lake houseboat living, snow-covered Gulmarg meadows, and serene Pahalgam valleys.',
      highlights: 'Complimentary 1-hour Shikara ride, private SUV for all mountain transfers, cozy heated hotels, and breakfast + dinner included every day.',
      inclusions: '4 Nights Hotel + 1 Night Houseboat • MAP Meals • Private SUV • Shikara Ride',
      pricing: 'Starting ₹21,499 per person (Seasonal Gondola slots assisted).'
    },
    'modal-p4': {
      title: 'Goa & Coastal 5★ Resort + Direct Flight Combo',
      category: '✈️ Flights & Luxury Stays',
      badgeClass: 'badge-amber',
      image: 'images/portfolio-flights-hotels.jpg',
      overview: '3 Nights / 4 Days effortless beach break combining discounted round-trip flights with handpicked oceanfront 5-star boutique resorts.',
      highlights: 'Instant confirmed flight tickets, airport pickup & drop, infinity pool access, lavish buffet breakfast, and flexible date rescheduling support.',
      inclusions: 'Return Flights • 5★ Beach Resort • Airport Transfers • Daily Breakfast',
      pricing: 'Save up to 22% compared to booking flights and resorts separately.'
    },
    'modal-p5': {
      title: 'Dubai Skyline, Desert Safari & Marina Cruise',
      category: '🌍 International City Luxury',
      badgeClass: 'badge-cyan',
      image: 'images/portfolio-international.jpg',
      overview: '4 Nights / 5 Days packed with iconic Dubai experiences, shopping districts, golden desert thrills, and glamorous evening cruises.',
      highlights: 'Tourist e-visa filing, Burj Khalifa At The Top tickets, 4x4 dune bashing with BBQ dinner, Marina Dhow Cruise, and guided city tour.',
      inclusions: 'E-Visa • 4★ Central Hotel • Desert Safari • Marina Cruise • Transfers',
      pricing: 'Starting ₹42,999 per person (Add Abu Dhabi Ferrari World on request).'
    },
    'modal-p6': {
      title: 'Family, Wedding & Corporate Group Travel Desk',
      category: '✈️ Wholesale Group Booking',
      badgeClass: 'badge-amber',
      image: 'images/portfolio-flights-hotels.jpg',
      overview: 'Dedicated end-to-end travel logistics for 10 to 200+ travelers including destination weddings, corporate offsites, and multi-generational family reunions.',
      highlights: 'Locked wholesale group airfares, adjacent hotel room blocks, luxury coaches, event coordination, and transparent GST billing.',
      inclusions: 'Group Airfares • Block Hotels • Private Coaches • Dedicated Manager • GST Invoice',
      pricing: 'Instant custom proposal on WhatsApp based on headcount and route.'
    }
  };

  quickViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const modalId = btn.getAttribute('data-modal');
      const data = itineraryData[modalId];

      if (data && modalBackdrop && modalContent) {
        const waBrief = `Hi Shiv Travels! I want details for the package: ${data.title} (Code: SHIV 10%).`;
        modalContent.innerHTML = `
          <div class="modal-tag ${data.badgeClass}">${data.category}</div>
          <h3>${data.title}</h3>

          <div style="border-radius: 12px; overflow: hidden; margin-bottom: 20px; aspect-ratio: 16/9;">
            <img src="${data.image}" alt="${data.title}" style="width:100%; height:100%; object-fit:cover;" />
          </div>

          <div class="modal-section">
            <h4>Trip Overview</h4>
            <p>${data.overview}</p>
          </div>

          <div class="modal-section">
            <h4>Key Highlights</h4>
            <p>${data.highlights}</p>
          </div>

          <div class="modal-section">
            <h4>Package Inclusions</h4>
            <p style="font-family: var(--font-mono); color: var(--accent-gold);">${data.inclusions}</p>
          </div>

          <div class="modal-section">
            <h4>Pricing &amp; Offer</h4>
            <p style="font-weight: 700; color: var(--text-primary);">${data.pricing}</p>
          </div>

          <div class="modal-actions">
            <a href="${WA_BASE_URL}"
               target="_blank"
               rel="noopener noreferrer"
               class="btn primary full"
               id="modalWaBookBtn">
              💬 Book This Itinerary on WhatsApp &rarr;
            </a>
          </div>
        `;

        const modalWaBookBtn = document.getElementById('modalWaBookBtn');
        if (modalWaBookBtn) {
          modalWaBookBtn.addEventListener('click', () => copyTripBrief(waBrief));
        }

        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeModal = () => {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ------------------------------------------------------------------------
  // 5. INTERACTIVE TRIP ESTIMATOR & SCOPE BUILDER
  // ------------------------------------------------------------------------
  const serviceBtns = document.querySelectorAll('#serviceOptions .est-btn');
  const scaleBtns = document.querySelectorAll('#scaleOptions .est-btn');
  const speedBtns = document.querySelectorAll('#speedOptions .est-btn');

  const specText = document.getElementById('estSpecText');
  const priceDisplay = document.getElementById('estPriceDisplay');
  const estWhatsAppTrigger = document.getElementById('estWhatsAppTrigger');

  let currentEst = {
    service: 'domestic',
    serviceTitle: 'Domestic Holiday Tour',
    basePrice: 15000,
    scale: 'comfort',
    scaleName: '3★ Boutique Comfort',
    scaleMultiplier: 1.0,
    speed: 'short',
    speedName: '3–4 Nights Getaway',
    speedMultiplier: 1.0
  };

  let latestWaMsg = '';

  function updateEstimator() {
    const rawPrice = Math.round(currentEst.basePrice * currentEst.scaleMultiplier * currentEst.speedMultiplier);
    const inrFormatted = rawPrice.toLocaleString('en-IN');
    const usdEstimate = Math.round(rawPrice / 83);

    if (specText) {
      specText.textContent = `${currentEst.serviceTitle} • ${currentEst.scaleName} • ${currentEst.speedName}`;
    }

    if (priceDisplay) {
      priceDisplay.textContent = `₹${inrFormatted} / $${usdEstimate}`;
    }

    latestWaMsg = `Hi Shiv Travels! I want to book this trip (Offer: SHIV 10%):
• Package: ${currentEst.serviceTitle}
• Stay Tier: ${currentEst.scaleName}
• Duration: ${currentEst.speedName}
• Estimated Budget: ₹${inrFormatted} ($${usdEstimate})
Please share the best itinerary and discounted quote!`;

    if (estWhatsAppTrigger) {
      estWhatsAppTrigger.href = WA_BASE_URL;
    }
  }

  if (estWhatsAppTrigger) {
    estWhatsAppTrigger.addEventListener('click', () => {
      if (latestWaMsg) copyTripBrief(latestWaMsg);
    });
  }

  serviceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      serviceBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentEst.service = btn.getAttribute('data-service');
      currentEst.serviceTitle = btn.getAttribute('data-title');
      currentEst.basePrice = parseFloat(btn.getAttribute('data-base')) || 15000;
      updateEstimator();
    });
  });

  scaleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      scaleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentEst.scale = btn.getAttribute('data-scale');
      currentEst.scaleName = btn.getAttribute('data-scale-name');
      currentEst.scaleMultiplier = parseFloat(btn.getAttribute('data-multiplier')) || 1.0;
      updateEstimator();
    });
  });

  speedBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      speedBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentEst.speed = btn.getAttribute('data-speed');
      currentEst.speedName = btn.getAttribute('data-speed-name');
      currentEst.speedMultiplier = parseFloat(btn.getAttribute('data-multiplier')) || 1.0;
      updateEstimator();
    });
  });

  updateEstimator();

  // ------------------------------------------------------------------------
  // 6. CONTACT SECTION PRESET TOPIC BUTTONS
  // ------------------------------------------------------------------------
  const presetBtns = document.querySelectorAll('.preset-btn');
  const directConnectBtn = document.getElementById('directConnectBtn');
  let selectedTopicMsg = 'Hi Shiv Travels! I want to plan my next trip and claim the 10% OFF welcome offer.';

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => {
        b.style.borderColor = 'var(--border-light)';
        b.style.background = '#ffffff';
      });
      btn.style.borderColor = 'var(--accent-gold)';
      btn.style.background = '#fef3c7';

      const topic = btn.getAttribute('data-topic');
      selectedTopicMsg = `Hi Shiv Travels! I would like to inquire about ${topic} (Code: SHIV 10%).`;
      if (directConnectBtn) {
        directConnectBtn.href = WA_BASE_URL;
      }
    });
  });

  if (directConnectBtn) {
    directConnectBtn.addEventListener('click', () => {
      copyTripBrief(selectedTopicMsg);
    });
  }

  // ------------------------------------------------------------------------
  // 7. FAQ ACCORDION INTERACTION
  // ------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
            const otherBtn = other.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        if (isActive) {
          item.classList.remove('active');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // ------------------------------------------------------------------------
  // 8. FLOATING WHATSAPP BUTTON VISIBILITY
  // ------------------------------------------------------------------------
  const floatingDock = document.getElementById('floatingDock');
  if (floatingDock) {
    floatingDock.style.opacity = '1';
    floatingDock.style.visibility = 'visible';
  }

});
