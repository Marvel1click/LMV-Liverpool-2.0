'use client';

import type { FormEvent } from 'react';
import type { StaticImageData } from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import Logo from '../public/images/logo.webp';
import Heroimg from '../public/images/hero.webp';
import Aboutusimg from '../public/images/aboutus.webp';
import Gallery1 from '../public/images/gallery1.webp';
import Gallery2 from '../public/images/gallery2.webp';
import Gallery3 from '../public/images/gallery3.webp';
import Gallery4 from '../public/images/gallery4.webp';
import Gallery5 from '../public/images/gallery5.webp';
import Gallery6 from '../public/images/gallery6.webp';
import { buildMailtoHref, buildSmsHref, CONTACT, type CallbackRequest } from '../lib/callback';
import { INSTAGRAM_URL } from '../lib/site';

type ServicePackage = {
  title: string;
  eyebrow: string;
  description: string;
  price: string;
  icon: string;
  image: StaticImageData;
  bullets: string[];
};

type GalleryStory = {
  title: string;
  location: string;
  result: string;
  image: StaticImageData;
  alt: string;
};

const containerClass = 'mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-10';

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const heroProof = [
  { icon: 'ri-shield-check-line', label: 'Fully insured', detail: 'Care you can trust' },
  { icon: 'ri-star-line', label: 'Premium products', detail: 'Professional-grade finish' },
  { icon: 'ri-calendar-check-line', label: 'Flexible booking', detail: 'Available 6 days a week' },
];

const proofMetrics = [
  { icon: 'ri-award-line', value: '28+', label: 'Years experience', detail: 'Professional expertise' },
  { icon: 'ri-map-pin-line', value: 'Liverpool', label: 'Mobile service', detail: 'City and surrounding areas' },
  { icon: 'ri-time-line', value: '6 days', label: 'A week', detail: 'Appointments built around you' },
  { icon: 'ri-shield-star-line', value: 'Insured', label: 'Detailing work', detail: 'Peace of mind on every booking' },
];

const servicePackages: ServicePackage[] = [
  {
    title: 'Exterior Wash',
    eyebrow: 'Maintenance clean',
    description: 'A careful contact wash for drivers who want a sharp finish without losing half a day.',
    price: 'From £25',
    icon: 'ri-car-line',
    image: Gallery1,
    bullets: ['Safe wash method', 'Wheels and arches', 'Towel dry finish'],
  },
  {
    title: 'Interior Detail',
    eyebrow: 'Cabin reset',
    description: 'Seats, carpets, trim, vents, and touchpoints cleaned for a fresher daily drive.',
    price: 'From £35',
    icon: 'ri-dashboard-line',
    image: Gallery3,
    bullets: ['Vacuum and plastics', 'Seat and mat refresh', 'Odour-conscious clean'],
  },
  {
    title: 'Full Valet',
    eyebrow: 'Most requested',
    description: 'Interior and exterior care in one visit, ideal before sale, return, or a big week.',
    price: 'From £60',
    icon: 'ri-vip-diamond-line',
    image: Gallery4,
    bullets: ['Exterior wash', 'Interior detail', 'Finish inspection'],
  },
  {
    title: 'Paint Correction',
    eyebrow: 'Gloss restoration',
    description: 'Machine polishing to reduce dullness, light defects, and tired paintwork.',
    price: 'From £120',
    icon: 'ri-magic-line',
    image: Gallery2,
    bullets: ['Paint assessment', 'Machine polish', 'Protection advice'],
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Tell us the vehicle',
    copy: 'Share the make, condition, location, and the finish you want. We recommend the right package.',
  },
  {
    step: '02',
    title: 'We arrive prepared',
    copy: 'LMV brings the products, equipment, and experience needed for your selected service.',
  },
  {
    step: '03',
    title: 'Inspect the result',
    copy: 'Every booking ends with a final walkaround so the work is checked before we leave.',
  },
];

