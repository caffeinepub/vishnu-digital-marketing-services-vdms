import { Target, TrendingUp, Users } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              About <span className="text-primary">VDMS</span>
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          {/* Main Content */}
          <div className="text-center mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Vishnu Digital Marketing Services (VDMS) is a leading digital marketing agency dedicated to helping businesses grow their online presence and achieve measurable success. We specialize in creating customized marketing strategies that drive traffic, generate leads, and increase conversions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our team of experienced professionals combines creativity with data-driven insights to deliver exceptional results for businesses of all sizes. Whether you're looking to boost your social media presence, improve your search rankings, or create a stunning website, we have the expertise to make it happen.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="text-primary" size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">Targeted Approach</h3>
              <p className="text-sm text-muted-foreground">
                We focus on reaching your ideal customers with precision marketing strategies.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-secondary" size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">Growth Focused</h3>
              <p className="text-sm text-muted-foreground">
                Every strategy is designed to drive measurable business growth and ROI.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="text-primary" size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">Client Success</h3>
              <p className="text-sm text-muted-foreground">
                Your success is our priority. We work closely with you every step of the way.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
