import hero from "@/assets/holiday-latte-hero-original.jpg.asset.json";

const HeroCarousel = () => {
  return (
    <section
      className="relative w-full bg-primary pt-20 md:pt-24"
      aria-labelledby="home-hero-heading"
    >
      <h1 id="home-hero-heading" className="sr-only">Toast! All Day: Breakfast, Brunch & Lunch in Charleston, Mt. Pleasant, Summerville & Savannah</h1>
        <img
          src={hero.url}
          alt="Holiday Latte Club: peppermint mocha, gingerbread and sugar cookie. Three holiday lattes topped with whipped cream, a candy cane, a gingerbread man and sprinkles"
          width={1944}
          height={809}
          fetchPriority="high"
          decoding="async"
          className="block h-auto w-full object-contain"
        />
    </section>
  );
};

export default HeroCarousel;
