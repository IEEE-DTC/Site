import { useCallback, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MoonIcon, SunIcon, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./ui/sheet";
import { useTheme } from "@/providers/theme-provider";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleSectionNavigation = useCallback(
    (sectionId: string) => {
      const targetHash = `#${sectionId}`;

      if (location.pathname === "/" && location.hash === targetHash) {
        scrollToSection(sectionId);
        return;
      }

      navigate({ pathname: "/", hash: targetHash });
    },
    [location.hash, location.pathname, navigate, scrollToSection]
  );

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const sectionId = location.hash.replace("#", "");
      requestAnimationFrame(() => scrollToSection(sectionId));
    }
  }, [location, scrollToSection]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 h-10">
            <img src="/images/ieee-logo.png" alt="IEEE DTC" className="h-8" />
            <span className="font-bold text-lg leading-none flex items-center">IEEE DTC</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 h-16">
            <Link
              to="/#about"
              onClick={(event) => {
                event.preventDefault();
                handleSectionNavigation("about");
              }}
              className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-full px-2"
            >
              About
            </Link>
            <Link
              to="/#events"
              onClick={(event) => {
                event.preventDefault();
                handleSectionNavigation("events");
              }}
              className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-full px-2"
            >
              Events
            </Link>
            <Link
              to="/#achievements"
              onClick={(event) => {
                event.preventDefault();
                handleSectionNavigation("achievements");
              }}
              className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-full px-2"
            >
              Achievements
            </Link>
            <Link
              to="/#team"
              onClick={(event) => {
                event.preventDefault();
                handleSectionNavigation("team");
              }}
              className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-full px-2"
            >
              Team
            </Link>
            <Link to="/reports" className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-full px-2">Reports</Link>
            <Link
              to="/#contact"
              onClick={(event) => {
                event.preventDefault();
                handleSectionNavigation("contact");
              }}
              className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-full px-2"
            >
              Contact
            </Link>
          </div>

          {/* Theme Toggle and Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? (
                <MoonIcon className="h-5 w-5" />
              ) : (
                <SunIcon className="h-5 w-5" />
              )}
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-4">
                    <SheetClose asChild>
                      <Link
                        to="/#about"
                        onClick={(event) => {
                          event.preventDefault();
                          handleSectionNavigation("about");
                        }}
                        className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-10"
                      >
                        About
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        to="/#events"
                        onClick={(event) => {
                          event.preventDefault();
                          handleSectionNavigation("events");
                        }}
                        className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-10"
                      >
                        Events
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        to="/#achievements"
                        onClick={(event) => {
                          event.preventDefault();
                          handleSectionNavigation("achievements");
                        }}
                        className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-10"
                      >
                        Achievements
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        to="/#team"
                        onClick={(event) => {
                          event.preventDefault();
                          handleSectionNavigation("team");
                        }}
                        className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-10"
                      >
                        Team
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link to="/reports" className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-10">Reports</Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        to="/#contact"
                        onClick={(event) => {
                          event.preventDefault();
                          handleSectionNavigation("contact");
                        }}
                        className="text-foreground/80 hover:text-foreground transition-colors flex items-center h-10"
                      >
                        Contact
                      </Link>
                    </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
