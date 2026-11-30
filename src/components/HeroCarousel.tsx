import hero from "@/assets/toast-all-day-home-hero.jpg.asset.json";

const HeroCarousel = () => {
  return (
    <section
      className="relative w-full bg-primary pt-20 md:pt-24"
      aria-labelledby="home-hero-heading"
    >
      <h1 id="home-hero-heading" className="sr-only">Toast! All Day: Breakfast, Brunch & Lunch in Charleston, Mt. Pleasant, Summerville & Savannah</h1>
        <img
          src={hero.url}
          alt="Toast! All Day breakfast and brunch: chicken and waffles with berries, powdered-sugar beignets, and a brunch plate with drinks"
          width={1920}
          height={800}
          fetchPriority="high"
          decoding="async"
          className="block h-auto w-full object-contain"
        />
    </section>
  );
};

export default HeroCarousel;
