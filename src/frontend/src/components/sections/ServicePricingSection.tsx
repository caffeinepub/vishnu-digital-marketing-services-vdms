import { 
  Share2, 
  Target, 
  Globe, 
  Search, 
  Users, 
  Palette,
  Facebook,
  Instagram,
  FileText,
  TrendingUp,
  MapPin,
  Phone,
  MessageCircle,
  Megaphone,
  Image,
  Layout
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PricingItem {
  name: string;
  price: string;
  qualifier?: string;
  isBestValue?: boolean;
}

interface PricingCategory {
  title: string;
  icon: React.ElementType;
  color: 'primary' | 'secondary';
  items: PricingItem[];
}

export function ServicePricingSection() {
  const pricingCategories: PricingCategory[] = [
    {
      title: 'Social Media Marketing',
      icon: Share2,
      color: 'primary',
      items: [
        { name: 'Facebook Page Management', price: '₹3,000', qualifier: '/month' },
        { name: 'Instagram Page Management', price: '₹3,000', qualifier: '/month' },
        { name: 'Facebook + Instagram Combo', price: '₹5,000', qualifier: '/month', isBestValue: true },
        { name: 'Content Creation (10 Posts)', price: '₹2,000', qualifier: '/month' }
      ]
    },
    {
      title: 'Paid Advertising',
      icon: Target,
      color: 'secondary',
      items: [
        { name: 'Facebook Ads Setup', price: '₹1,500', qualifier: '(One Time)' },
        { name: 'Facebook Ads Management', price: '₹3,000', qualifier: '/month' },
        { name: 'Google Ads Setup', price: '₹2,000', qualifier: '(One Time)' },
        { name: 'Google Ads Management', price: '₹4,000', qualifier: '/month' }
      ]
    },
    {
      title: 'Website Services',
      icon: Globe,
      color: 'primary',
      items: [
        { name: 'Basic Business Website', price: '₹7,000' },
        { name: 'Professional Website', price: '₹12,000', isBestValue: true },
        { name: 'Landing Page', price: '₹3,000' },
        { name: 'E-commerce Website', price: '₹20,000', qualifier: 'Starting' }
      ]
    },
    {
      title: 'SEO Services',
      icon: Search,
      color: 'secondary',
      items: [
        { name: 'Basic SEO', price: '₹5,000', qualifier: '/month' },
        { name: 'Standard SEO', price: '₹8,000', qualifier: '/month', isBestValue: true },
        { name: 'Advanced SEO', price: '₹12,000', qualifier: '/month' },
        { name: 'Local SEO', price: '₹3,000', qualifier: '/month' }
      ]
    },
    {
      title: 'Lead Generation',
      icon: Users,
      color: 'primary',
      items: [
        { name: 'Facebook Lead Campaign', price: '₹3,500', qualifier: '/month' },
        { name: 'WhatsApp Lead Campaign', price: '₹4,000', qualifier: '/month', isBestValue: true },
        { name: 'Call Lead Campaign', price: '₹5,000', qualifier: '/month' }
      ]
    },
    {
      title: 'Branding & Design',
      icon: Palette,
      color: 'secondary',
      items: [
        { name: 'Logo Design', price: '₹1,500' },
        { name: 'Social Media Post Design', price: '₹1,200', qualifier: '(10 Posts)' },
        { name: 'Banner Design', price: '₹500', qualifier: 'per design' }
      ]
    }
  ];

  return (
    <section id="service-pricing" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Service <span className="text-primary">Pricing</span>
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent and affordable pricing for all your digital marketing needs
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {pricingCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div
                key={categoryIndex}
                className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
              >
                {/* Category Header */}
                <div
                  className={`p-6 ${
                    category.color === 'primary' ? 'bg-primary/5' : 'bg-secondary/5'
                  } border-b border-border`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        category.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                      }`}
                    >
                      <Icon
                        className={category.color === 'primary' ? 'text-primary' : 'text-secondary'}
                        size={24}
                      />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                </div>

                {/* Pricing Items */}
                <div className="p-6">
                  <div className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className={`relative p-4 rounded-lg border transition-all ${
                          item.isBestValue
                            ? 'border-primary/50 bg-primary/5 shadow-sm'
                            : 'border-border bg-card hover:border-primary/30'
                        }`}
                      >
                        {item.isBestValue && (
                          <Badge
                            className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground font-semibold shadow-md"
                          >
                            Best Value
                          </Badge>
                        )}
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground leading-snug">
                              {item.name}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-lg font-bold text-primary whitespace-nowrap">
                              {item.price}
                            </p>
                            {item.qualifier && (
                              <p className="text-xs text-muted-foreground whitespace-nowrap">
                                {item.qualifier}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need a custom package? Let's discuss your requirements!
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg"
            onClick={(e) => {
              e.preventDefault();
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Get a Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}
