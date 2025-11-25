import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ieeeLogoImage from "/assets/ieee-logo.png";

const navigationItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "team", label: "Core Team" },
  { id: "events", label: "Events" },
  { id: "highlights", label : "Highlights"},
  { id: "contact", label: "Contact Us" },
];

export const FloatingSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-6 left-6 z-50 md:hidden ieee-glow bg-card/80 backdrop-blur-sm border-primary/20"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-80 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } bg-card/90 backdrop-blur-md border-r border-primary/20`}
      >
        <div className="flex h-full flex-col">
          {/* Logo Section */}
          <div className="p-6 border-b border-primary/20">
            <div className="flex items-center space-x-3">
              <img
                src={ieeeLogoImage}
                alt="IEEE Logo"
                className="h-12 w-12 logo-bounce cursor-pointer"
                onClick={() => scrollToSection("home")}
              />
              <div>
                <h2 className="text-lg font-display font-semibold text-foreground">
                  IEEE-DTC
                </h2>
                <p className="text-sm text-muted-foreground">Student Branch</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6">
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="group flex w-full items-center rounded-lg px-4 py-3 text-left text-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <span className="text-base font-medium">{item.label}</span>
                    <div className="ml-auto h-0.5 w-0 bg-primary transition-all duration-200 group-hover:w-4"></div>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-primary/20">
            <p className="text-xs text-muted-foreground text-center">
              Advancing Technology for Humanity
            </p>
            <div className="mt-2 flex justify-center">
              <div className="h-1 w-12 ieee-gradient rounded-full"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};