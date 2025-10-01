import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import logo from "@/assets/logo.png";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border-light">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and brand */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="FlexyWork AI" className="h-8 w-8" />
            <span className="text-xl font-bold text-foreground">FlexyWork AI</span>
          </div>

          {/* Navigation items */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#contact" className="text-foreground hover:text-primary transition-smooth">
              Contact
            </a>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="cta-secondary" size="sm">
                Book a free trial
              </Button>
              <Button variant="cta" size="sm">
                Get Started
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              Menu
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;