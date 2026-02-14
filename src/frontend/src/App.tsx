import { Header } from './components/Header';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ServicePricingSection } from './components/sections/ServicePricingSection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/Footer';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { AlertCircle } from 'lucide-react';

function App() {
  const { isLoginError, loginError } = useInternetIdentity();

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Focus the first input in the contact form
      setTimeout(() => {
        const firstInput = contactSection.querySelector('input');
        firstInput?.focus();
      }, 500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {isLoginError && loginError && (
        <div className="bg-background py-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Authentication Error</AlertTitle>
              <AlertDescription>
                {loginError.message}
              </AlertDescription>
            </Alert>
          </div>
        </div>
      )}
      <main className="flex-1">
        <HeroSection onCtaClick={scrollToContact} />
        <AboutSection />
        <ServicesSection />
        <ServicePricingSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
