import { Share2, Facebook, Globe, Target, Search } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build your brand presence and engage with your audience across all major social platforms.',
      color: 'primary'
    },
    {
      icon: Facebook,
      title: 'Facebook & Instagram Ads',
      description: 'Reach millions of potential customers with targeted advertising campaigns that convert.',
      color: 'secondary'
    },
    {
      icon: Globe,
      title: 'Website Design',
      description: 'Create stunning, responsive websites that captivate visitors and drive business growth.',
      color: 'primary'
    },
    {
      icon: Target,
      title: 'Lead Generation',
      description: 'Generate high-quality leads and turn prospects into loyal customers with proven strategies.',
      color: 'secondary'
    },
    {
      icon: Search,
      title: 'SEO Services',
      description: 'Improve your search engine rankings and increase organic traffic to your website.',
      color: 'primary'
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital marketing solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-card p-6 rounded-lg border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div
                  className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 ${
                    service.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                  }`}
                >
                  <Icon
                    className={service.color === 'primary' ? 'text-primary' : 'text-secondary'}
                    size={28}
                  />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
