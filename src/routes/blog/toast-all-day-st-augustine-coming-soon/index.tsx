import { createFileRoute } from "@tanstack/react-router";
import StAugustineComingSoon from "@/pages/blog/StAugustineComingSoon";
import { stAugustineAnnouncement as announcement } from "@/lib/stAugustineAnnouncement";

export const Route = createFileRoute("/blog/toast-all-day-st-augustine-coming-soon/")({
  head: () => ({
    meta: [
      { title: announcement.seoTitle },
      { name: "description", content: announcement.description },
      { property: "og:title", content: announcement.seoTitle },
      { property: "og:description", content: announcement.description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `https://toastallday.com/blog/${announcement.slug}` },
      { property: "article:published_time", content: announcement.datePublished },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `https://toastallday.com/blog/${announcement.slug}` }],
  }),
  component: StAugustineComingSoon,
});