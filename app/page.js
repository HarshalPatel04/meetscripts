"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import BrandMarquee from "@/components/BrandMarquee";

const services = [
  {
    number: "01",
    title: "Graphics Design",
    headline: "Visual identities that stay memorable.",
    description:
      "Create a distinctive brand identity through thoughtful design and visual communication.",
    items: ["Branding", "Logo design", "Packaging", "Label design", "Post design"],
    href: "/services/design",
    layout:
      "lg:col-span-7 lg:col-start-1",
    theme: "bg-[#f4f4f2]",
    size: "text-4xl sm:text-5xl lg:text-6xl",
  },
  {
    number: "02",
    title: "Printing Solutions",
    headline: "Bring ideas into the real world.",
    description:
      "Make your brand tangible with quality printing and customised materials.",
    items: ["Brochures", "Visiting cards", "Pamphlets", "Flex banners"],
    href: "/services/printing",
    layout:
      "ml-auto lg:col-span-4 lg:col-start-9 lg:mt-20",
    theme: "bg-[#eeeeec]",
    size: "text-2xl sm:text-3xl",
  },
  {
    number: "03",
    title: "Video Animation",
    headline: "Stories worth watching.",
    description:
      "Capture attention through video production, motion graphics and animation.",
    items: ["Reels", "Video shooting", "2D", "3D", "AI animation"],
    href: "/services/video",
    layout:
      "lg:col-span-5 lg:col-start-2 lg:-mt-8",
    theme: "bg-[#f4f4f2]",
    size: "text-3xl sm:text-4xl lg:text-5xl",
  },
  {
    number: "04",
    title: "Website",
    headline: "Digital experiences built around you.",
    description:
      "Give your business a stronger digital presence with responsive, practical websites.",
    items: ["Static websites", "Dynamic websites", "E-commerce"],
    href: "/services/websites",
    layout:
      "ml-auto lg:col-span-6 lg:col-start-7 lg:mt-12",
    theme: "bg-[#eeeeec]",
    size: "text-3xl sm:text-4xl lg:text-5xl",
  },
  {
    number: "05",
    title: "Marketing",
    headline: "Make the right people notice.",
    description:
      "Build awareness and connect with your audience through focused marketing.",
    items: ["Social media", "Digital marketing", "SEO", "Google Ads", "Influencer marketing"],
    href: "/services/marketing",
    layout:
      "lg:col-span-7 lg:col-start-3 lg:mt-8",
    theme: "bg-[#f4f4f2]",
    size: "text-4xl sm:text-5xl lg:text-6xl",
  },
];

const projects = [
  {
    number: "01",
    title: "Digital experiences",
    category: "WEBSITE DESIGN",
    image: "/work/work-1.jpg",
    href: "/work",
  },
  {
    number: "02",
    title: "Brand & product visuals",
    category: "CREATIVE DESIGN",
    image: "/work/work-2.jpg",
    href: "/work",
  },
  {
    number: "03",
    title: "Visual campaigns",
    category: "CAMPAIGN CREATIVE",
    image: "/work/work-3.jpg",
    href: "/work",
  },
];

