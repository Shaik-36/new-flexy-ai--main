import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Will staff need a separate app?",
      answer: "No. Staff receive regular phone calls and SMS messages.",
    },
    {
      question: "Can we pause a run?",
      answer: "Yes. You can pause, modify, or stop confirmation runs at any time through the dashboard.",
    },
    {
      question: "Industries supported",
      answer: "Security, cleaning, events, healthcare. We're starting with these sectors and expanding based on demand.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-section-bg">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-background rounded-xl border border-border-light overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-section-bg transition-smooth"
                >
                  <h3 className="text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <Minus className="text-primary" size={20} />
                    ) : (
                      <Plus className="text-primary" size={20} />
                    )}
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-8 pb-6">
                    <p className="text-text-subtle leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;