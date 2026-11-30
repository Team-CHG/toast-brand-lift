import { Link } from "@/lib/router-compat";
import BlogArticleLayout from "@/components/BlogArticleLayout";
import { getLocation, fullAddress } from "@/lib/locations";
import heroImg from "@/assets/blog/best-brunch-charleston.jpg";
import diningRoomImg from "@/assets/blog/dining-room.jpg";
import shrimpImg from "@/assets/blog/shrimp-and-grits-charleston.jpg";

const meeting = getLocation("toast-meeting");
const king = getLocation("toast-king");
const faqs = [
  {
    question: "Where can I have brunch at Toast! All Day in Charleston?",
    answer: `Visit Toast! on Meeting at ${fullAddress(meeting)} or Toast! on King at ${fullAddress(king)}.`,
  },
  {
    question: "What time do the Charleston locations open?",
    answer: `Toast! on Meeting: ${meeting.hours}. Toast! on King: ${king.hours}.`,
  },
  {
    question: "Where can I find current brunch menus?",
    answer: "The Meeting Street and King Street menu pages list current dishes and prices for each Charleston location.",
  },
];

const BestBrunchCharleston = () => (
  <BlogArticleLayout
    seoTitle="Best Brunch in Charleston, SC | Toast! All Day"
    seoDescription="Find brunch at Toast! All Day on Meeting Street and King Street in Charleston, SC. Explore signature dishes, location hours and current menus."
    seoKeywords="best brunch Charleston, brunch Charleston SC, Charleston breakfast, Toast All Day"
    seoHandledByRoute
    heroImage={heroImg}
    heroImageAlt="Southern brunch spread with shrimp and grits, French toast, and mimosas at Toast! All Day in Charleston SC"
    category="Guides"
    title="Best Brunch in Charleston, SC"
    date="August 2026"
    currentSlug="best-brunch-charleston"
    faqs={faqs}
    locations={["meeting", "king"]}
  >
    <p>
      For brunch in Charleston, SC, visit Toast! All Day's Charleston locations: Toast! on Meeting at {meeting.street} and Toast! on King at {king.street} on King Street.
      {" "}Choose from Famous Shrimp &amp; Grits, Eggs Meeting Street, Peach Stuffed French Toast, and Chicken &amp; Waffles, then check the location's menu and hours before your visit.
    </p>
    <p>
      Toast! All Day has served breakfast, brunch, and lunch since 2005 and was named to TripAdvisor's Top 25 Best Brunches in the U.S.
      Whether you prefer a savory Lowcountry plate or a sweet breakfast classic, both downtown locations have menus to explore.
    </p>

    <h2>Toast! on Meeting: Brunch at 127 Meeting St</h2>
    <p>
      Find Toast! on Meeting at {fullAddress(meeting)}. Hours are {meeting.hours}.
      {" "}Browse the <Link to="/menus/meeting-street">Meeting Street menu</Link> and the <Link to="/locations/toast-meeting">Meeting Street location page</Link> to plan your visit.
    </p>
    <img src={diningRoomImg} alt="Dining room at Toast! All Day in Charleston SC" loading="lazy" width={1200} height={675} className="w-full rounded-2xl my-8" />

    <h2>Toast! on King: Brunch on King Street</h2>
    <p>
      Find Toast! on King at {fullAddress(king)}. Hours are {king.hours}.
      {" "}Browse the <Link to="/menus/king-street">King Street menu</Link> and the <Link to="/locations/toast-king">King Street location page</Link> for this downtown Charleston restaurant.
    </p>

    <h2>Signature Brunch Dishes at Toast! All Day</h2>
    <p>Start with a savory plate or a sweet breakfast favorite. These dishes are already on our Charleston menus:</p>
    <ul className="list-disc list-inside space-y-2">
      <li><strong>Famous Shrimp &amp; Grits:</strong> Carolina shrimp, rich cream sauce, stone-ground grits, and shaved parmesan.</li>
      <li><strong>Eggs Meeting Street:</strong> House-made crab cakes, crispy fried green tomatoes, poached eggs, and remoulade.</li>
      <li><strong>Peach Stuffed French Toast:</strong> Crème brûlée batter and sun-ripened peaches, flash-fried to perfection.</li>
      <li><strong>New Orleans Beignets:</strong> Powdered sugar and house-made fresh preserves.</li>
    </ul>
    <h3>Chicken &amp; Waffles</h3>
    <p>
      Another brunch option is Chicken &amp; Waffles: hand-breaded crispy chicken with a housemade Belgian waffle, fresh berries, and powdered sugar.
      This sweet-and-savory plate brings together two breakfast favorites.
    </p>
    <p>
      Read more in our <Link to="/blog/southern-breakfast-classics">Southern breakfast classics guide</Link> and <Link to="/blog/shrimp-and-grits-charleston">Charleston shrimp and grits guide</Link>.
      For current prices and the full selection, use the menu for your chosen location.
    </p>
    <img src={shrimpImg} alt="Lowcountry shrimp and grits at Toast! All Day in Charleston SC" loading="lazy" width={1200} height={675} className="w-full rounded-2xl my-8" />

    <h2>Coffee and Brunch Drinks</h2>
    <p>
      Coffee, mimosas, and Bloody Marys are on the brunch menu. Check the <Link to="/menus/meeting-street">Meeting Street menu</Link> or <Link to="/menus/king-street">King Street menu</Link> for the selection at your restaurant.
      You can also explore our <Link to="/blog/charleston-brunch-cocktails">Charleston brunch cocktail guide</Link>.
    </p>

    <h2>Plan Your Charleston Brunch</h2>
    <p>
      Beyond downtown, explore <Link to="/locations/toast-west-ashley">Toast! West Ashley</Link>, <Link to="/locations/toast-mt-pleasant">Toast! Mt. Pleasant</Link>, and <Link to="/locations/toast-summerville">Toast! Summerville</Link> for location details and menus.
    </p>
    <p>
      Pick Meeting Street or King Street, review its hours, and browse the menu before heading downtown.
      The <Link to="/locations">locations page</Link> has each restaurant's contact details, online ordering, and waitlist links.
      For a group visit, call your chosen restaurant to discuss your table.
    </p>
  </BlogArticleLayout>
);

export default BestBrunchCharleston;
