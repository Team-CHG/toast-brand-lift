import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Pause, Play } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOCATIONS } from "@/lib/locations";
import lattesPhoto from "@/assets/home-slide-lattes-clear.jpg.asset.json";
import brunchTablePhoto from "@/assets/home-slide-brunch-table.jpg.asset.json";
import breakfastTablePhoto from "@/assets/home-slide-breakfast-table.jpg.asset.json";

/**
 * Swap slide photos here. Each is a 1920x960 landscape photo; `tone` says
 * whether the copy over its left side sits on a light or a dark wash.
 */
const SLIDE_IMAGES = [
  { src: lattesPhoto.url, alt: "Three seasonal lattes topped with whipped cream", tone: "light" },
  { src: brunchTablePhoto.url, alt: "A brunch table with an omelet and biscuit, eggs Benedict with grits, and a berry-topped waffle", tone: "dark" },
  { src: breakfastTablePhoto.url, alt: "A breakfast table with a biscuit sandwich, a plate of eggs, sausage, greens and toast, and a shrimp Caesar salad", tone: "dark" },
] as const;

type SlideAction = "menu" | "order" | "waitlist";

const SLIDES: { headline: string; lines?: [string, string]; subhead: string; button: string; action: SlideAction; caption: string }[] = [
  {
    headline: "Seasonal Sips. Every Day Joy.",
    lines: ["Seasonal Sips.", "Every Day Joy."],
    subhead: "Handcrafted lattes and morning favorites brewed fresh all day at Toast! All Day.",
    button: "View Menu",
    action: "menu",
    caption: "Signature Lattes",
  },
  {
    headline: "Charleston's Favorite Brunch",
    subhead: "From Southern classics to crave-worthy breakfast plates, order your favorites ahead for easy pickup.",
    button: "Order Now",
    action: "order",
    caption: "Brunch Favorites",
  },
  {
    headline: "Less Waiting, More Brunching",
    subhead: "Join the waitlist online before you head over so your table is ready when you arrive.",
    button: "Get in Line",
    action: "waitlist",
    caption: "Breakfast Classics",
  },
];

const AUTO_ADVANCE_MS = 9000;
const SWIPE_THRESHOLD_PX = 40;
const COUNT = SLIDES.length;

const ctaClass =
  "inline-flex h-11 min-w-[150px] items-center justify-center gap-2 rounded-xl bg-highlight px-5 text-sm font-bold sm:h-[52px] sm:min-w-[180px] sm:px-7 sm:text-base uppercase tracking-wide text-highlight-foreground shadow-md transition-colors hover:bg-highlight/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight";

