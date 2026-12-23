import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import hero from "@/assets/home-slide-lattes-clear.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Toast All Day - Award-Winning Breakfast, Brunch & Lunch in Charleston" },
      { name: "description", content: "Toast All Day serves gourmet breakfast, brunch, and lunch with fresh, locally-sourced ingredients. TripAdvisor Top 25 Best Brunches in the U.S. Visit our Charleston, Mt. Pleasant, Summerville & Savannah locations." },
      { property: "og:title", content: "Toast All Day - Award-Winning Breakfast, Brunch & Lunch in Charleston" },
      { property: "og:description", content: "Toast All Day serves gourmet breakfast, brunch, and lunch with fresh, locally-sourced ingredients. TripAdvisor Top 25 Best Brunches in the U.S. Visit our Charleston, Mt. Pleasant, Summerville & Savannah locations." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://toastallday.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Toast All Day - Award-Winning Breakfast, Brunch & Lunch in Charleston" },
      { name: "twitter:description", content: "Toast All Day serves gourmet breakfast, brunch, and lunch in Charleston, Mt. Pleasant, Summerville & Savannah." },
      { name: "keywords", content: "breakfast Charleston, brunch Charleston, best breakfast SC, award winning brunch, mimosas, french toast, eggs benedict" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "canonical", href: "https://toastallday.com/" },
      // Preload the first hero slide, the image shown on load.
      {
        rel: "preload",
        as: "image",
        href: hero.url,
        type: "image/jpeg",
        fetchPriority: "high",
      },
    ],
  }),
  component: Index,
});
