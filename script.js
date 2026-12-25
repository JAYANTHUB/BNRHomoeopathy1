/**
 * B.N.R. HOMOEOPATHY — Interactive UI Scripts
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1b. Explicit auto-start for top poster carousel (with fallback if Bootstrap JS is unavailable)
  const topPosterEl = document.getElementById('topPosterCarousel');
  if (topPosterEl) {
    if (window.bootstrap && window.bootstrap.Carousel) {
      const posterCarousel = window.bootstrap.Carousel.getOrCreateInstance(topPosterEl, {
        interval: 4000,
        ride: 'carousel',
        pause: 'hover',
        wrap: true,
      });
      posterCarousel.cycle();
    } else {
      const slides = topPosterEl.querySelectorAll('.carousel-item');
      let idx = 0;
      setInterval(() => {
        if (!slides.length) return;
        slides[idx].classList.remove('active');
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add('active');
      }, 4000);
    }
  }

  // 2. Gallery lightbox modal
  const imageModal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');

  if (imageModal && modalImage) {
    imageModal.addEventListener('show.bs.modal', (event) => {
      const opener = event.relatedTarget;
      if (!opener) return;

      const imageUrl = opener.getAttribute('data-bs-image-url') || '';
      const imgInside = opener.querySelector('img');
      const caption =
        opener.getAttribute('data-bs-caption') ||
        (imgInside ? imgInside.getAttribute('alt') : '') ||
        'B.N.R. Homoeopathy Clinic';

      modalImage.src = imageUrl;
      modalImage.alt = caption;
      if (modalCaption) {
        modalCaption.textContent = caption;
      }
    });
  }

  // 3. Gallery filter pills
  const filterButtons = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll('[data-gallery-category]');

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-gallery-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        galleryItems.forEach((item) => {
          const cat = item.getAttribute('data-gallery-category');
          const show = target === 'all' || cat === target;
          item.classList.toggle('d-none', !show);
        });
      });
    });
  }

  // 4. WhatsApp Appointment & Contact Form Handler (static-site friendly)
  function attachWhatsAppForm(formId, feedbackId, isAppointment) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const date = (data.get('date') || '').toString().trim();
      const time = (data.get('time') || '').toString().trim();
      const type = (data.get('type') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      const lines = isAppointment
        ? [
            'Hello Dr. Kishor Kumar (B.N.R. Homoeopathy),',
            'I would like to book an appointment:',
            `Name: ${name}`,
            `Phone: ${phone}`,
            email ? `Email: ${email}` : '',
            type ? `Visit Type: ${type}` : '',
            date ? `Preferred Date: ${date}` : '',
            time ? `Preferred Time: ${time}` : '',
            message ? `Concern: ${message}` : '',
          ].filter(Boolean)
        : [
            'Hello B.N.R. Homoeopathy Clinic,',
            `Name: ${name}`,
            phone ? `Phone: ${phone}` : '',
            email ? `Email: ${email}` : '',
            `Message: ${message}`,
          ].filter(Boolean);

      const waUrl = `https://wa.me/917004370672?text=${encodeURIComponent(lines.join('\n'))}`;

      if (feedback) {
        feedback.innerHTML = `
          <div class="alert border-0 shadow-sm mt-3" style="background:#f5efe0;color:#0d1b2f;border-left:4px solid #d4af37 !important;">
            <div class="fw-bold mb-1"><i class="bi bi-check-circle-fill text-success me-1"></i> Request Ready to Send</div>
            <p class="small mb-2">Click below to confirm directly with Dr. Kishor Kumar on WhatsApp or call +91 7004370672.</p>
            <div class="d-flex flex-wrap gap-2">
              <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-gold">
                <i class="bi bi-whatsapp me-1"></i> Send on WhatsApp
              </a>
              <a href="tel:+917004370672" class="btn btn-sm btn-navy">
                <i class="bi bi-telephone me-1"></i> Call Clinic
              </a>
            </div>
          </div>
        `;
      }

      window.open(waUrl, '_blank', 'noopener');
    });
  }

  attachWhatsAppForm('appointment-form', 'appointment-feedback', true);
  attachWhatsAppForm('quickBookingForm', 'quick-booking-feedback', true);
  attachWhatsAppForm('contact-form', 'contact-feedback', false);
});
