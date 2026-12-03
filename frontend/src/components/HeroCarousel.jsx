import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/product.css';

const HERO_SLIDES = [
  {
    badge: 'New Arrival',
    titleMain: 'Sound that goes',
    titleAccent: 'everywhere with you',
    description:
      'Discover our latest collection of noise-cancelling audio gear engineered for crisp studio sound and all-day comfort.',
    ctaText: 'Discover Collection',
    ctaLink: '/shop?q=Electronics',
    image: '/hero-headphones.jpg',
    alt: 'Matte black and orange wireless headphones'
  },
  {
    badge: 'Best Seller',
    titleMain: 'Smart style built',
    titleAccent: 'for every move',
    description:
      'Track workouts, stay connected, and elevate your everyday essentials with precision wearables and modern tech.',
    ctaText: 'Explore Wearables',
    ctaLink: '/shop?q=Watch',
    image: '/hero-watch.jpg',
    alt: 'Navy blue smartwatch with orange accent'
  },
  {
    badge: 'Curated Pick',
    titleMain: 'Everyday carry',
    titleAccent: 'crafted to last',
    description:
      'Minimalist silhouettes, durable finishes, and effortless utility designed for workdays, commutes, and weekend trips.',
    ctaText: 'Shop Accessories',
    ctaLink: '/shop?q=Accessories',
    image: '/hero-backpack.jpg',
    alt: 'Navy blue minimalist backpack with orange accents'
  }
];

const HeroCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section
      className="hero-showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured promotions"
    >
      {/* Seamless Studio Visual Backdrop */}
      <div className="hero-bg-layer" key={`bg-${activeSlide}`}>
        <img src={slide.image} alt={slide.alt} className="hero-bg-visual" />
        <div className="hero-bg-fade" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <div className="hero-showcase-grid" key={`content-${activeSlide}`}>
        <div className="hero-showcase-left">
          <span className="hero-pill-badge">
            <span className="hero-pill-dot" />
            <span>{slide.badge}</span>
          </span>

          <h1 className="hero-showcase-title">
            {slide.titleMain}{' '}
            <span className="hero-title-accent">{slide.titleAccent}</span>
          </h1>

          <p className="hero-showcase-desc">{slide.description}</p>

          <div className="hero-cta-row">
            <Link to={slide.ctaLink} className="btn hero-pill-btn">
              <span>{slide.ctaText}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          <div className="hero-trust-strip">
            <div className="hero-trust-item">
              <span className="hero-trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </span>
              <div>
                <strong>Fast Delivery</strong>
                <span>Pan-India Shipping</span>
              </div>
            </div>

            <div className="hero-trust-item">
              <span className="hero-trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </span>
              <div>
                <strong>Secure Payment</strong>
                <span>100% Protected</span>
              </div>
            </div>

            <div className="hero-trust-item">
              <span className="hero-trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
              </span>
              <div>
                <strong>Customer Support</strong>
                <span>24/7 Assistance</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile inline visual fallback */}
        <div className="hero-mobile-visual">
          <img src={slide.image} alt={slide.alt} />
        </div>
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        onClick={handleNext}
        aria-label="Next slide"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      <div className="hero-dots" role="tablist" aria-label="Slide pagination">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.badge}
            type="button"
            role="tab"
            className={`hero-dot ${idx === activeSlide ? 'active' : ''}`}
            onClick={() => setActiveSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            aria-selected={idx === activeSlide}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
