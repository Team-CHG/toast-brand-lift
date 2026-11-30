import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FestiveBackdrop from "@/components/FestiveBackdrop";
import SEO from "@/components/SEO";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/FaqSection";
import { getLocation } from "@/lib/locations";
import { locationRestaurantNode as restaurantNode, locationFaqs } from "@/lib/locationPage";
import GiftCardSection from "@/components/GiftCardSection";
import RewardsCtaSection from "@/components/RewardsCtaSection";
import MenuCarousel from "@/components/MenuCarousel";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, ExternalLink, Star, Car, Gift } from "lucide-react";
import { Link } from "@/lib/router-compat";
import toastSummervilleImg from "@/assets/locations/toast-summerville.jpg";

const ToastSummerville = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://reputationhub.site/reputation/assets/review-widget.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);

    // Remove site-wide PX Grabber pixel and inject Summerville-specific one
    const existingPx = document.getElementById('px-grabber');
    if (existingPx) existingPx.remove();

    const px = document.createElement('script');
    px.type = 'text/javascript';
    px.textContent = `(function(doc, tag, id){var js = doc.getElementsByTagName(tag)[0];if (doc.getElementById(id)) {return;}js = doc.createElement(tag); js.id = id;js.src = "https://leads.goagency.com/px.min.js";js.type = "text/javascript";doc.head.appendChild(js);js.onload = function() {pxfired();};}(document, 'script', 'px-grabber-smv'));function pxfired() {PxGrabber.setOptions({Label: "90199405|" + window.location.href,});PxGrabber.render();};`;
    document.head.appendChild(px);

    return () => {
      document.body.removeChild(script);
      px.remove();
      const pxScript = document.getElementById('px-grabber-smv');
      if (pxScript) pxScript.remove();
    };
  }, []);
  const loc = getLocation("toast-summerville");
  const location = {
    name: loc.name,
    address: loc.street,
    city: loc.city,
    state: loc.state,
    zip: loc.zip,
    fullCity: `${loc.city}, ${loc.state} ${loc.zip}`,
    phone: loc.phone,
    hours: loc.hours,
    openTime: loc.opens,
    closeTime: loc.closes,
    orderUrl: loc.orderUrl,
    menuUrl: `/menus/${loc.menuGroup}`,
    waitlistUrl: loc.waitlistUrl,
    embedQuery: "Toast+All+Day,+717+Old+Trolley+Rd,+Summerville,+SC+29485",
    image: toastSummervilleImg,
    latitude: loc.latitude,
    longitude: loc.longitude,
    neighborhood: "Old Trolley Road",
    nearbyAttractions: ["Azalea Park", "Downtown Summerville", "Hutchinson Square", "Summerville-Dorchester Museum"],
    parking: "Spacious free parking lot with easy access from Old Trolley Road.",
  };

  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${location.embedQuery}`;

  return (
    <div className="min-h-screen">
      <SEO 
        title={`Best Brunch in Summerville SC | ${location.name} - Toast All Day`}
        description={`Award-winning breakfast & brunch at ${location.address}, Summerville SC. Open daily 7am-3pm. Near Downtown Summerville & Azalea Park. Farm-fresh ingredients & craft cocktails. Order online!`}
        keywords="Summerville breakfast, Old Trolley Road brunch, best brunch Summerville SC, Flowertown restaurant, family breakfast Summerville, Dorchester County dining"
      />
      <JsonLd data={restaurantNode(loc)} />
      <FestiveBackdrop />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[400px]">
          <img 
            src={location.image} 
            alt={`${location.name} - Best Breakfast Restaurant in Summerville SC`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mt-4">{location.name}</h1>
              <p className="text-white/90 text-lg mt-2">{location.address}, {location.fullCity}</p>
            </div>
          </div>
        </section>

        {/* NAP Section */}
        <section className="bg-complementary py-6 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-8 text-center md:text-left md:justify-between items-center">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-accent" />
                <span className="font-medium text-foreground">{location.address}, {location.fullCity}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent" />
                <a href={`tel:${location.phone.replace(/[^0-9]/g, '')}`} className="font-medium text-foreground hover:text-accent transition-colors">
                  {location.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-accent" />
                <span className="font-medium text-foreground">{location.hours}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Info Column */}
              <div className="space-y-8">
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                  <h2 className="text-3xl mb-4 text-primary">Best Breakfast & Brunch in Summerville, "Flowertown in the Pines"</h2>
                  <p className="text-foreground leading-relaxed mb-4">
                    Toast! Summerville brings our award-winning breakfast and brunch to the charming town of Summerville. Known as "Flowertown in the Pines," this location offers the perfect spot for a delicious meal in a welcoming atmosphere.
                  </p>
                  <p className="text-foreground leading-relaxed">
                    Located on Old Trolley Road, we're the ideal destination for Summerville residents and visitors looking for the best breakfast and brunch in Dorchester County. With easy access from I-26 and plenty of parking, it's never been easier to enjoy the Toast! experience in Summerville.
                  </p>
                  <p className="text-foreground leading-relaxed mt-4">
                    Explore the <Link to="/blog/best-brunch-charleston" className="underline hover:text-accent">best brunch in Charleston</Link>, browse the <Link to="/menus/suburbs" className="underline hover:text-accent">Toast! Summerville menu</Link>, or read our guide to the <Link to="/blog/best-breakfast-summerville" className="underline hover:text-accent">best breakfast in Summerville</Link>.
                  </p>
                </div>

                {/* Unique Local Content */}
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl mb-4 flex items-center gap-2 text-primary">
                    <Star className="h-5 w-5 text-accent" />
                    Why Locals Love This Location
                  </h3>
                  <ul className="space-y-2 text-foreground">
                    <li>• Perfect brunch spot for Summerville's growing community</li>
                    <li>• Near beautiful Azalea Park and downtown Summerville</li>
                    <li>• Easy access from I-26 with spacious parking</li>
                    <li>• Family-friendly with kids' menu favorites</li>
                    <li>• Great meeting spot before the famous Flowertown Festival</li>
                  </ul>
                </div>

                {/* NAP Display */}
                <div className="space-y-4 bg-card/80 backdrop-blur-sm border rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl mb-4 text-primary">Contact & Hours</h3>
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Toast! Summerville</h4>
                      <p className="text-muted-foreground">{location.address}</p>
                      <p className="text-muted-foreground">{location.fullCity}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Phone</h4>
                      <a 
                        href={`tel:${location.phone.replace(/[^0-9]/g, '')}`}
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Hours</h4>
                      <p className="text-muted-foreground">{location.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Car className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-foreground">Parking</h4>
                      <p className="text-muted-foreground">{location.parking}</p>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <a href={location.orderUrl} target="_blank" rel="noopener noreferrer">
                      Order Online <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-primary text-primary">
                    <a href={`/menus/${loc.menuGroup}`}>View the {loc.name} menu</a>
                  </Button>
                  <Button asChild size="lg" className="bg-highlight hover:bg-highlight/90 text-highlight-foreground">
                    <Link to="/rewards">
                      <Gift className="mr-2 h-4 w-4" /> Join Rewards
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Map Column */}
              <div className="space-y-6">
                <div className="h-[400px] lg:h-[500px]">
                  <iframe
                    src={mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, borderRadius: '0.75rem' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="shadow-lg"
                    title={`Map showing ${location.name} location in Summerville`}
                  />
                </div>
                
                {/* Nearby Attractions */}
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl mb-4 text-primary">Nearby Attractions</h3>
                  <div className="flex flex-wrap gap-2">
                    {location.nearbyAttractions.map((attraction) => (
                      <span key={attraction} className="bg-background px-3 py-1 rounded-full text-sm border text-foreground">
                        {attraction}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Carousel */}
        <MenuCarousel />

        {/* Secondary CTA */}
        <section className="py-12">
          <div className="container mx-auto px-4 text-center">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
              <h2 className="text-3xl mb-4 text-primary">Ready for the Best Brunch in Summerville?</h2>
              <p className="text-foreground mb-6 max-w-2xl mx-auto">
                Skip the wait! Order online for pickup or join our digital waitlist before you arrive.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white">
                  <a href={location.orderUrl} target="_blank" rel="noopener noreferrer">
                    Order Now <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" className="bg-highlight hover:bg-highlight/90 text-white">
                  <a href={location.waitlistUrl} target="_blank" rel="noopener noreferrer">
                    Join Waitlist
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* What Our Guests Say */}
        <section className="py-20 bg-complementary relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-primary">What Our Guests Say</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                See why breakfast lovers keep coming back to Toast All Day.
              </p>
            </div>
            <div className="w-full max-w-7xl mx-auto bg-card rounded-2xl shadow-lg overflow-hidden">
              <iframe
                className="lc_reviews_widget"
                src="https://reputationhub.site/reputation/widgets/review_widget/Ic4Oz2x7vXTqKGjY7s9a?widgetId=698b5771d6e303bafa436670"
                frameBorder="0"
                scrolling="no"
                title="Summerville Guest Reviews"
                style={{ minWidth: '100%', width: '100%', minHeight: '600px' }}
              />
            </div>
          </div>
        </section>

        {/* Gift Card Section */}
        <GiftCardSection
          locationName="Toast! Summerville"
          giftCardUrl="https://order.toasttab.com/egiftcards/toast-summerville"
          balanceUrl="https://www.toasttab.com/toast-summerville/findcard"
        />

        {/* Rewards CTA Section */}
        <RewardsCtaSection />
        <FaqSection faqs={locationFaqs(loc)} />
      </main>
      <Footer />
    </div>
  );
};

export default ToastSummerville;
