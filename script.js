// ===== COUNTDOWN TIMER =====
const wedding = new Date('2026-09-13T07:30:00+05:30').getTime();

function tick() {
  const remaining = Math.max(0, wedding - Date.now());
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor(remaining / 3600000) % 24,
    minutes: Math.floor(remaining / 60000) % 60,
    seconds: Math.floor(remaining / 1000) % 60,
  };
  Object.entries(values).forEach(([unit, value]) => {
    const element = document.getElementById(unit);
    if (element) {
      element.textContent = String(value).padStart(
        unit === 'days' ? 3 : 2,
        '0'
      );
    }
  });
}

tick();
const countdownInterval = setInterval(tick, 1000);

// ===== GALLERY ANIMATION ON SCROLL =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'slideInGallery 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe gallery items
document.querySelectorAll('.masonry--slide').forEach((item, index) => {
  item.style.opacity = '0';
  item.style.animation = 'none';
  item.style.animationDelay = `${index * 0.1}s`;
  observer.observe(item);
});

// ===== RSVP FORM HANDLING =====
const rsvpForm = document.getElementById('rsvpForm');
const rsvpSubmit = document.getElementById('rsvpSubmit');

if (rsvpForm) {
  rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const guestName = document.getElementById('guestName').value.trim();
    const guestCount = document.getElementById('guestCount').value;
    const attendance = document.getElementById('attendance').value;
    const message = document.getElementById('message').value.trim();

    // Validate form
    if (!guestName || !guestCount || !attendance) {
      alert('Please fill in all required fields');
      return;
    }

    // Create WhatsApp message
    const attendanceText = attendance === 'yes' ? 'YES' : attendance === 'no' ? 'NO' : 'MAYBE';
    const whatsappMessage = `*WEDDING RSVP - Sridhar & Monishha*

Name: ${guestName}
Number of Guests: ${guestCount}
Will Attend: ${attendanceText}
${message ? `Message: ${message}` : ''}

Wedding Date: 13 September 2026
Venue: SPS Mahal, Cuddalore`;

    // WhatsApp API URL
    const phoneNumber = '917503335593';
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Add animation to button
    rsvpSubmit.style.animation = 'none';
    rsvpSubmit.offsetHeight; // Trigger reflow
    rsvpSubmit.style.animation = 'slideInGallery 0.3s ease-out';

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Show success feedback
    const originalText = rsvpSubmit.innerHTML;
    rsvpSubmit.innerHTML = '<span class="rsvp-submit__icon">✓</span> SENT TO WHATSAPP';
    rsvpSubmit.style.background =
      'linear-gradient(135deg, #27ae60, #229954)';

    // Reset form
    setTimeout(() => {
      rsvpForm.reset();
      rsvpSubmit.innerHTML = originalText;
      rsvpSubmit.style.background =
        'linear-gradient(135deg, var(--burnt-orange), #d97757)';
    }, 3000);
  });
}

// ===== SMOOTH SCROLL FOR INTERNAL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#top') {
      // Let the browser handle smooth scroll
    }
  });
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
  document.body.style.opacity = '1';

  // Stagger hero content
  const heroContent = document.querySelector('.hero__content');
  const heroMessage = document.querySelector('.hero__message');

  if (heroContent) {
    heroContent.style.animation = 'fadeInUp 0.8s ease-out 0.3s backwards';
  }
  if (heroMessage) {
    heroMessage.style.animation = 'fadeInDown 0.8s ease-out backwards';
  }
});

// ===== INTERSECTION OBSERVER FOR SECTION ANIMATIONS =====
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      sectionObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
});

document.querySelectorAll('.section').forEach((section) => {
  sectionObserver.observe(section);
});

// ===== ANIMATION KEYFRAMES (Added via CSS) =====
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  body {
    opacity: 0;
    animation: fadeInUp 0.6s ease-out forwards;
  }
`;
document.head.appendChild(style);

// ===== PREFETCH ASSETS =====
function prefetchAssets() {
  const assets = [
    'WhatsApp%20Image%202026-08-29%20at%202.54.42%20PM.jpeg',
    'WhatsApp%20Image%202026-08-29%20at%202.54.56%20PM.jpeg',
    'WhatsApp%20Image%202026-08-29%20at%202.50.42%20PM%20(7).jpeg',
    'WhatsApp%20Image%202026-08-29%20at%202.50.41%20PM.jpeg',
    'WhatsApp%20Image%202026-08-29%20at%202.55.23%20PM.jpeg',
    'assets/location-qr.png',
  ];

  assets.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', prefetchAssets);
} else {
  prefetchAssets();
}

// ===== DYNAMIC HERO VISIBILITY ON SCROLL =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  const heroContent = document.querySelector('.hero__content');

  if (hero && heroContent) {
    const scrolled = window.scrollY;
    heroContent.style.opacity = Math.max(0, 1 - scrolled / 600);
  }
});

// ===== TABLET OPTIMIZATION =====
if (window.innerWidth <= 1024) {
  document.querySelectorAll('.event-card').forEach((card) => {
    card.addEventListener('click', function () {
      this.style.transform = 'scale(1.02)';
      setTimeout(() => {
        this.style.transform = '';
      }, 300);
    });
  });
}

console.log('✨ Wedding Invitation Website Loaded Successfully ✨');
