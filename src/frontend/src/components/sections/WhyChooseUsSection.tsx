import { Award, DollarSign, Zap, Headphones } from 'lucide-react';

export function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Award,
      title: 'Experienced Team',
      description: 'Our skilled professionals bring years of expertise in digital marketing and proven track records of success.'
    },
    {
      icon: DollarSign,
      title: 'Affordable Pricing',
      description: 'Get premium quality services at competitive prices that fit your budget without compromising on results.'
    },
    {
      icon: Zap,
      title: 'Fast Results',
      description: 'We implement efficient strategies that deliver quick, measurable results to accelerate your business growth.'
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: 'Enjoy dedicated support from our team who are always ready to help you succeed and answer your questions.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="text-primary">VDMS</span>
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to delivering exceptional value and results for every client
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-primary" size={32} />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-3">{reason.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to take your business to the next level?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-all hover:scale-105 shadow-md hover:shadow-orange-glow"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}
