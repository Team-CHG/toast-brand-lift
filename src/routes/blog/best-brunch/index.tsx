import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/best-brunch/")({
  beforeLoad: () => {
    throw redirect({ to: "/blog/best-brunch-charleston", statusCode: 301 });
  },
});
