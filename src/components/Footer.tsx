import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="py-16 bg-background border-t border-border-light">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo and brand */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <img src={logo} alt="FlexyWork AI" className="h-10 w-10" />
            <span className="text-2xl font-bold text-foreground">FlexyWork AI</span>
          </div>

          {/* Headline */}
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Eliminate shift confirmation chase in minutes.
          </h3>

          {/* Body copy */}
          <p className="text-lg text-text-subtle mb-8 leading-relaxed max-w-2xl mx-auto">
            Stop wasting hours a week on creating rotas and chasing your contract workers. 
            Upload your roster and use our AI Agent to automatically confirms shifts.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="cta" size="lg" className="min-w-40">
              Get Started
            </Button>
            <Button variant="cta-secondary" size="lg" className="min-w-40">
              Book a free trial
            </Button>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-border-light">
            <p className="text-text-subtle">
              © 2025 FlexyWorkAI. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;