const galleryStories: GalleryStory[] = [
  {
    title: 'Gloss restored on dark paintwork',
    location: 'Liverpool City Centre',
    result: 'Exterior wash and finish care brought depth back to a high-gloss black vehicle.',
    image: Gallery1,
    alt: 'Front of a black Bentley with a glossy finish and an LMV number plate',
  },
  {
    title: 'Paint correction for a sharper finish',
    location: 'Southport',
    result: 'Machine polishing improved clarity and prepared the paintwork for longer-lasting protection.',
    image: Gallery2,
    alt: 'Blue SEAT hatchback with glossy paintwork on a block-paved drive',
  },
  {
    title: 'Interior reset for daily use',
    location: 'Woolton',
    result: 'Cabin touchpoints, carpets, and trim were deep cleaned for a cleaner, more comfortable drive.',
    image: Gallery3,
    alt: 'Clean front cabin, dashboard and centre console of a car',
  },
  {
    title: 'Full valet before a sale',
    location: 'Aigburth',
    result: 'A complete inside-and-out service prepared the vehicle for photography and handover.',
    image: Gallery4,
    alt: 'Clean quilted leather front seats and floor mat',
  },
  {
    title: 'Convenient mobile appointment',
    location: 'Merseyside',
    result: 'The customer stayed on schedule while LMV completed the valet at their location.',
    image: Gallery5,
    alt: 'Clean rear seats and roof lining inside a car',
  },
  {
    title: 'Regular care for a working vehicle',
    location: 'Liverpool suburbs',
    result: 'A practical maintenance visit kept the vehicle presentable for client-facing work.',
    image: Gallery6,
    alt: 'White car covered in wash foam in a car park',
  },
];

const reasons = [
  {
    icon: 'ri-shield-check-line',
    title: 'Insured mobile service',
    copy: 'Professional vehicle care at your home or workplace with sensible safeguards in place.',
  },
  {
    icon: 'ri-flask-line',
    title: 'Product-led results',
    copy: 'The right products and methods are chosen for paintwork, wheels, interiors, and trim.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Direct, practical advice',
    copy: 'You get clear recommendations based on your vehicle, budget, and how it is used.',
  },
];

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

