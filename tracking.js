/**
 * SOLARA Marketing & Analytics Event Tracking System
 * Integrates Google Analytics (GA4) and Meta Pixel (Facebook Pixel) Custom Events
 */

// Initialize Analytics Stubs if not loaded from third-party scripts
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
if (typeof fbq === 'undefined') {
  window.fbq = function() {
    window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments);
  };
  window.fbq.queue = [];
}

// Track Events Logger Helper
function trackMarketingEvent(eventName, eventParams = {}) {
  // 1. Log to console for local testing / production validation
  console.log(`[Analytics Event] Name: "${eventName}"`, eventParams);

  // 2. Google Analytics 4 Event Push
  gtag('event', eventName, eventParams);

  // 3. Meta Pixel Custom Event Push
  if (eventName === 'purchase_completed') {
    fbq('track', 'Purchase', {
      value: eventParams.value,
      currency: 'EGP',
      content_name: eventParams.product_name,
      content_ids: [eventParams.sku],
      content_type: 'product'
    });
  } else if (eventName === 'lead_form_start') {
    fbq('track', 'Lead', { content_category: 'checkout' });
  } else {
    fbq('trackCustom', eventName, eventParams);
  }
}

// Initialize event bindings once the page content is loaded
document.addEventListener('DOMContentLoaded', () => {
  
  // Track Pageview Event (Custom)
  trackMarketingEvent('page_view_solara', {
    product_sku: 'SCH1-450',
    product_name: 'The Riviera Trilby',
    referrer: document.referrer || 'direct'
  });

  // 1. Navigation and General CTA Click Tracking
  document.querySelectorAll('.nav-links a, .nav-cta, .hero-cta-group a').forEach(link => {
    link.addEventListener('click', () => {
      trackMarketingEvent('cta_click', {
        cta_text: link.textContent.trim(),
        destination: link.getAttribute('href'),
        section: link.closest('section') ? link.closest('section').id : 'header'
      });
    });
  });

  // 2. Personalization Customizer Tracking
  const nameInput = document.getElementById('configNameInput');
  if (nameInput) {
    let nameChangeTimeout;
    nameInput.addEventListener('input', (e) => {
      // Debounce inputs to prevent sending events on every keypress
      clearTimeout(nameChangeTimeout);
      nameChangeTimeout = setTimeout(() => {
        trackMarketingEvent('customize_name_change', {
          name_length: e.target.value.length,
          name_value: e.target.value.toUpperCase()
        });
      }, 1000);
    });
  }

  // Option Cards (Ribbon Styles)
  document.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', () => {
      const ribbonKey = card.getAttribute('data-ribbon');
      const ribbonLabel = card.querySelector('.swatch-label').textContent;
      trackMarketingEvent('select_ribbon', {
        ribbon_style: ribbonKey,
        ribbon_label: ribbonLabel
      });
    });
  });

  // Swatch Buttons (Thread Color)
  document.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const threadColor = btn.getAttribute('data-thread');
      const threadLabel = btn.getAttribute('title');
      trackMarketingEvent('select_thread', {
        thread_color: threadColor,
        thread_label: threadLabel
      });
    });
  });

  // 3. Upsell Checkbox Toggle
  const upsellCheckbox = document.getElementById('upsellCheckbox');
  if (upsellCheckbox) {
    upsellCheckbox.addEventListener('change', () => {
      trackMarketingEvent('upsell_toggle', {
        added_tote: upsellCheckbox.checked,
        upsell_value: 800,
        new_total: upsellCheckbox.checked ? 1250 : 450
      });
    });
  }

  // 4. Lead Form Start Tracking (focus on form controls)
  const formInputs = document.querySelectorAll('#orderForm input, #orderForm textarea');
  let formFocused = false;
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      if (!formFocused) {
        formFocused = true;
        trackMarketingEvent('lead_form_start', {
          form_id: 'orderForm',
          initial_field: input.id
        });
      }
    });
  });

  // 5. Purchase Event binding (executed inside app.js form success, but audited here)
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', () => {
      const isUpsell = document.getElementById('upsellCheckbox').checked;
      trackMarketingEvent('purchase_completed', {
        sku: 'SCH1-450',
        product_name: 'The Riviera Trilby',
        value: isUpsell ? 1250 : 450,
        currency: 'EGP',
        upsell_included: isUpsell
      });
    });
  }

  // 6. Interactive Hotspots tracking
  document.querySelectorAll('.hotspot-pin').forEach(pin => {
    pin.addEventListener('click', () => {
      const featureKey = pin.getAttribute('data-feature');
      trackMarketingEvent('view_feature_details', {
        feature_name: featureKey
      });
    });
  });
});
