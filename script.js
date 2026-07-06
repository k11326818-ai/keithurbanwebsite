const menuButton = document.getElementById('menuButton');
const siteNav = document.getElementById('siteNav');
const scrollTopButton = document.getElementById('scrollTopButton');

if (menuButton && siteNav) {
  menuButton.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
    });
  });
}

if (scrollTopButton) {
  const toggleScrollTopButton = () => {
    if (window.scrollY > 300) {
      scrollTopButton.classList.add('visible');
    } else {
      scrollTopButton.classList.remove('visible');
    }
  };

  toggleScrollTopButton();
  window.addEventListener('scroll', toggleScrollTopButton, { passive: true });
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const newsletterForm = document.getElementById('newsletterForm');
const formMessage = document.getElementById('formMessage');

if (newsletterForm && formMessage) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const emailValue = emailInput ? emailInput.value.trim() : '';

    if (!emailValue) {
      formMessage.textContent = 'Please enter your email address.';
      return;
    }

    formMessage.textContent = `Thanks for subscribing, ${emailValue}!`;
    newsletterForm.reset();
  });
}

const homeNewsletterForm = document.getElementById('homeNewsletterForm');
const homeFormMessage = document.getElementById('homeFormMessage');

if (homeNewsletterForm && homeFormMessage) {
  homeNewsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = homeNewsletterForm.querySelector('input[type="email"]');
    const emailValue = emailInput ? emailInput.value.trim() : '';

    if (!emailValue) {
      homeFormMessage.textContent = 'Please enter your email address.';
      return;
    }

    homeFormMessage.textContent = `Thanks for subscribing, ${emailValue}!`;
    homeNewsletterForm.reset();
  });
}

const banner = document.querySelector('.sliding-banner');
if (banner) {
  const slides = Array.from(banner.querySelectorAll('.slide'));
  const dots = Array.from(banner.querySelectorAll('.banner-dot'));
  let currentSlide = 0;

  const showSlide = (index) => {
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('active', slideIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });
    currentSlide = index;
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slide));
    });
  });

  setInterval(() => {
    const nextSlide = (currentSlide + 1) % slides.length;
    showSlide(nextSlide);
  }, 5000);
}

document.querySelectorAll('.ticket-button').forEach((button) => {
  button.addEventListener('click', () => {
    const options = button.parentElement.querySelector('.ticket-contact-options');
    if (options) {
      options.hidden = !options.hidden;
    }
  });
});

const shopHeroVisual = document.querySelector('.shop-hero-visual');
if (shopHeroVisual) {
  const slides = Array.from(shopHeroVisual.querySelectorAll('.shop-slide'));
  const dots = Array.from(shopHeroVisual.querySelectorAll('.shop-slide-dot'));
  let currentSlide = 0;

  const showShopSlide = (index) => {
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle('active', slideIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });
    currentSlide = index;
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showShopSlide(Number(dot.dataset.slide));
    });
  });

  if (slides.length > 1) {
    setInterval(() => {
      const nextSlide = (currentSlide + 1) % slides.length;
      showShopSlide(nextSlide);
    }, 4000);
  }
}

const zangiButton = document.getElementById('zangiButton');
if (zangiButton) {
  const params = new URLSearchParams(window.location.search);
  const selectedType = params.get('type');
  const amount = params.get('amount');
  const messageParts = ['Hello, I would like to contact the team'];

  if (selectedType) {
    messageParts.push(`I selected ${selectedType}`);
  }

  if (amount) {
    messageParts.push(`for $${amount}`);
  }

  zangiButton.href = 'https://services.zangi.com/dl/conversation/1966402299';
}

const paymentForm = document.getElementById('paymentForm');
const paymentFormMessage = document.getElementById('paymentFormMessage');
const paymentSelectionSummary = document.getElementById('paymentSelectionSummary');