// The server assumes reduced motion, so nothing moves until the browser says it may.
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeStory, setActiveStory] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState(servicePackages[2].title);
  const [openedWith, setOpenedWith] = useState<'email' | 'text' | null>(null);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    firstMenuLinkRef.current?.focus();

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    // The menu is hidden on wide screens, so close it rather than leave the page locked.
    const desktop = window.matchMedia('(min-width: 1280px)');
    const handleWidthChange = () => {
      if (desktop.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    desktop.addEventListener('change', handleWidthChange);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
      desktop.removeEventListener('change', handleWidthChange);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isSlideshowPlaying || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStory((current) => (current + 1) % galleryStories.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isSlideshowPlaying, prefersReducedMotion]);

  const activeGalleryStory = galleryStories[activeStory];

  const handleBookingClick = () => {
    window.location.href = 'tel:07956494838';
  };

  const scrollToSection = (targetId: string) => {
    setIsMobileMenuOpen(false);
    // Wait a frame so the page is no longer inert or scroll locked.
    window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      target?.focus({ preventScroll: true });
    });
  };

  const handleSmoothScroll = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    scrollToSection(targetId);
  };

  const handlePackageSelect = (packageTitle: string) => {
    setSelectedPackage(packageTitle);
    setOpenedWith(null);
  };

  const readRequest = (): CallbackRequest | null => {
    const form = formRef.current;
    if (!form || !form.reportValidity()) {
      return null;
    }

    const data = new FormData(form);
    const service = servicePackages.find((item) => item.title === selectedPackage);

    return {
      name: String(data.get('name') ?? ''),
      phone: String(data.get('phone') ?? ''),
      email: String(data.get('email') ?? ''),
      packageName: selectedPackage,
      packagePrice: service?.price,
      message: String(data.get('message') ?? ''),
    };
  };

  // Nothing is sent from this page. This opens the visitor's own email or messaging app with the message written.
  const openMessage = (channel: 'email' | 'text') => {
    const request = readRequest();
    if (!request) {
      return;
    }

    setOpenedWith(channel);
    window.location.href = channel === 'email' ? buildMailtoHref(request) : buildSmsHref(request);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openMessage('email');
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#050505] text-white selection:bg-[#d6ad3f]/30">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#d6ad3f] focus:px-4 focus:py-3 focus:font-bold focus:text-black"
      >
        Skip to content
      </a>

      <nav
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          isMobileMenuOpen
            ? 'h-[100dvh] border-white/10 bg-[#050505] py-5'
            : isScrolled
            ? 'border-white/10 bg-[#050505]/92 py-3 shadow-2xl shadow-black/30 backdrop-blur-xl'
            : 'border-white/10 bg-[#050505]/55 py-5 backdrop-blur-sm'
        }`}
        aria-label="Main navigation"
      >
        <div className={containerClass}>
          <div className="relative z-[70] flex items-center justify-between gap-5">
            <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="LMV Liverpool home">
              <Image src={Logo} alt="LMV Liverpool Mobile Valeting logo" width={118} height={44} className="h-11 w-auto" />
              <span className="hidden min-w-0 text-[0.68rem] font-semibold uppercase leading-5 tracking-[0.28em] text-white/75 sm:block">
                Liverpool <span className="text-[#d6ad3f]">Mobile</span> Valeting
              </span>
            </Link>

            <div className="hidden items-center gap-8 xl:flex">
              <Link href="/" className="nav-link text-[#d6ad3f]">
                Home
              </Link>
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} onClick={(event) => handleSmoothScroll(event, item.href.slice(1))} className="nav-link">
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-3 xl:flex">
              <Link href="tel:07956494838" className="hidden text-sm font-semibold text-white/72 transition-colors hover:text-white xl:inline">
                07956 494 838
              </Link>
              <button type="button" onClick={handleBookingClick} className="btn-primary group min-h-11 px-5">
                <i className="ri-phone-line text-lg" aria-hidden="true" />
                Book Now
              </button>
            </div>

            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="relative z-[70] inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/8 text-white transition hover:border-[#d6ad3f]/70 hover:text-[#d6ad3f] xl:hidden"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-3-line'} text-2xl`} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`xl:hidden ${
            isMobileMenuOpen ? 'pointer-events-auto visible opacity-100' : 'pointer-events-none invisible opacity-0'
          } absolute inset-0 z-[60] overflow-y-auto bg-black pt-24 transition-opacity duration-300`}
        >
          <div className="mx-auto flex min-h-full max-w-md flex-col px-6 pb-8">
            <div className="space-y-2">
              <Link ref={firstMenuLinkRef} href="/" onClick={() => setIsMobileMenuOpen(false)} className="mobile-link text-[#d6ad3f]">
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(event) => handleSmoothScroll(event, item.href.slice(1))}
                  className="mobile-link"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto space-y-4 border-t border-white/10 pt-6">
              <p className="text-sm leading-6 text-white/62">Mobile valeting across Liverpool and surrounding areas.</p>
              <button type="button" onClick={handleBookingClick} className="btn-primary min-h-12 w-full">
                <i className="ri-phone-line text-lg" aria-hidden="true" />
                Call 07956 494 838
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main id="main" tabIndex={-1} inert={isMobileMenuOpen} className="focus:outline-none">
      <section id="home" className="relative min-h-[760px] overflow-hidden border-b border-white/10 pt-[5.5rem] sm:pt-24 lg:min-h-[720px] lg:pt-24 xl:min-h-[780px]">
        <div className="absolute inset-0">
          <Image
            src={Heroimg}
            alt="Luxury black car being washed during a professional mobile valet"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_center] opacity-78"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.92)_32%,rgba(5,5,5,0.56)_62%,rgba(5,5,5,0.28)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(214,173,63,0.18),transparent_34%),linear-gradient(180deg,rgba(5,5,5,0.10)_0%,#050505_94%)]" />
        </div>

        <div className={`${containerClass} relative z-10 flex min-h-[660px] flex-col justify-between gap-10 lg:min-h-[610px] xl:min-h-[670px]`}>
          <div className="max-w-4xl pt-8 sm:pt-10 lg:pt-8 xl:pt-14">
            <div className="reveal-up">
              <p className="eyebrow">Premium mobile valeting & detailing</p>
              <h1 className="mt-5 max-w-5xl text-balance text-[clamp(2.65rem,13vw,3.65rem)] font-black leading-[1.04] text-white sm:text-6xl lg:text-7xl">
                Showroom finish.
                <span className="block text-[#d6ad3f]">Right on your drive.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/72 sm:text-xl sm:leading-8">
                Professional mobile car valeting across Liverpool. From maintenance washes to full valets and paint correction,
                LMV brings experienced vehicle care to your home or workplace.
              </p>
            </div>

            <div className="reveal-up mt-7 flex flex-col gap-3 sm:flex-row lg:mt-8">
              <button type="button" onClick={handleBookingClick} className="btn-primary min-h-14 px-6 text-base sm:min-h-16 sm:px-7">
                <i className="ri-phone-line text-xl" aria-hidden="true" />
                <span>
                  Book your service
                  <span className="block text-xs font-semibold text-black/68">Call 07956 494 838</span>
                </span>
              </button>
              <button type="button" onClick={() => scrollToSection('gallery')} className="btn-secondary min-h-14 px-6 text-base sm:min-h-16 sm:px-7">
                <i className="ri-image-line text-xl" aria-hidden="true" />
                <span>
                  View our work
                  <span className="block text-xs font-semibold text-white/55">Recent results</span>
                </span>
              </button>
            </div>

            <div className="reveal-up mt-8 grid max-w-3xl gap-4 sm:grid-cols-3 lg:mt-9">
              {heroProof.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#d6ad3f]/45 bg-[#d6ad3f]/10 text-[#d6ad3f]">
                    <i className={`${item.icon} text-xl`} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] text-white">{item.label}</span>
                    <span className="mt-1 block text-sm text-white/58">{item.detail}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-up mb-8 grid overflow-hidden rounded-lg border border-white/16 bg-[#101010]/82 shadow-2xl shadow-black/40 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 xl:mb-10">
            {proofMetrics.map((metric) => (
              <div key={metric.label} className="group border-b border-white/10 p-4 transition-colors hover:bg-white/[0.04] sm:odd:border-r lg:border-b-0 lg:border-r lg:p-4 lg:last:border-r-0 xl:p-7">
                <div className="flex items-center gap-3 xl:gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[#d6ad3f]/45 text-[#d6ad3f] transition-transform duration-300 group-hover:-translate-y-1 lg:h-10 lg:w-10 xl:h-14 xl:w-14">
                    <i className={`${metric.icon} text-2xl lg:text-xl xl:text-3xl`} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="break-words text-2xl font-black text-white lg:text-xl xl:text-3xl">{metric.value}</div>
                    <div className="text-xs font-bold uppercase tracking-[0.18em] text-white/72 lg:text-[0.63rem] xl:text-xs">{metric.label}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/52 lg:mt-3 lg:text-xs lg:leading-5 xl:mt-4 xl:text-sm xl:leading-6">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" tabIndex={-1} className="section-shell bg-[#050505] focus:outline-none">
        <div className={containerClass}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Service packages</p>
              <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-white md:text-5xl">
                Tailored care for every vehicle.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/62">
              Choose a focused maintenance clean, a deep cabin reset, or a full detail package. Every service is mobile,
              practical, and built around the condition of your car.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {servicePackages.map((service) => {
              const isSelected = selectedPackage === service.title;

              return (
                <article
                  key={service.title}
                  className={`premium-card group overflow-hidden ${isSelected ? 'border-[#d6ad3f]/70 bg-[#17130a]' : ''}`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} service example`}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/18 bg-black/55 text-[#d6ad3f] backdrop-blur">
                      <i className={`${service.icon} text-xl`} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#d6ad3f]">{service.eyebrow}</p>
                        <h3 className="mt-2 text-xl font-black text-white">{service.title}</h3>
                      </div>
                      <span className="text-right text-lg font-black text-[#d6ad3f]">{service.price}</span>
                    </div>
                    <p className="mt-4 min-h-24 text-sm leading-6 text-white/58">{service.description}</p>
                    <ul className="mt-5 space-y-2 text-sm text-white/68">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2">
                          <i className="ri-check-line text-[#d6ad3f]" aria-hidden="true" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handlePackageSelect(service.title)}
                      className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] transition ${
                        isSelected
                          ? 'border-[#d6ad3f] bg-[#d6ad3f] text-black'
                          : 'border-white/14 text-white hover:border-[#d6ad3f]/70 hover:text-[#d6ad3f]'
                      }`}
                      aria-pressed={isSelected}
                    >
                      {isSelected ? 'Selected' : 'Choose package'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {processSteps.map((item) => (
              <div key={item.step} className="border-l border-[#d6ad3f]/45 bg-white/[0.025] p-5 sm:p-6">
                <span className="text-sm font-black text-[#d6ad3f]">{item.step}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/56">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" tabIndex={-1} className="section-shell border-y border-white/10 bg-[#090909] focus:outline-none">
        <div className={containerClass}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-white md:text-5xl">
                Recent detailing case studies.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/62">
              A portfolio-style view of the results LMV delivers across Liverpool, from quick refreshes to more involved
              correction and preparation work.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.24fr_0.76fr]">
            <div className="premium-card overflow-hidden p-0">
              <div className="relative h-full min-h-[360px] overflow-hidden sm:min-h-[430px]">
                <Image
                  key={activeGalleryStory.title}
                  src={activeGalleryStory.image}
                  alt={activeGalleryStory.alt}
                  fill
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/18 to-transparent" />
                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsSlideshowPlaying((playing) => !playing)}
                    className="absolute right-4 top-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/20 bg-black/70 px-4 text-sm font-bold text-white transition hover:border-[#d6ad3f] hover:text-[#d6ad3f]"
                  >
                    <i className={isSlideshowPlaying ? 'ri-pause-line' : 'ri-play-line'} aria-hidden="true" />
                    {isSlideshowPlaying ? 'Pause slideshow' : 'Play slideshow'}
                  </button>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#d6ad3f]">{activeGalleryStory.location}</p>
                  <h3 className="mt-3 max-w-2xl text-3xl font-black leading-tight text-white md:text-4xl">{activeGalleryStory.title}</h3>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">{activeGalleryStory.result}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3">
              {galleryStories.map((story, index) => (
                <button
                  key={story.title}
                  type="button"
                  onClick={() => {
                    setActiveStory(index);
                    setIsSlideshowPlaying(false);
                  }}
                  aria-pressed={activeStory === index}
                  className={`group grid grid-cols-[72px_1fr] gap-3 rounded-md border p-3 text-left transition sm:grid-cols-[88px_1fr] sm:gap-4 ${
                    activeStory === index
                      ? 'border-[#d6ad3f]/70 bg-[#d6ad3f]/10'
                      : 'border-white/10 bg-white/[0.025] hover:border-white/24 hover:bg-white/[0.05]'
                  }`}
                >
                  <span className="relative h-[4.5rem] overflow-hidden rounded-md sm:h-20">
                    <Image
                      src={story.image}
                      alt=""
                      fill
                      sizes="88px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span className="self-center">
                    <span className="block text-sm font-bold text-white">{story.title}</span>
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-[#d6ad3f]">{story.location}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" tabIndex={-1} className="section-shell bg-[#050505] focus:outline-none">
        <div className={`${containerClass} grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center`}>
          <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/12 bg-white/[0.03]">
            <Image
              src={Aboutusimg}
              alt="LMV mobile valeting equipment and vehicle detailing work"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-md border border-white/12 bg-black/72 p-5 backdrop-blur">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d6ad3f]">Liverpool based</p>
              <p className="mt-2 text-2xl font-black text-white">Mobile vehicle care that fits your day.</p>
            </div>
          </div>

          <div>
            <p className="eyebrow">Why choose LMV</p>
            <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-white md:text-5xl">
              Experienced car care with a practical mobile service.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/64">
              LMV Auto Detailing Liverpool combines 28+ years of valeting experience with the convenience of a mobile
              appointment. The service is built for drivers who want a clean, presentable, well-cared-for vehicle without
              the disruption of travelling to a unit.
            </p>

            <div className="mt-9 grid gap-4">
              {reasons.map((reason) => (
                <div key={reason.title} className="group grid grid-cols-[48px_1fr] gap-4 rounded-lg border border-white/10 bg-white/[0.025] p-5 transition hover:border-[#d6ad3f]/40 hover:bg-white/[0.05]">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#d6ad3f] text-black transition-transform duration-300 group-hover:-translate-y-1">
                    <i className={`${reason.icon} text-xl`} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-white">{reason.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-white/58">{reason.copy}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="instagram-heading" className="border-y border-white/10 bg-[#090909] py-14">
        <div className={`${containerClass} flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between`}>
          <div className="max-w-2xl">
            <h2 id="instagram-heading" className="text-balance text-3xl font-black leading-tight text-white md:text-4xl">
              See recent work on Instagram.
            </h2>
            <p className="mt-3 text-base leading-7 text-white/62">Photos of LMV’s valeting and detailing work.</p>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary min-h-14 px-6 text-base">
            <i className="ri-instagram-line text-xl" aria-hidden="true" />
            Visit Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section id="contact" tabIndex={-1} className="section-shell bg-[#050505] focus:outline-none">
        <div className={`${containerClass} grid gap-8 lg:grid-cols-[0.9fr_1.1fr]`}>
          <div className="premium-card p-6 sm:p-8">
            <p className="eyebrow">Book your valet</p>
            <h2 className="mt-4 text-balance text-4xl font-black leading-tight text-white md:text-5xl">
              Ready for a cleaner, sharper car?
            </h2>
            <p className="mt-6 text-base leading-7 text-white/62">
              Call directly for the fastest booking, or write up the vehicle details below and send them by email or text.
            </p>

            <div className="mt-8 space-y-4">
              <Link href="tel:07956494838" className="contact-line group">
                <span>
                  <i className="ri-phone-line text-xl" aria-hidden="true" />
                </span>
                <span>
                  <strong>Call LMV</strong>
                  <small>+44 7956 494 838</small>
                </span>
              </Link>
              <Link href="mailto:wardxxx@aol.com" className="contact-line group">
                <span>
                  <i className="ri-mail-line text-xl" aria-hidden="true" />
                </span>
                <span>
                  <strong>Email</strong>
                  <small>wardxxx@aol.com</small>
                </span>
              </Link>
              <div className="contact-line">
                <span>
                  <i className="ri-map-pin-line text-xl" aria-hidden="true" />
                </span>
                <span>
                  <strong>Service area</strong>
                  <small>Liverpool and surrounding areas</small>
                </span>
              </div>
            </div>
          </div>

          <div className="premium-card p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d6ad3f]">Selected package</p>
                <p className="mt-1 text-2xl font-black text-white">{selectedPackage}</p>
              </div>
              <button type="button" onClick={() => scrollToSection('services')} className="btn-secondary px-5 py-3 text-sm">
                Change package
              </button>
            </div>

            <p className="mb-6 text-sm leading-6 text-white/70" id="callback-help">
              This form does not send anything by itself. Fill it in, then choose to write an email or a text. It opens your
              own email or messaging app with the message already written, and you press send there. Prefer to talk? Call{' '}
              <a href="tel:07956494838" className="font-bold text-[#f3d675] underline underline-offset-4">
                {CONTACT.phoneDisplay}
              </a>
              .
            </p>

            <form ref={formRef} onSubmit={handleFormSubmit} className="grid gap-4" aria-describedby="callback-help">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="field-label">
                  <span>Your name</span>
                  <input type="text" name="name" autoComplete="name" required maxLength={80} className="field-input" placeholder="Jane Smith" />
                </label>
                <label className="field-label">
                  <span>Phone number</span>
                  <input type="tel" name="phone" autoComplete="tel" required maxLength={30} className="field-input" placeholder="07700 900123" />
                </label>
              </div>
              <label className="field-label">
                <span>Email address (optional)</span>
                <input type="email" name="email" autoComplete="email" maxLength={120} className="field-input" placeholder="you@example.com" />
              </label>
              <label className="field-label">
                <span>Package</span>
                <select value={selectedPackage} onChange={(event) => handlePackageSelect(event.target.value)} className="field-input">
                  {servicePackages.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title} - {service.price}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-label">
                <span>Vehicle and requirements</span>
                <textarea
                  name="message"
                  rows={5}
                  maxLength={1000}
                  className="field-input resize-none"
                  placeholder="Tell us the vehicle, location, condition, and preferred day."
                  required
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <button type="submit" className="btn-primary min-h-14 w-full text-base">
                  <i className="ri-mail-send-line text-lg" aria-hidden="true" />
                  Write the email
                </button>
                <button type="button" onClick={() => openMessage('text')} className="btn-secondary min-h-14 w-full text-base">
                  <i className="ri-chat-1-line text-lg" aria-hidden="true" />
                  Send as a text
                </button>
              </div>
              <div role="status" aria-live="polite">
                {openedWith && (
                  <p className="rounded-md border border-[#d6ad3f]/45 bg-[#d6ad3f]/10 p-4 text-sm leading-6 text-[#f3d675]">
                    {openedWith === 'email' ? 'Your email app should now be open' : 'Your messages app should now be open'} with
                    the message written. Nothing has been sent yet: press send there. If nothing opened, call LMV on{' '}
                    <a href="tel:07956494838" className="font-bold underline underline-offset-4">
                      {CONTACT.phoneDisplay}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      </main>

      <footer inert={isMobileMenuOpen} className="border-t border-white/10 bg-black py-10">
        <div className={`${containerClass} flex flex-col gap-8 md:flex-row md:items-center md:justify-between`}>
          <div className="max-w-xl">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src={Logo} alt="LMV Liverpool Mobile Valeting logo" width={118} height={44} className="h-11 w-auto" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/68">
                Liverpool <span className="text-[#d6ad3f]">Mobile</span> Valeting
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/46">
              Premium mobile car valeting and detailing across Liverpool. Professional, convenient, and focused on a clean
              finish you can see.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/12 text-white/70 transition hover:border-[#d6ad3f] hover:text-[#d6ad3f]"
              aria-label="LMV Liverpool Instagram"
            >
              <i className="ri-instagram-line text-xl" aria-hidden="true" />
            </Link>
            <Link href="tel:07956494838" className="btn-secondary px-5 py-3 text-sm">
              Call LMV
            </Link>
          </div>
        </div>
        <div className={`${containerClass} mt-8 border-t border-white/10 pt-6 text-sm text-white/55`}>
          <p>&copy; 2026 LMV Liverpool Mobile Valeting.</p>
          <a href="https://www.digitalmarvels.tech" className="mt-2 inline-block py-1 underline underline-offset-4 transition-colors hover:text-white">
            Built by Digital Marvels
          </a>
        </div>
      </footer>
    </div>
  );
}
