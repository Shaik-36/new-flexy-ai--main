import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-32 pb-20 bg-hero-gradient">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Eliminate shift confirmation chase in{" "}
            <span className="text-primary">minutes</span>
          </h1>

          {/* Body copy */}
          <p className="text-xl md:text-2xl text-text-subtle mb-8 leading-relaxed max-w-3xl mx-auto">
            Stop wasting hours a week on creating rotas and chasing your contract workers. 
            Upload your roster and use our AI Agent to automatically confirms shifts.
          </p>

          {/* Bullet points */}
          <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
            <div className="flex items-start gap-3 text-left">
              <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
              <span className="text-foreground">
                Upload your rota in and configure rules in minutes
              </span>
            </div>
            <div className="flex items-start gap-3 text-left">
              <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
              <span className="text-foreground">
                Phone-based confirmation, no separate app required
              </span>
            </div>
            <div className="flex items-start gap-3 text-left">
              <CheckCircle className="text-primary mt-1 flex-shrink-0" size={20} />
              <span className="text-foreground">
                Instant dashboard updates for 100% roster certainty
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="cta" size="lg" className="min-w-40">
              Get Started
            </Button>
            <Button variant="cta-secondary" size="lg" className="min-w-40">
              Book a free trial
            </Button>
          </div>

          {/* Video placeholder */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-section-bg border-2 border-dashed border-border-light rounded-xl p-16 text-center">
              <div className="text-6xl mb-4">🎥</div>
              <p className="text-text-subtle text-lg">Video Placeholder</p>
              <p className="text-text-subtle text-sm mt-2">Demo video will be placed here</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;