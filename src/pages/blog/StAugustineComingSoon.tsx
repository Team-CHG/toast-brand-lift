import BlogArticleLayout from "@/components/BlogArticleLayout";
import { stAugustineAnnouncement as announcement } from "@/lib/stAugustineAnnouncement";
import heroImg from "@/assets/blog/best-brunch-charleston.jpg";

const StAugustineComingSoon = () => (
  <BlogArticleLayout
    seoHandledByRoute
    seoTitle={announcement.seoTitle}
    seoDescription={announcement.description}
    seoKeywords="Toast All Day St Augustine, Anastasia Island breakfast, St Augustine brunch, Toast coming soon"
    heroImage={heroImg}
    heroImageAlt="Southern breakfast and brunch favorites at Toast! All Day"
    category={announcement.category}
    title={announcement.title}
    date={announcement.date}
    datePublished={announcement.datePublished}
    currentSlug={announcement.slug}
  >
    <p>
      Big news from our kitchen to yours: Toast! All Day is heading south! Our newest location is coming soon to Anastasia Island at <strong>{announcement.address}</strong>, just minutes from the St. Augustine Lighthouse, St. Augustine Beach, and the historic downtown. After serving Southern breakfast, brunch, and lunch in Charleston since 2005, we can't wait to bring a little Lowcountry hospitality to the Oldest City.
    </p>

    <h2>What to Expect</h2>
    <p>
      Expect all the Toast! favorites you know and love. Start with a plate of our Famous Shrimp &amp; Grits, dig into Peach Stuffed French Toast or Eggs Meeting Street, and share a basket of warm New Orleans Beignets with the table. Craving something heartier? The Double Smash Burger has you covered.
    </p>
    <p>
      Whether you're stopping in before a beach day, after a morning at the lighthouse, or just because it's Saturday, you'll find the same warm welcome that earned Toast! a spot among TripAdvisor's Top 25 Best Brunches in the U.S. You'll be able to dine in, order online for pickup, or join our waitlist before you head over.
    </p>

    <h2>Stay in the Loop</h2>
    <p>
      We'll share our opening date and hours soon, so follow Toast! All Day on Facebook and Instagram for the latest. Want to be part of the team? We're hiring for our St. Augustine opening, and you can <a href={announcement.applicationUrl} target="_blank" rel="noopener noreferrer">apply here</a>.
    </p>
    <p>See you on Anastasia Island, St. Augustine. Breakfast is about to get a whole lot sweeter! ☀️</p>
  </BlogArticleLayout>
);

export default StAugustineComingSoon;