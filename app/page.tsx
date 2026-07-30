"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Bath,
  CheckCircle2,
  Clock3,
  Droplets,
  Hammer,
  Menu,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

const heroImageSrc = "/images/about.jpeg";
const aboutImageSrc = "/images/about.jpeg";
const whatsappHref = "https://wa.me/27739183465";
const googleMapsHref = "https://maps.app.goo.gl/ei4hbTx2HUVhBWPJA";

const phoneNumber = "073 918 3465";
const phoneHref = "tel:+27739183465";
const email = "bbplumbing.handyman@yahoo.com";

const serviceGroups = [
  {
    title: "Plumbing",
    icon: <Droplets className="h-5 w-5" />,
    imageSrc: "/images/plumbing.avif",
    imageAlt: "Plumbing service image placeholder",
    items: ["Geyser", "Burst Pipe Repairs", "Blocked Drains", "Leaking Taps", "No Hot Water", "Valve Repairs"],
  },
  {
    title: "Handyman",
    icon: <Hammer className="h-5 w-5" />,
    imageSrc: "/images/handyman.avif",
    imageAlt: "Handyman service image placeholder",
    items: ["Roofing", "Waterproofing", "Ceilings", "Carpentry", "Tiling", "Electrical"],
  },
  {
    title: "Outdoor & Finishings",
    icon: <Sparkles className="h-5 w-5" />,
    imageSrc: "/images/pool.webp",
    imageAlt: "Outdoor and finishings service image placeholder",
    items: ["Garden Services", "Pool Pumps & Ponds", "Painting", "Paving"],
  },
];

const features = [
  {
    title: "Fast Response",
    description: "Quick callouts for urgent plumbing and handyman work across nearby service areas.",
    icon: <Clock3 className="h-5 w-5" />,
  },
  {
    title: "Reliable & Trusted",
    description: "A dependable local business focused on clear communication and professional service.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    title: "Quality Guaranteed",
    description: "Careful workmanship, practical fixes, and results built to last.",
    icon: <CheckCircle2 className="h-5 w-5" />,
  },
  {
    title: "Friendly & Professional",
    description: "Helpful service with respectful onsite conduct from quote to completion.",
    icon: <Sparkles className="h-5 w-5" />,
  },
];

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function isPlaceholder(value: string) {
  return value.trim().toLowerCase() === "replace this";
}


function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-bright">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p> : null}
    </div>
  );
}

function MotionSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function ServiceCard({
  title,
  icon,
  imageSrc,
  imageAlt,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  imageSrc?: string;
  imageAlt: string;
  items: string[];
}) {
  const hasImage = Boolean(imageSrc?.trim());

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-card"
    >
      <div className="aspect-[16/10] border-b border-slate-100 bg-slate-50">
        {hasImage ? (
          <div className="relative h-full w-full bg-white p-4 sm:p-5">
            <Image
              src={imageSrc as string}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-contain object-center p-2"
            />
          </div>
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(30,136,229,0.16),transparent_45%),linear-gradient(135deg,#eaf4ff_0%,#ffffff_56%,#fdf6f6_100%)] px-6 py-8 text-center">
            <div className="max-w-xs rounded-2xl border border-white/70 bg-white/80 px-4 py-5 shadow-sm backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-bright">Image placeholder</p>
              <h4 className="mt-2 text-base font-semibold text-slate-950">{title} image</h4>
              <p className="mt-2 text-sm leading-6 text-slate-600">Drop your photo in `public/images` and set the path here.</p>
            </div>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-bright">{icon}</div>
          <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
        </div>
        <ul className="mt-5 grid gap-3 text-sm text-slate-600">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

function PlaceholderImage({
  title,
  subtitle,
  className,
  src,
  priority = false,
}: {
  title: string;
  subtitle: string;
  className?: string;
  src: string;
  priority?: boolean;
}) {
  const baseClassName = `${className ?? ""} relative overflow-hidden`;

  if (!isPlaceholder(src)) {
    return (
      <div className={`${baseClassName} min-h-[320px] bg-white p-4 sm:min-h-[420px] sm:p-6`}>
        <Image
          src={src}
          alt={title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="rounded-[1.5rem] object-contain object-center p-2"
        />
      </div>
    );
  }

  return (
    <div
      className={`${baseClassName} min-h-[320px] bg-[radial-gradient(circle_at_top,rgba(30,136,229,0.18),transparent_40%),linear-gradient(135deg,#eaf4ff_0%,#ffffff_55%,#fdf6f6_100%)] p-4 sm:min-h-[420px] sm:p-6`}
      aria-label={title}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,59,117,0.05),rgba(11,59,117,0.16))]" />
      <div className="relative flex h-full min-h-[320px] items-end sm:min-h-[420px]">
        <div className="max-w-xs rounded-2xl border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-bright">Image placeholder</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function MobileMenu({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
      >
        <Menu className="h-5 w-5" />
        <span className="ml-2 text-sm font-semibold">Menu</span>
      </button>
    </div>
  );
}

export default function Page() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navShadow = useTransform(scrollY, [0, 18], ["0 0 0 rgba(0,0,0,0)", "0 16px 40px rgba(11,59,117,0.12)"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const contactLinks = [
    { label: "Call Now", href: phoneHref, icon: <Phone className="h-4 w-4" /> },
    { label: "WhatsApp", href: whatsappHref, icon: <MessageCircle className="h-4 w-4" /> },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(30,136,229,0.07),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f7fbff_100%)] text-slate-900">
      <motion.header
        style={{ boxShadow: navShadow }}
        className={`sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl transition-shadow ${
          scrolled ? "shadow-soft" : ""
        }`}
      >
        <div className="container-page">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="#home" className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-white shadow-sm">
                <Bath className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy">BB Plumbing</p>
                <p className="text-sm text-slate-500">Handy Man Services</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-600 transition hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={whatsappHref}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-bright/30 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 text-bright" />
                WhatsApp
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 rounded-2xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#092f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>

            <MobileMenu open={open} setOpen={setOpen} />
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              id="mobile-nav"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="border-t border-slate-200 bg-white lg:hidden"
            >
              <div className="container-page py-4">
                <nav className="grid gap-2" aria-label="Mobile navigation">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-4 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-50 hover:text-navy"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a
                    href={whatsappHref}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4 text-bright" />
                    WhatsApp
                  </a>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-sm"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>

      <section id="home" className="container-page pt-10 sm:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
              Open 24/7
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-6xl">
              BB Plumbing & Handy Man
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Your trusted Plumbing & Handyman experts.
              <span className="block text-slate-700">Available 24 Hours • Fast Response • Residential & Commercial.</span>
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-navy px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#092f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright focus-visible:ring-offset-2"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["24/7", "Emergency support"],
                ["Fast", "Responsive service"],
                ["Trusted", "Local workmanship"],
              ].map(([value, label]) => (
                <div key={value} className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="text-2xl font-semibold text-navy">{value}</div>
                  <div className="mt-1 text-sm text-slate-600">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -left-4 top-10 hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-card sm:block">
              24 hour service
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
              <PlaceholderImage
                title="Hero image"
                subtitle="Replace this with your preferred hero image. The layout is already optimized for a wide, premium service-business visual."
                src={heroImageSrc}
                priority
                className="relative"
              />
              <div className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm">
                Open 24/7
              </div>
              <div className="absolute bottom-4 left-4 rounded-2xl bg-navy/95 px-4 py-3 text-sm font-medium text-white shadow-card">
                Fast plumbing and handyman response across surrounding areas
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <MotionSection id="services" className="container-page pt-20 sm:pt-28">
        <SectionHeading
          eyebrow="Services"
          title="Plumbing and handyman services built for homes and businesses."
          description="A practical range of repair, maintenance, and improvement services with a premium, trustworthy presentation."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {serviceGroups.map((group) => (
            <ServiceCard
              key={group.title}
              title={group.title}
              icon={group.icon}
              imageSrc={group.imageSrc}
              imageAlt={group.imageAlt}
              items={group.items}
            />
          ))}
        </div>
      </MotionSection>

      <MotionSection className="container-page pt-20 sm:pt-28">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The right mix of speed, reliability, and careful workmanship."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-bright">
                {feature.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </MotionSection>

      <MotionSection id="about" className="container-page pt-20 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="order-2 lg:order-1">
            <PlaceholderImage
              title="About image"
              subtitle="Replace this with a business or team image. This block remains responsive and polished until you swap it."
              src={aboutImageSrc}
              className="relative rounded-[2rem] border border-slate-200 shadow-soft"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About"
              title="A local business focused on practical, high-quality service."
              description="BB Plumbing & Handy Man provides plumbing specialists, general handyman services, and dependable residential and commercial work with 24/7 availability, quality workmanship, and affordable pricing."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Local business",
                "Plumbing specialists",
                "General handyman services",
                "Residential and commercial work",
                "Available 24/7",
                "Quality workmanship",
                "Affordable pricing",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-bright" />
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="container-page pt-20 sm:pt-28">
        <div className="rounded-[2rem] bg-navy px-6 py-10 text-white shadow-soft sm:px-10 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">Emergency Callout</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Need Emergency Plumbing?</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
                We&apos;re available 24 hours a day for emergency plumbing and handyman services.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-base font-semibold text-navy transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>
              <a
                href={whatsappHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="contact" className="container-page pt-20 sm:pt-28">
        <SectionHeading
          eyebrow="Contact"
          title="Reach out for emergency repairs, maintenance, and project work."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-4">
            <a
              href={phoneHref}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-bright">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Phone</p>
                  <p className="text-lg font-semibold text-slate-950">{phoneNumber}</p>
                </div>
              </div>
            </a>

            <a
              href={`mailto:${email}`}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-bright">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Email</p>
                  <p className="text-lg font-semibold text-slate-950 break-all">{email}</p>
                </div>
              </div>
            </a>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-bright">
                  <Clock3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Business Hours</p>
                  <p className="text-lg font-semibold text-slate-950">Open 24 Hours</p>
                  <p className="text-sm text-slate-600">7 Days a Week</p>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
            <div className="flex min-h-[420px] flex-col justify-between bg-[linear-gradient(180deg,rgba(11,59,117,0.04),rgba(30,136,229,0.06))] p-6 sm:min-h-[520px]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bright">Service areas</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-950">Local support across major Gauteng service zones</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                  From Pretoria to Boksburg, Krugersdorp, Johannesburg suburbs, and the surrounding areas, we provide responsive plumbing and handyman services for homes, businesses, and emergency callouts.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                
                <a
                  href={googleMapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#092f5e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright focus-visible:ring-offset-2"
                >
                  <MapPin className="h-4 w-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      <footer className="mt-20 border-t border-slate-200 bg-white">
        <div className="container-page py-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <p className="text-xl font-semibold tracking-tight text-slate-950">BB Plumbing & Handy Man</p>
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
                Professional plumbing and handyman support for homes and businesses across surrounding areas.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Quick links</p>
              <div className="mt-4 grid gap-3 text-sm font-medium text-slate-600">
                <a href="#services" className="transition hover:text-navy">
                  Services
                </a>
                <a href="#about" className="transition hover:text-navy">
                  About
                </a>
                <a href="#contact" className="transition hover:text-navy">
                  Contact
                </a>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-navy">Contact</p>
              <div className="mt-4 grid gap-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-navy"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright © {new Date().getFullYear()} BB Plumbing & Handy Man. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href={phoneHref} className="font-medium text-slate-700 transition hover:text-navy">
                Call Now
              </a>
              <a href={whatsappHref} className="font-medium text-slate-700 transition hover:text-navy">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
