import { createFileRoute } from "@tanstack/react-router";
import BestBrunchCharleston from "@/pages/blog/BestBrunchCharleston";

export const Route = createFileRoute("/blog/best-brunch-charleston/")({
  head: () => ({
    meta: [
      { title: "Best Brunch in Charleston, SC | Toast! All Day" },
      { name: "description", content: "Find brunch at Toast! All Day on Meeting Street and King Street in Charleston, SC. Explore signature dishes, location hours and current menus." },
      { property: "og:title", content: "Best Brunch in Charleston, SC | Toast! All Day" },
      { property: "og:description", content: "Find brunch at Toast! All Day on Meeting Street and King Street in Charleston, SC. Explore signature dishes, location hours and current menus." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://toastallday.com/blog/best-brunch-charleston" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://toastallday.com/blog/best-brunch-charleston" }],
  }),
  component: BestBrunchCharleston,
});
