document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. SCROLL EFFECT ON HEADER
     ========================================== */
  const header = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================
     2. NAME INPUT SYNCING & PREVIEW
     ========================================== */
  const heroInput = document.getElementById('heroNameInput');
  const heroPreview = document.getElementById('heroNamePreview');
  const configInput = document.getElementById('configNameInput');
  const configPreview = document.getElementById('configNameOverlay');
  const formCustomName = document.getElementById('formCustomName');

  function updateNames(value) {
    const uppercaseVal = value.toUpperCase() || 'SOLARA';
    
    // Update Hero Preview
    heroPreview.textContent = uppercaseVal;
    heroInput.value = value;

    // Update Configurator Preview
    configPreview.textContent = uppercaseVal;
    configInput.value = value;

    // Update Form hidden field
    formCustomName.value = uppercaseVal;
  }

  heroInput.addEventListener('input', (e) => updateNames(e.target.value));
  configInput.addEventListener('input', (e) => updateNames(e.target.value));

  /* ==========================================
     3. CINEMATIC VIDEO CONTROLS
     ========================================== */
  const video = document.getElementById('revealVideo');
  const audioToggle = document.getElementById('audioToggle');
  
  audioToggle.addEventListener('click', () => {
    if (video.muted) {
      video.muted = false;
      audioToggle.querySelector('span').textContent = 'Mute Sound';
      audioToggle.querySelector('svg').innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M23 9l-6 6M17 9l6 6" />
      `;
    } else {
      video.muted = true;
      audioToggle.querySelector('span').textContent = 'Unmute Sound';
      audioToggle.querySelector('svg').innerHTML = `
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      `;
    }
  });

  /* ==========================================
     4. INTERACTIVE IMAGES HOTSPOTS
     ========================================== */
  const pins = document.querySelectorAll('.hotspot-pin');
  const tooltip = document.getElementById('featureTooltip');
  const tooltipTitle = document.getElementById('tooltipTitle');
  const tooltipDesc = document.getElementById('tooltipDesc');

  const featureDetails = {
    jute: {
      title: "Hand-Twisted Jute & Pearl Embellishment",
      desc: "An organic halfa base wrapped in textured natural jute rope, hand-embellished with premium water-lustred glass pearls for a beachside romantic mood."
    },
    chain: {
      title: "Polished Gold-Toned Curb Chain",
      desc: "Adds a contemporary, high-fashion hardware detail that glints under the Mediterranean golden hour light. Corrosion-resistant against ocean salt."
    },
    trilby: {
      title: "The Signature Riviera Trilby Block",
      desc: "Features a structured indentation on the crown and a slightly downturned front brim, casting an editorial shadow over your vacation profile."
    },
    fringe: {
      title: "Signature Brim Fringe Detail",
      desc: "Delicately frayed raw straw borders evoke an artisanal, beachy lifestyle feel. Secured with a transparent nylon hem to prevent further unraveling."
    },
    interior: {
      title: "Luxury Interior Sweatband & Adjuster",
      desc: "Lined with a moisture-wicking premium sweatband. Features an hidden internal drawstring allowing you to adjust fit up to 2cm on breezy yacht trips."
    }
  };

  // Toggle tooltips on click
  pins.forEach(pin => {
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      const featureKey = pin.getAttribute('data-feature');
      const data = featureDetails[featureKey];

      if (data) {
        tooltipTitle.textContent = data.title;
        tooltipDesc.textContent = data.desc;
        tooltip.classList.add('active');
      }
    });

    // Hover preview (adds to responsive micro-interaction)
    pin.addEventListener('mouseenter', () => {
      const featureKey = pin.getAttribute('data-feature');
      const data = featureDetails[featureKey];
      if (data) {
        tooltipTitle.textContent = data.title;
        tooltipDesc.textContent = data.desc;
        tooltip.classList.add('active');
      }
    });
  });

  // Hide tooltip when clicking anywhere else
  document.addEventListener('click', () => {
    tooltip.classList.remove('active');
  });

  /* ==========================================
     5. LIVE CONFIGURATOR LAB
     ========================================== */
  const optionCards = document.querySelectorAll('.option-card');
  const configBaseImg = document.getElementById('configBaseImg');
  const labelRibbon = document.getElementById('labelRibbon');
  const formRibbonStyle = document.getElementById('formRibbonStyle');

  // Handle ribbon switching
  optionCards.forEach(card => {
    card.addEventListener('click', () => {
      // Deactivate all
      optionCards.forEach(c => c.classList.remove('active'));
      // Activate clicked
      card.classList.add('active');

      const ribbonKey = card.getAttribute('data-ribbon');
      const ribbonImg = card.getAttribute('data-img');
      const ribbonLabel = card.querySelector('.swatch-label').textContent;

      // Update image visual preview
      configBaseImg.style.opacity = 0;
      setTimeout(() => {
        configBaseImg.src = ribbonImg;
        configBaseImg.style.opacity = 1;
      }, 150);

      // Update labels & forms
      labelRibbon.textContent = ribbonLabel;
      formRibbonStyle.value = ribbonKey;
    });
  });

  // Handle thread color switching
  const swatchButtons = document.querySelectorAll('.swatch-btn');
  const labelThread = document.getElementById('labelThread');
  const formThreadColor = document.getElementById('formThreadColor');

  swatchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      swatchButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const threadColor = btn.getAttribute('data-thread');
      const threadLabel = btn.getAttribute('title');

      // Update preview color styling
      configPreview.className = 'embroidered-name-overlay'; // clear previous
      configPreview.classList.add(`thread-${threadColor}`);

      // Update labels & forms
      labelThread.textContent = threadLabel;
      formThreadColor.value = threadColor;
    });
  });

  /* ==========================================
     6. REVIEWS SLIDER (CAROUSEL)
     ========================================== */
  const slides = document.querySelectorAll('.review-slide');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

  // Autoplay reviews every 8 seconds
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 8000);

  /* ==========================================
     7. UPSELL & TOTAL PRICE CALCULATION
     ========================================== */
  const upsellToggle = document.getElementById('upsellToggle');
  const upsellCheckbox = document.getElementById('upsellCheckbox');
  const summaryTotal = document.getElementById('summaryTotal');
  const checkoutPrice = document.getElementById('checkoutPrice');
  const formTotalAmount = document.getElementById('formTotalAmount');

  let basePrice = 450;
  let upsellPrice = 800;

  function recalculateTotal() {
    let total = basePrice;
    if (upsellCheckbox.checked) {
      total += upsellPrice;
    }

    // Format text
    const formattedTotal = `EGP ${total}`;
    summaryTotal.textContent = formattedTotal;
    checkoutPrice.textContent = formattedTotal;
    formTotalAmount.value = total;
  }

  upsellCheckbox.addEventListener('change', recalculateTotal);
  upsellToggle.addEventListener('click', (e) => {
    if (e.target !== upsellCheckbox) {
      upsellCheckbox.checked = !upsellCheckbox.checked;
      recalculateTotal();
    }
  });

  /* ==========================================
     8. ORDER FORM SUBMISSION
     ========================================== */
  const orderForm = document.getElementById('orderForm');
  const successModal = document.getElementById('successModal');
  const successMsg = document.getElementById('successModalMsg');
  const closeModalBtn = document.getElementById('closeModalBtn');

  const submitBtn = document.getElementById('submitBtn');

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const clientName = document.getElementById('clientName').value;
    const clientPhone = document.getElementById('clientPhone').value;
    const clientAddress = document.getElementById('clientAddress').value;
    
    const embName = formCustomName.value;
    const ribbon = labelRibbon.textContent;
    const thread = labelThread.textContent;
    const finalAmount = formTotalAmount.value;

    const upsellText = upsellCheckbox.checked ? " (with matching Beach Tote)" : "";

    // Show loading spinner
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Build personalized victory text
    successMsg.innerHTML = `
      Dear <strong>${clientName}</strong>, your order for <strong>The Riviera Trilby</strong>${upsellText} has been verified.<br><br>
      <strong>Bespoke details:</strong><br>
      • Custom Name: <strong>"${embName}"</strong><br>
      • Ribbon Material: <strong>${ribbon}</strong><br>
      • Thread Finish: <strong>${thread}</strong><br><br>
      <strong>Total Cash on Delivery:</strong> EGP ${finalAmount}<br>
      <strong>Shipping details:</strong> We will ship to <strong>${clientAddress}</strong> in 3-5 business days. Our team will contact you at <strong>${clientPhone}</strong> shortly.
    `;

    // Simulate secure network confirmation for luxury UX
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      successModal.classList.add('active');
    }, 1500);
  });

  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    orderForm.reset();
    upsellCheckbox.checked = false;
    recalculateTotal();
  });

  /* ==========================================
     9. FAQ ACCORDION ACCORDION
     ========================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all first
      faqItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-panel').style.maxHeight = null;
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  // Mobile menu click (anchor scroll convenience)
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');

  menuBtn.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = 'var(--color-sand-light)';
      navLinks.style.padding = '20px';
      navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
      navLinks.style.gap = '20px';
    }
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
      }
    });
  });

});
