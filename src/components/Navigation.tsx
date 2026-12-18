import { useState } from "react";
import { ChevronRight, ChevronLeft, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import toastLogoWebp from "@/assets/toast-logo-sm.webp";
import toastLogoAvif from "@/assets/toast-logo-sm.avif";
import toastLogoLargeWebp from "@/assets/toast-logo.webp";
import toastLogoLargeAvif from "@/assets/toast-logo.avif";
import toastLogoPng from "@/assets/toast-logo.png";

const locations = [
  { name: "Toast! on Meeting", menuUrl: "https://order.toasttab.com/online/toast-charleston", orderUrl: "https://order.toasttab.com/online/toast-charleston", waitlistUrl: "https://tables.toasttab.com/restaurants/68470c10-a7ea-4c0f-aa51-13ad297c1a49/joinWaitlist" },
  { name: "Toast! on King", menuUrl: "https://order.toasttab.com/online/toast-king", orderUrl: "https://order.toasttab.com/online/toast-king", waitlistUrl: "https://tables.toasttab.com/restaurants/d54baf9c-c752-4df6-81af-70807504a517/joinWaitlist" },
  { name: "Toast! Mt. Pleasant", menuUrl: "https://order.toasttab.com/online/toast-mtpleasant", orderUrl: "https://order.toasttab.com/online/toast-mtpleasant", waitlistUrl: "https://tables.toasttab.com/restaurants/05cb9aff-c588-49f4-83c3-125ca914376c/joinWaitlist" },
  { name: "Toast! West Ashley", menuUrl: "https://order.toasttab.com/online/toast-west-ashley", orderUrl: "https://order.toasttab.com/online/toast-west-ashley", waitlistUrl: "https://tables.toasttab.com/restaurants/236efb55-104c-49e1-8b73-3d9af66684ce/joinWaitlist" },
  { name: "Toast! Summerville", menuUrl: "https://order.toasttab.com/online/toast-summerville", orderUrl: "https://order.toasttab.com/online/toast-summerville", waitlistUrl: "https://tables.toasttab.com/restaurants/48ca16ab-9cc0-4c0b-a826-d3cc2118e44a/joinWaitlist" },
  { name: "Toast! Savannah", menuUrl: "https://order.toasttab.com/online/toast-savannah", orderUrl: "https://order.toasttab.com/online/toast-savannah", waitlistUrl: "https://tables.toasttab.com/restaurants/97f1d59a-b51c-4a46-92e7-4251dd54980d/joinWaitlist" },
];

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-accent/10 shadow-[0_2px_20px_-8px_rgba(119,157,199,0.25)]">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-20 md:h-24">
          <div className="flex items-center flex-shrink-0">
            <a
              href="/"
              aria-label="Toast All Day - Home"
              className="group inline-flex items-center transition-transform duration-300 hover:scale-[1.03]"
            >
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${toastLogoAvif} 1x, ${toastLogoLargeAvif} 2x`}
                />
                <source
                  type="image/webp"
                  srcSet={`${toastLogoWebp} 1x, ${toastLogoLargeWebp} 2x`}
                />
                <img
                  src={toastLogoPng}
                  alt="Toast All Day"
                  width={220}
                  height={88}
                  fetchPriority="high"
                  decoding="async"
                  className="h-14 md:h-20 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-[filter] duration-300 group-hover:drop-shadow-[0_4px_10px_rgba(216,0,0,0.18)]"
                />
              </picture>
            </a>
          </div>

          <div className="hidden xl:flex items-center justify-center flex-1 gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-primary hover:text-accent transition-colors font-medium">
                Menu <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white border-accent/10">
                <DropdownMenuItem asChild>
                  <a href="/menus/meeting-street" className="cursor-pointer">Meeting Street</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/menus/king-street" className="cursor-pointer">King Street</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/menus/suburbs" className="cursor-pointer">Suburb Locations</a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/menus/savannah" className="cursor-pointer">Savannah Location</a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <a href="/locations" className="text-primary hover:text-accent transition-colors font-medium">Locations</a>
            <a href="/rewards" className="text-primary hover:text-accent transition-colors font-medium">Rewards</a>
            <a href="/catering" className="text-primary hover:text-accent transition-colors font-medium">Catering</a>
            <a href="/about" className="text-primary hover:text-accent transition-colors font-medium">About</a>
            <a href="/blog" className="text-primary hover:text-accent transition-colors font-medium">Blog</a>
            <a href="https://order.toasttab.com/egiftcards/toast-charleston" target="_blank" rel="noopener noreferrer" className="text-highlight hover:text-highlight/80 transition-colors font-semibold">Gift Cards</a>
          </div>

          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs px-3 border-accent/20">
                  Order Online <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white border-accent/10">
                {locations.map((location, index) => (
                  <DropdownMenuItem key={index} asChild>
                    <a href={location.orderUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer">{location.name}</a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="bg-highlight hover:bg-highlight/90 text-highlight-foreground text-xs px-3">
                  Get in Line <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white border-accent/10">
                {locations.map((location, index) => (
                  location.waitlistUrl && (
                    <DropdownMenuItem key={index} asChild>
                      <a href={location.waitlistUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer">{location.name}</a>
                    </DropdownMenuItem>
                  )
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                data-testid="mobile-header-order"
                className="md:hidden ml-auto mr-1 inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg bg-highlight px-3.5 text-sm font-bold text-highlight-foreground shadow-sm"
              >
                Order Online
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} className="md:hidden z-50 w-60 bg-white border-accent/10">
              {locations.map((location) => (
                <DropdownMenuItem key={location.name} asChild>
                  <a href={location.orderUrl} target="_blank" rel="noopener noreferrer" className="min-h-[44px] cursor-pointer text-base">{location.name}</a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            className="xl:hidden p-2 transition-transform hover:translate-x-1"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <ChevronLeft className="h-8 w-8 text-primary" />
            ) : (
              <ChevronRight className="h-8 w-8 text-primary" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden py-6 border-t border-accent/10 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="flex flex-col gap-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground px-2">Menu</p>
                <a href="/menus/meeting-street" className="block px-2 py-2 text-primary hover:text-accent transition-colors">Meeting Street</a>
                <a href="/menus/king-street" className="block px-2 py-2 text-primary hover:text-accent transition-colors">King Street</a>
                <a href="/menus/suburbs" className="block px-2 py-2 text-primary hover:text-accent transition-colors">Suburb Locations</a>
                <a href="/menus/savannah" className="block px-2 py-2 text-primary hover:text-accent transition-colors">Savannah Location</a>
              </div>

              <a href="/rewards" className="text-lg font-medium text-primary hover:text-accent transition-colors">Rewards</a>
              <a href="https://order.toasttab.com/egiftcards/toast-charleston" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-highlight hover:text-highlight/80 transition-colors">Gift Cards</a>
              <a href="/about" className="text-lg font-medium text-primary hover:text-accent transition-colors">About Us</a>
              <a href="/locations" className="text-lg font-medium text-primary hover:text-accent transition-colors">Locations</a>
              <a href="/blog" className="text-lg font-medium text-primary hover:text-accent transition-colors">Blog</a>
              <a href="/catering" className="text-lg font-medium text-primary hover:text-accent transition-colors">Catering</a>
              <a href="/franchise" className="text-lg font-medium text-primary hover:text-accent transition-colors">Franchise</a>
              <a href="https://payroll.toasttab.com/jobs/chgllc" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-primary hover:text-accent transition-colors">Careers</a>
              <a href="/contact" className="text-lg font-medium text-primary hover:text-accent transition-colors">Contact Us</a>

              <div className="flex flex-col gap-3 pt-4 border-t border-accent/10">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">Order Online</p>
                  {locations.map((location, index) => (
                    <Button key={index} variant="outline" size="sm" className="w-full justify-start" asChild>
                      <a href={location.orderUrl} target="_blank" rel="noopener noreferrer">{location.name}</a>
                    </Button>
                  ))}
                </div>

                <div className="space-y-2 pt-2">
                  <p className="text-sm font-semibold text-muted-foreground">Get in Line</p>
                  {locations.map((location, index) => (
                    location.waitlistUrl && (
                      <Button key={index} size="sm" className="w-full justify-start bg-highlight hover:bg-highlight/90 text-highlight-foreground" asChild>
                        <a href={location.waitlistUrl} target="_blank" rel="noopener noreferrer">{location.name}</a>
                      </Button>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>

    {/* Sticky mobile ordering bar — sits outside <nav> so its fixed position is not captured by the nav's backdrop filter. */}
    <div
      data-testid="mobile-order-bar"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-accent/10 bg-white/85 backdrop-blur-md shadow-[0_-4px_20px_-8px_rgba(0,0,0,0.2)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="px-4 py-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-highlight text-base font-bold text-highlight-foreground shadow-lg"
            >
              Order Online
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="top"
            align="center"
            sideOffset={10}
            className="md:hidden z-50 w-(--radix-dropdown-menu-trigger-width) bg-white border-accent/10 p-2"
          >
            {locations.map((location) => (
              <DropdownMenuItem key={location.name} asChild>
                <a href={location.orderUrl} target="_blank" rel="noopener noreferrer" className="min-h-[48px] cursor-pointer text-base font-medium">{location.name}</a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
    </>
  );
};

export default Navigation;