function AnimatedCounter({ value, duration = 2000 }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  const numericValue = Number(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9,]/g, "");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let animationFrame;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(numericValue * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(numericValue);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [started, numericValue, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function Home() {
  return (
    <main className="bg-white text-[#111111]">

      {/* ==================================================
          HERO — TAGLINE ONLY
      ================================================== */}

      <section className="relative flex min-h-[calc(90svh-5rem)] items-center px-5 py-12 sm:px-8 lg:px-12">

        <div className="mx-auto w-full max-w-[1600px]">

          <div className="mx-auto max-w-5xl text-center">

            <p className="mb-8 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#df2929] sm:text-xs">
              <span className="h-px w-8 bg-[#df2929]" />
              DESIGN · DIGITAL · CREATIVE
              <span className="h-px w-8 bg-[#df2929]" />
            </p>

            <h1 className="text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
              Ideas deserve
              <br />
              to be seen.
              <br />
              <span className="text-[#df2929]">
                Make them matter.
              </span>
            </h1>

            <p className="mx-auto mt-9 max-w-xl text-sm leading-relaxed text-neutral-500 sm:text-base lg:text-lg">
              We turn business ideas into meaningful brand experiences
              through design, technology and creativity.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-12">

              <Link
                href="/contact"
                className="inline-flex items-center gap-7 bg-[#df2929] rounded-lg px-7 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#111111]"
              >
                START A PROJECT
                <span className="text-lg">↗</span>
              </Link>

              <Link
                href="#services"
                className="inline-flex items-center gap-3 border-b border-neutral-300 pb-2 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-[#df2929] hover:text-[#df2929]"
              >
                WHAT WE DO
                <span className="text-lg">↓</span>
              </Link>

            </div>

          </div>

          {/* SMALL BOTTOM LINE */}
          <div className="absolute bottom-0 left-5 right-5 flex items-center justify-between border-t border-neutral-200 pt-4 text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400 sm:left-8 sm:right-8 lg:left-12 lg:right-12">
            <span>MEETSCRIPTS TECHNOLOGIES</span>
            <span>MADE WITH PURPOSE.</span>
          </div>

        </div>
      </section>

      {/* ==================================================
          SHORT BRAND STATEMENT
      ================================================== */}

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-12">

        <div className="mx-auto grid max-w-[1600px] gap-8 border-y border-neutral-200 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:py-12">

          <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
            One creative partner.
            <br />
            <span className="text-neutral-400">
              Many ways to move forward.
            </span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-neutral-500 lg:justify-self-end sm:text-base">
            We bring different creative disciplines together to help
            businesses build their identity, communicate their value
            and reach the right audience.
          </p>

        </div>

      </section>

      {/* ==================================================
    EXPERIENCE & STUDIO HIGHLIGHTS
================================================== */}

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1600px]">

          {/* SECTION HEADER */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#df2929]">
                <span className="h-px w-7 bg-[#df2929]" />
                MEETSCRIPTS AT A GLANCE
              </p>

              <h2 className="text-3xl font-semibold tracking-[-0.055em] sm:text-4xl lg:text-5xl">
                A little about what we bring.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
              Different creative skills, connected by one purpose:
              helping your business move forward.
            </p>
          </div>

          {/* HIGHLIGHTS GRID */}
          <div className="grid grid-cols-2 overflow-hidden border border-neutral-200 lg:grid-cols-4">

            {[
              {
                value: "5+",
                title: "Years of Excellence",
                description:
                  "Delivering precision and quality in every project.",
              },
              {
                value: "50,000+",
                title: "Orders Fulfilled",
                description:
                  "Trusted by businesses for printing and creative solutions.",
              },
              {
                value: "150+",
                title: "Premium Products",
                description:
                  "Diverse solutions tailored to every need, with precision and quality.",
              },
              {
                value: "15,000+",
                title: "Designs Printed",
                description:
                  "Creativity in action through thousands of designs produced with care.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className={`min-w-0 ${index % 2 === 0 ? "border-r" : ""
                  } ${index < 2 ? "border-b" : ""
                  } border-neutral-200 lg:border-b-0 ${index !== 3 ? "lg:border-r" : "lg:border-r-0"
                  }`}
              >

                {/* NUMBER STRIP */}
                <div className="flex min-h-[105px] items-center justify-between px-5 py-6 sm:min-h-[125px] sm:px-7 lg:px-8">
                  <span className="text-4xl font-semibold tracking-[-0.07em] text-[#df2929] sm:text-5xl lg:text-6xl">
                    <AnimatedCounter value={item.value} duration={2200} />
                  </span>

                  <span className="text-sm text-white/40">
                    ↗
                  </span>
                </div>

                {/* DESCRIPTION */}
                <div className="min-h-[145px] bg-white border-t border-[#df2929] px-5 py-6 sm:min-h-[165px] sm:px-7 lg:px-8">

                  <h3 className="text-sm font-bold uppercase leading-snug tracking-[-0.02em] sm:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                    {item.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

          {/* BOTTOM STATEMENT */}
          < div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5" >
            <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-neutral-400">
              DESIGN · DIGITAL · PRINT · VIDEO · MARKETING
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#df2929]">
              ONE CREATIVE PARTNER. MANY POSSIBILITIES.
            </span>
          </div>

        </div>
      </section>

      {/* ==================================================
    SERVICES — SIMPLE SQUARE GRID
================================================== */}

      <section
        id="services"
        className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-12"
      >
        <div className="mx-auto max-w-[1600px]">

          {/* HEADER */}
          <div className="flex flex-col justify-between gap-5 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end">

            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#df2929]">
                <span className="h-px w-7 bg-[#df2929]" />
                WHAT WE DO
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-[-0.06em] sm:text-5xl lg:text-6xl">
                What we bring
                <br />
                <span className="text-neutral-400">to your business.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
              Everything you need to build your brand, create meaningful
              experiences and reach your audience.
            </p>

          </div>

          {/* SERVICE GRID */}
          <div className="mt-10 grid grid-cols-1 gap-16 sm:grid-cols-2 lg:grid-cols-6">

            {services.map((service, index) => (
              <Link
                href={service.href}
                key={service.number}
                className={`group relative flex aspect-square min-w-0 flex-col justify-between border rounded-2xl bg-white p-5 transition-colors duration-300 border-[#df2929] hover:bg-[#fafafa] hover:scale-105 transition-transform sm:p-7 lg:col-span-2 lg:p-8 ${index === 3
                  ? "lg:col-start-2"
                  : index === 4
                    ? "lg:col-start-4"
                    : ""
                  }`}
              >

                {/* CORNER CIRCLE LINE ART */}
                <svg
                  viewBox="0 0 160 160"
                  fill="none"
                  className={`pointer-events-none absolute bottom-0 z-0 aspect-square w-[38%] text-[#df2929] opacity-80 transition-transform duration-500 group-hover:scale-105 ${index % 2 === 0 ? "left-0" : "right-0"
                    }`}
                >
                  {index % 2 === 0 ? (
                    // Bottom-left curve
                    <path
                      d="M 0 0 A 160 160 0 0 1 160 160"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  ) : (
                    // Bottom-right curve
                    <path
                      d="M 160 0 A 160 160 0 0 0 0 160"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  )}
                </svg>

                {/* TOP */}
                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold tracking-wider text-[#df2929]">
                    {service.number}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-lg text-neutral-400 transition-all duration-300 group-hover:border-[#df2929] group-hover:bg-[#df2929] group-hover:text-white">
                    ↗
                  </span>

                </div>

                {/* CONTENT */}
                <div>

                  <h3 className="text-2xl font-semibold leading-tight tracking-[-0.05em] transition-colors group-hover:text-[#df2929] sm:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-500">
                    {service.description}
                  </p>

                </div>

                {/* BOTTOM */}
                <div className="flex items-center justify-between gap-3 border-t border-[#df2929] pt-4">

                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-400 sm:text-[10px]">
                    EXPLORE SERVICE
                  </span>

                  <span className="text-xs font-semibold text-[#df2929] transition-transform group-hover:translate-x-1">
                    →
                  </span>

                </div>

              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* BRAND MARQUEE */}
      <BrandMarquee />

      {/* ==================================================
          SELECTED WORK — NOT IN HERO
      ================================================== */}

      <section className="bg-[#f7f7f5] px-5 py-16 sm:px-8 lg:px-12 lg:py-12">

        <div className="mx-auto max-w-[1600px]">

          <div className="flex flex-wrap items-end justify-between gap-6">

            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#df2929]">
                A FEW THINGS WE'VE CREATED
              </p>

              <h2 className="text-4xl font-semibold tracking-[-0.06em] sm:text-5xl lg:text-6xl">
                Selected work.
              </h2>
            </div>

            <Link
              href="/work"
              className="inline-flex items-center gap-3 border-b border-[#111111] pb-2 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors hover:border-[#df2929] hover:text-[#df2929]"
            >
              VIEW ALL WORK
              <span className="text-lg">↗</span>
            </Link>

          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (
              <Link
                href={project.href}
                key={project.number}
                className="group"
              >

                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg transition-colors group-hover:bg-[#df2929] group-hover:text-white">
                    ↗
                  </span>

                </div>

                <div className="mt-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#df2929]">
                    {project.number} / {project.category}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] transition-colors group-hover:text-[#df2929] sm:text-2xl">
                    {project.title}
                  </h3>
                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* ==================================================
          FINAL CTA
      ================================================== */}

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

        <div className="mx-auto max-w-[1600px] border-t border-neutral-200 pt-12 lg:pt-20">

          <div className="grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#df2929]">
                HAVE SOMETHING IN MIND?
              </p>

              <h2 className="mt-6 text-4xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-5xl lg:text-7xl">
                Let's create
                <br />
                <span className="text-[#df2929]">
                  something meaningful.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-relaxed text-neutral-500 sm:text-base">
                Tell us about your business, your idea or the
                challenge you're trying to solve.
              </p>

            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-8 bg-[#111111] rounded-2xl px-7 py-5 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#df2929]"
            >
              LET'S TALK
              <span className="text-xl">↗</span>
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}