const HeroCarousel = () => {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    setIndex((current) => {
      const target = ((next % COUNT) + COUNT) % COUNT;
      if (target !== current) setPrevious(current);
      return target;
    });
  }, []);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || pickerOpen) return;
    const id = window.setTimeout(() => goTo(index + 1), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [playing, pickerOpen, index, goTo]);

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || end === undefined) return;
    const delta = end - start;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    goTo(delta < 0 ? index + 1 : index - 1);
  };

  const activeTone = SLIDE_IMAGES[index]?.tone ?? "dark";
  const onPhoto = activeTone === "light" ? "text-primary" : "text-primary-foreground";

  return (
    <section
      className="relative w-full bg-background pt-20 md:pt-24"
      aria-labelledby="home-hero-heading"
      aria-roledescription="carousel"
    >
      <h1 id="home-hero-heading" className="sr-only">Toast! All Day: Breakfast, Brunch & Lunch in Charleston, Mt. Pleasant, Summerville & Savannah</h1>

      <div
        className="relative grid touch-pan-y overflow-hidden lg:h-[85vh] lg:max-h-[768px] lg:min-h-[600px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {SLIDES.map((slide, i) => {
          const image = SLIDE_IMAGES[i];
          if (!image) return null;
          const active = i === index;
          // 0 = showing, 1 = waiting on the right, COUNT - 1 = waiting on the left.
          const offset = (i - index + COUNT) % COUNT;
          const x = offset === 0 ? "0%" : offset === 1 ? "100%" : "-100%";
          const moves = active || i === previous;
          const light = image.tone === "light";
          const headingId = `home-hero-slide-${i + 1}`;
          return (
            <div
              key={slide.headline}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              aria-hidden={!active}
              inert={!active}
              data-testid="hero-slide"
              data-active={active}
              style={{ transform: `translateX(${x})` }}
              className={`relative col-start-1 row-start-1 flex flex-col lg:block ${active ? "hero-slide-active" : ""} ${moves ? "motion-safe:transition-transform motion-safe:duration-[350ms] motion-safe:ease-out" : ""}`}
            >
              <div className="relative aspect-[4/3] w-full sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={1920}
                  height={960}
                  fetchPriority={i === 0 ? "high" : "low"}
                  decoding="async"
                  className="absolute inset-0 size-full object-cover object-right"
                />
                {/* Scrims keep the copy and controls crisp over the photo. */}
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-3/5 bg-linear-to-b to-transparent sm:inset-y-0 sm:h-auto sm:w-2/3 sm:bg-linear-to-r ${light ? "from-background/85 via-background/40" : "from-foreground/85 via-foreground/55"}`}
                />
                <div
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-24 bg-linear-to-t to-transparent ${light ? "from-background/80" : "from-foreground/70"}`}
                />
              </div>

              <div className="flex flex-1 flex-col lg:absolute lg:inset-0 lg:justify-center">
                <div className="container mx-auto px-5 lg:px-6">
                  <div className="lg:flex lg:w-1/2 lg:max-w-xl lg:flex-col">
                    {/* Below lg the headline and button sit on the photo; from lg they join the copy column. */}
                    <div className="absolute inset-x-5 top-5 sm:top-[25vw] sm:max-w-[26rem] sm:-translate-y-1/2 lg:contents">
                    <h2
                      id={headingId}
                      className={`hero-slide-rise text-[1.75rem] font-bold uppercase leading-[1.05] text-balance sm:text-4xl md:text-[2.3rem] lg:order-1 lg:text-5xl xl:text-[3.6rem] ${light ? "text-primary" : "text-primary-foreground"}`}
                    >
                      {slide.lines ? (
                        <>
                          <span className="block">{slide.lines[0]}</span>{" "}
                          <span className="block">{slide.lines[1]}</span>
                        </>
                      ) : (
                        slide.headline
                      )}
                    </h2>
                    <div className="hero-slide-rise hero-slide-rise-3 pt-4 sm:pt-5 lg:order-3 lg:pt-8">
                      {slide.action === "menu" ? (
                        <Link to="/menus" className={ctaClass} aria-describedby={headingId}>
                          {slide.button}
                        </Link>
                      ) : (
                        <DropdownMenu onOpenChange={setPickerOpen}>
                          <DropdownMenuTrigger asChild>
                            <button type="button" className={ctaClass} aria-describedby={headingId}>
                              {slide.button}
                              <ChevronDown className="h-5 w-5" aria-hidden />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" sideOffset={8} className="z-[60] w-72 border-accent/10 bg-white">
                            {LOCATIONS.map((location) => (
                              <DropdownMenuItem key={location.slug} asChild>
                                <a
                                  href={slide.action === "order" ? location.orderUrl : location.waitlistUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex min-h-[44px] cursor-pointer flex-col items-start justify-center gap-0 text-base"
                                >
                                  <span className="font-semibold">{location.name}</span>
                                  <span className="text-sm text-muted-foreground">{location.street}</span>
                                </a>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    </div>
                    <p
                      className={`hero-slide-rise hero-slide-rise-2 py-6 text-base text-foreground lg:order-2 lg:pb-0 lg:pt-5 lg:text-lg ${light ? "" : "lg:text-primary-foreground"}`}
                    >
                      {slide.subhead}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Controls sit on the bottom edge of the photo at every size. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/3] sm:aspect-[2/1] lg:inset-0 lg:aspect-auto">
          <div className={`container absolute inset-x-0 bottom-0 mx-auto flex items-end justify-between px-5 pb-4 lg:px-6 lg:pb-8 ${onPhoto}`}>
            <div className="pointer-events-auto">
              <div className="flex items-center gap-3">
                {SLIDES.map((slide, i) => (
                  <button
                    key={slide.caption}
                    type="button"
                    data-testid="hero-dot"
                    aria-label={`Show slide ${i + 1}: ${slide.caption}`}
                    aria-current={i === index}
                    onClick={() => goTo(i)}
                    className={`size-3 rounded-full border border-current transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${i === index ? "bg-current" : "bg-transparent hover:bg-current/40"}`}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs font-medium tracking-wide" data-testid="hero-caption" aria-live="off">
                {SLIDES[index]?.caption}
              </p>
            </div>
            <button
              type="button"
              data-testid="hero-play-toggle"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slides" : "Play slides"}
              className="pointer-events-auto inline-flex size-9 items-center justify-center rounded-full border border-current bg-transparent transition-colors hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
