import { Upload, Settings, Zap, BarChart } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "1",
      icon: Upload,
      title: "Upload Roster",
      description: "Add your staff list with contact details and availability preferences.",
    },
    {
      number: "2",
      icon: Settings,
      title: "Set Rules",
      description: "Set shift confirmation timing, and retry attempts.",
    },
    {
      number: "3",
      icon: Zap,
      title: "Automated follow-up",
      description: "Our agent contacts staff automatically and records all responses.",
    },
    {
      number: "4",
      icon: BarChart,
      title: "Results",
      description: "An interactive dashboard provides a transparent distribution of worker shifts.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How it works
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-8">
                  <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                    {step.number}
                  </div>
                  <div className="bg-section-bg rounded-lg p-4 w-fit mx-auto">
                    <step.icon className="text-primary" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-text-subtle leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;