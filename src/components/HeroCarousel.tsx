import latteClub from "@/assets/holiday-latte-club.png.asset.json";

const HeroCarousel = () => {
  return (
    <section className="w-full bg-background px-5 pb-10 pt-28 md:pb-14 md:pt-32" aria-label="Holiday Latte Club">
      <h1 className="sr-only">Toast! All Day: Breakfast, Brunch & Lunch in Charleston, Mt. Pleasant, Summerville & Savannah</h1>
      <img
        src={latteClub.url}
        alt="Holiday Latte Club: peppermint mocha, gingerbread and sugar cookie lattes topped with whipped cream"
        width={1024}
        height={1536}
        fetchPriority="high"
        decoding="async"
        className="mx-auto block h-auto w-full max-w-[560px] object-contain"
      />
    </section>
  );
};

export default HeroCarousel;
