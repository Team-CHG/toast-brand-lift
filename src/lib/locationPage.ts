import { fullAddress, type ToastLocation } from "@/lib/locations";
import { restaurantNode } from "@/lib/locationSchema";

/** Location pages describe ordering, not reservations; waitlists stay visible links. */
export function locationRestaurantNode(location: ToastLocation) {
  const node = restaurantNode(location);
  return { ...node, potentialAction: node.potentialAction.filter((action) => action["@type"] !== "ReserveAction") };
}

export function locationFaqs(location: ToastLocation) {
  return [
    { question: "Where is this Toast! All Day?", answer: `${location.name} is at ${fullAddress(location)}.` },
    { question: "What are the hours?", answer: `Our hours are ${location.hours}.` },
    { question: "Do you serve brunch every day?", answer: "Yes, we serve brunch every day, Monday through Sunday." },
    { question: "Is there a waitlist?", answer: "Yes, guests use the Toast waitlist.", link: { href: location.waitlistUrl, label: "Join this location's waitlist." } },
    { question: "Can I order online?", answer: "Yes, you can order online through Toast.", link: { href: location.orderUrl, label: "Order from this location." } },
  ];
}