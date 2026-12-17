"use client";

import { useEffect, useRef } from "react";

const brands = [
    { name: "Apple", slug: "apple" },
    { name: "Google", slug: "google" },
    { name: "Microsoft", slug: "microsoft" },
    { name: "Adobe", slug: "adobe" },
    { name: "Samsung", slug: "samsung" },
    { name: "Shopify", slug: "shopify" },
    { name: "Canva", slug: "canva" },
    { name: "Figma", slug: "figma" },
    { name: "Amazon", slug: "amazon" },
    { name: "Spotify", slug: "spotify" },
    { name: "Instagram", slug: "instagram" },
    { name: "Nike", slug: "nike" },
];

export default function BrandMarquee() {
    const trackRef = useRef(null);
    const groupRef = useRef(null);
    const animationRef = useRef(null);
    const pausedRef = useRef(false);

    useEffect(() => {
        const track = trackRef.current;
        const group = groupRef.current;

        if (!track || !group) return;

        let offset = 0;
        let previousTime = 0;

        const speed = 32; // pixels per second

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const animate = (time) => {
            if (previousTime !== 0 && !pausedRef.current && !reducedMotion.matches) {
                const delta = Math.min((time - previousTime) / 1000, 0.05);

                offset += speed * delta;

                const groupWidth = group.offsetWidth;

                if (groupWidth > 0) {
                    offset %= groupWidth;

                    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
                }
            }

            previousTime = time;
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            if (animationRef.current !== null) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    const pause = () => {
        pausedRef.current = true;
    };

    const resume = () => {
        pausedRef.current = false;
    };

    return (
        <section className="overflow-hidden border-y border-neutral-100 bg-white py-12 sm:py-16">

            <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

                {/* SECTION HEADING */}
                <div className="mb-10 flex flex-col items-center text-center">

                    <p className="text-md font-bold uppercase tracking-[0.22em] text-[#df2929]">
                        OUR CREATIVE NETWORK
                    </p>

                    <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em]">
                        Brands and businesses.
                        <span className="text-neutral-400"> Different stories.</span>
                    </h2>

                    <div className="mt-4 h-px w-64 bg-[#df2929]" />

                </div>

            </div>

            {/* INFINITE MARQUEE */}
            <div
                className="relative w-full overflow-hidden"
                style={{
                    maskImage:
                        "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                }}
                onMouseEnter={pause}
                onMouseLeave={resume}
                onFocusCapture={pause}
                onBlurCapture={resume}
                tabIndex={0}
                aria-label="Brand logo showcase. Hover or focus to pause."
            >

                <div
                    ref={trackRef}
                    className="flex w-max items-center will-change-transform"
                >

                    {/* FIRST GROUP */}
                    <div
                        ref={groupRef}
                        className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-24 lg:pr-24"
                    >
                        {brands.map((brand) => (
                            <div
                                key={brand.slug}
                                className="group flex shrink-0 items-center gap-3 opacity-40 py-10 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                            >
                                <img
                                    src={`https://cdn.simpleicons.org/${brand.slug}`}
                                    alt=""
                                    loading="lazy"
                                    draggable="false"
                                    className="h-12 w-12 object-contain"
                                />

                                <span className="whitespace-nowrap text-base font-bold tracking-[-0.04em] text-[#111111] sm:text-lg">
                                    {brand.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* DUPLICATE GROUP FOR SEAMLESS LOOP */}
                    <div
                        aria-hidden="true"
                        className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-24 lg:pr-24"
                    >
                        {brands.map((brand) => (
                            <div
                                key={`duplicate-${brand.slug}`}
                                className="flex shrink-0 items-center gap-3 opacity-40 grayscale"
                            >
                                <img
                                    src={`https://cdn.simpleicons.org/${brand.slug}`}
                                    alt=""
                                    loading="lazy"
                                    draggable="false"
                                    className="h-7 w-7 object-contain sm:h-9 sm:w-9"
                                />

                                <span className="whitespace-nowrap text-base font-bold tracking-[-0.04em] text-[#111111] sm:text-lg">
                                    {brand.name}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* BOTTOM LABEL */}
            <div className="mx-auto mt-8 max-w-[1600px] px-5 text-center sm:px-8 lg:px-12">
                <p className="text-md font-semibold uppercase tracking-[0.16em] text-neutral-400">
                    CREATIVITY CONNECTS BUSINESSES
                </p>
            </div>

        </section>
    );
}