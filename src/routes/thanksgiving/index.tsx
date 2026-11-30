import { createFileRoute, redirect } from "@tanstack/react-router";

// The Thanksgiving campaign has ended; keep the old URL working.
export const Route = createFileRoute("/thanksgiving/")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
