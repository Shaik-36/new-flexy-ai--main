import { Phone, BarChart3, Database, Settings } from "lucide-react";

const ProductFeatures = () => {
  const features = [
    {
      icon: Phone,
      title: "Automated AI Calls/SMS",
      description: "You stop chasing people. Shifts are confirmed instantly.",
    },
    {
      icon: BarChart3,
      title: "Real-time status dashboard",
      description: "You always know your roster is filled and accurate.",
    },
    {
      icon: Database,
      title: "RAG entity resolution",
      description: "You don't waste time correcting data entry errors.",
    },
    {
      icon: Settings,
      title: "Configurable rules & retries",
      description: "You guarantee coverage while respecting staff preferences.",
    },
  ];

  return (
    <section className="py-20 bg-section-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Product Features
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-background rounded-xl p-8 shadow-md hover:shadow-lg transition-smooth">
                <div className="bg-primary/10 rounded-lg p-4 w-fit mb-6">
                  <feature.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-text-subtle leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;