if (paymentForm && paymentFormMessage) {
  const params = new URLSearchParams(window.location.search);
  const selectedType = params.get('type');
  const amount = params.get('amount');

  if (paymentSelectionSummary) {
    if (selectedType) {
      paymentSelectionSummary.innerHTML = `<strong>${decodeURIComponent(selectedType)}</strong><p>$${amount || '�'} selected for this payment request.</p>`;
    }
  }

  paymentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = paymentForm.querySelector('#cardName').value.trim();
    const cardNumber = paymentForm.querySelector('#cardNumber').value.trim();
    const expiry = paymentForm.querySelector('#cardExpiry').value.trim();
    const cvv = paymentForm.querySelector('#cardCvv').value.trim();
    const email = paymentForm.querySelector('#cardEmail').value.trim();
    const note = paymentForm.querySelector('#cardNote').value.trim();
    const selectedLabel = selectedType ? decodeURIComponent(selectedType) : 'General payment request';
    const selectedAmount = amount ? `$${amount}` : 'Amount not specified';

    const body = [
      `Name on card: ${name}`,
      `Card number: ${cardNumber}`,
      `Expiry date: ${expiry}`,
      `CVV: ${cvv}`,
      `Email: ${email}`,
      `Selection: ${selectedLabel}`,
      `Amount: ${selectedAmount}`,
      `Notes: ${note || 'No additional notes'}`
    ].join('\n');

    const mailtoUrl = `mailto:urbanmanagement511@gmail.com?subject=${encodeURIComponent('New debit card payment request')}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    paymentFormMessage.textContent = 'Opening your email app to send the payment details.';
  });
}

const buyNowButton = document.getElementById('buyNowButton');
const purchaseOptions = document.getElementById('purchase-options');

if (buyNowButton && purchaseOptions) {
  buyNowButton.addEventListener('click', () => {
    purchaseOptions.hidden = false;
    purchaseOptions.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

const productDetail = document.getElementById('productDetail');
if (productDetail) {
  const productTitleEl = document.getElementById('productTitle');
  const productPriceEl = document.getElementById('productPrice');
  const productDescriptionEl = document.getElementById('productDescription');
  const productImageEl = document.getElementById('productImage');
  const productKickerEl = document.getElementById('productKicker');
  const productMetaHeadingEl = document.getElementById('productMetaHeading');
  const productFeaturesEl = document.getElementById('productFeatures');
  const productSlug = new URLSearchParams(window.location.search).get('product') || 'tour-tee';

  const products = {
    'tour-tee': {
      title: 'Tour Tee',
      price: '$300',
      description: 'Classic fit cotton tee with a bold graphic for concert nights and everyday wear.',
      image: 'tee.webp',
      kicker: 'Limited drop',
      metaHeading: 'Included with every order',
      features: ['Official merch packaging', 'Premium cotton feel', 'Fast support from the official team']
    },
    'signature-hoodie': {
      title: 'Signature Hoodie',
      price: '$500',
      description: 'Soft heavyweight hoodie made for comfort, late nights, and a polished stage-ready look.',
      image: 'hoodie.jpg',
      kicker: 'New season essential',
      metaHeading: 'Why fans love it',
      features: ['Heavyweight fleece', 'Relaxed fit for everyday wear', 'Tour-inspired detailing']
    },
    'collector-poster': {
      title: 'Collector Poster',
      price: '$1000',
      description: 'A limited-edition print featuring a striking image from the latest era.',
      image: 'pot.webp',
      kicker: 'Collector piece',
      metaHeading: 'Perfect for your wall',
      features: ['Limited-edition print', 'Museum-quality finish', 'Ready to frame']
    }
  };

  const product = products[productSlug] || products['tour-tee'];

  if (productTitleEl) productTitleEl.textContent = product.title;
  if (productPriceEl) productPriceEl.textContent = product.price;
  if (productDescriptionEl) productDescriptionEl.textContent = product.description;
  if (productImageEl) {
    productImageEl.src = product.image;
    productImageEl.alt = product.title;
  }
  if (productKickerEl) productKickerEl.textContent = product.kicker;
  if (productMetaHeadingEl) productMetaHeadingEl.textContent = product.metaHeading;
  if (productFeaturesEl) {
    productFeaturesEl.innerHTML = product.features.map((feature) => `<li>${feature}</li>`).join('');
  }
  document.title = `${product.title} | Keith Urban`;
}

const fanCardType = document.getElementById('fanCardType');
const fanCardSummary = document.getElementById('fanCardSummary');
const fanCardButton = document.getElementById('fanCardButton');

const vipCardType = document.getElementById('vipCardType');
const vipCardSummary = document.getElementById('vipCardSummary');
const vipCardButton = document.getElementById('vipCardButton');

const meetCardType = document.getElementById('meetCardType');
const meetCardSummary = document.getElementById('meetCardSummary');
const meetCardButton = document.getElementById('meetCardButton');

const goldCardType = document.getElementById('goldCardType');
const goldCardSummary = document.getElementById('goldCardSummary');
const goldCardButton = document.getElementById('goldCardButton');

const platinumCardType = document.getElementById('platinumCardType');
const platinumCardSummary = document.getElementById('platinumCardSummary');
const platinumCardButton = document.getElementById('platinumCardButton');

const updateSummary = (typeEl, summaryEl, buttonEl, defaults, basePath) => {
  if (!typeEl || !summaryEl || !buttonEl) return;

  const type = typeEl.value;
  const amount = defaults.amounts[type] || defaults.amounts.default;
  const label = defaults[type] || type;
  const perks = defaults.perks[type] || defaults.perks.default;

  summaryEl.innerHTML = `<strong>${label}</strong><p>$${amount} � ${perks}</p>`;
  buttonEl.href = `${basePath}?type=${encodeURIComponent(type)}&amount=${amount}`;
};

if (fanCardType && fanCardSummary && fanCardButton) {
  const fanDefaults = {
    Classic: 'Classic Fan Card',
    Silver: 'Silver Fan Card',
    Gold: 'Gold Fan Card',
    amounts: {
      Classic: 200,
      Silver: 400,
      Gold: 600,
      default: 200
    },
    perks: {
      Classic: 'Includes newsletter updates and early access offers',
      Silver: 'Includes priority updates, exclusive offers, and early event access',
      Gold: 'Includes premium offers, VIP previews, and early ticket access',
      default: 'Includes newsletter updates and early access offers'
    }
  };

  const updateFanCardSummary = () => updateSummary(fanCardType, fanCardSummary, fanCardButton, fanDefaults, 'payment.html');
  fanCardType.addEventListener('change', updateFanCardSummary);
  updateFanCardSummary();
}

if (vipCardType && vipCardSummary && vipCardButton) {
  const vipDefaults = {
    VIP: 'VIP Membership',
    Premium: 'Premium Membership',
    Elite: 'Elite Membership',
    amounts: {
      VIP: 300,
      Premium: 500,
      Elite: 1000,
      default: 300
    },
    perks: {
      VIP: 'Includes priority ticket access and VIP merch perks',
      Premium: 'Includes premium entry benefits and exclusive merch',
      Elite: 'Includes elite event access and premium support',
      default: 'Includes priority ticket access and VIP merch perks'
    }
  };

  const updateVipCardSummary = () => updateSummary(vipCardType, vipCardSummary, vipCardButton, vipDefaults, 'payment.html');
  vipCardType.addEventListener('change', updateVipCardSummary);
  updateVipCardSummary();
}

if (meetCardType && meetCardSummary && meetCardButton) {
  const meetDefaults = {
    Standard: 'Standard Meet & Greet',
    Deluxe: 'Deluxe Meet & Greet',
    Ultimate: 'Ultimate Meet & Greet',
    amounts: {
      Standard: 1000,
      Deluxe: 1500,
      Ultimate: 2500,
      default: 1000
    },
    perks: {
      Standard: 'Includes meet-and-greet access and premium event benefits',
      Deluxe: 'Includes premium seating and a longer fan interaction',
      Ultimate: 'Includes premium seating, dedicated support, and a full backstage-style experience',
      default: 'Includes meet-and-greet access and premium event benefits'
    }
  };

  const updateMeetCardSummary = () => updateSummary(meetCardType, meetCardSummary, meetCardButton, meetDefaults, 'contact.html');
  meetCardType.addEventListener('change', updateMeetCardSummary);
  updateMeetCardSummary();
}

if (goldCardType && goldCardSummary && goldCardButton) {
  const goldDefaults = {
    Gold: 'Gold Fan Pass',
    Diamond: 'Diamond Fan Pass',
    Platinum: 'Platinum Fan Pass',
    amounts: {
      Gold: 1200,
      Diamond: 1800,
      Platinum: 2500,
      default: 1200
    },
    perks: {
      Gold: 'Includes premium seating priority and exclusive merch',
      Diamond: 'Includes priority lounge access and premium merch bundles',
      Platinum: 'Includes elevated lounge access and premium concierge benefits',
      default: 'Includes premium seating priority and exclusive merch'
    }
  };

  const updateGoldCardSummary = () => updateSummary(goldCardType, goldCardSummary, goldCardButton, goldDefaults, 'payment.html');
  goldCardType.addEventListener('change', updateGoldCardSummary);
  updateGoldCardSummary();
}

if (platinumCardType && platinumCardSummary && platinumCardButton) {
  const platinumDefaults = {
    Platinum: 'Platinum Experience',
    Prestige: 'Prestige Experience',
    Elite: 'Elite Experience',
    amounts: {
      Platinum: 2000,
      Prestige: 3000,
      Elite: 6000,
      default: 2000
    },
    perks: {
      Platinum: 'Includes luxury event perks and concierge support',
      Prestige: 'Includes elevated perks, premium seating, and dedicated service',
      Elite: 'Includes the highest-tier access, concierge support, and luxury hospitality',
      default: 'Includes luxury event perks and concierge support'
    }
  };

  const updatePlatinumCardSummary = () => updateSummary(platinumCardType, platinumCardSummary, platinumCardButton, platinumDefaults, 'contact.html');
  platinumCardType.addEventListener('change', updatePlatinumCardSummary);
  updatePlatinumCardSummary();
}

const mediaViewer = document.getElementById('mediaViewer');
const mediaViewerInner = document.getElementById('mediaViewerInner');
const mediaViewerClose = document.getElementById('mediaViewerClose');
const mediaViewerBackdrop = document.getElementById('mediaViewerBackdrop');
const galleryItems = document.querySelectorAll('.bio-gallery .gallery-item');

const closeMediaViewer = () => {
  if (!mediaViewer || !mediaViewerInner) return;

  const mediaElement = mediaViewerInner.querySelector('video');
  if (mediaElement) {
    mediaElement.pause();
    mediaElement.currentTime = 0;
  }

  mediaViewer.hidden = true;
  mediaViewerInner.innerHTML = '';
};

const openMediaViewer = ({ type, src, title, description }) => {
  if (!mediaViewer || !mediaViewerInner) return;

  mediaViewerInner.innerHTML = '';

  if (type === 'video') {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.src = src;
    video.setAttribute('aria-label', title || 'Video preview');
    mediaViewerInner.appendChild(video);
  } else {
    const image = document.createElement('img');
    image.src = src;
    image.alt = title || description || 'Gallery image';
    mediaViewerInner.appendChild(image);
  }

  mediaViewer.hidden = false;
};

if (galleryItems.length && mediaViewer) {
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const type = item.dataset.type || 'image';
      const src = item.dataset.src || item.querySelector('img')?.src;
      const title = item.dataset.title || item.querySelector('img')?.alt || 'Gallery item';
      const description = item.dataset.description || '';

      openMediaViewer({ type, src, title, description });
    });
  });
}

if (mediaViewerClose) {
  mediaViewerClose.addEventListener('click', closeMediaViewer);
}

if (mediaViewerBackdrop) {
  mediaViewerBackdrop.addEventListener('click', closeMediaViewer);
}

if (mediaViewer) {
  mediaViewer.addEventListener('click', (event) => {
    if (event.target === mediaViewer) {
      closeMediaViewer();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mediaViewer.hidden) {
      closeMediaViewer();
    }
  });
}
