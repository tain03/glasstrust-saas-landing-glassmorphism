import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster, toast } from 'sonner';
import { ShieldCheck, Zap, BarChart, ArrowRight, Loader2 } from 'lucide-react';
import { HeroIllustration } from '@/components/HeroIllustration';
import { FeatureCard } from '@/components/FeatureCard';
import { Footer } from '@/components/Footer';
const features = [
  {
    icon: <ShieldCheck />,
    title: 'Unbreakable Security',
    description: 'Our platform uses military-grade encryption to keep your data safe and secure, 24/7.',
  },
  {
    icon: <Zap />,
    title: 'Blazing Fast Performance',
    description: 'Experience unparalleled speed with our globally distributed infrastructure and optimized architecture.',
  },
  {
    icon: <BarChart />,
    title: 'Actionable Insights',
    description: 'Gain a competitive edge with our advanced analytics and turn data into decisions.',
  },
];
export function HomePage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const handleHeroSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Welcome aboard!', {
        description: `A confirmation has been sent to ${email}.`,
      });
      setEmail('');
    }, 1500);
  };
  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-background dark:bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)]"></div>
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-orange-400" />
              <span className="text-xl font-bold font-display">GlassTrust</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost">Sign In</Button>
              <Button className="btn-gradient hidden sm:inline-flex">Get Started</Button>
              <ThemeToggle className="relative top-0 right-0" />
            </div>
          </div>
        </div>
      </header>
      <main>
        {/* Hero Section */}
        <section className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="text-center lg:text-left"
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tighter leading-tight">
                  Experience the <span className="text-gradient bg-gradient-to-r from-blue-500 to-orange-400">Future of Trust</span>, Today.
                </h1>
                <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
                  GlassTrust provides unparalleled transparency and security for your digital assets, powered by cutting-edge technology and a commitment to excellence.
                </p>
                <form onSubmit={handleHeroSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="h-12 text-base bg-secondary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                  <Button type="submit" size="lg" className="btn-gradient h-12 text-base font-semibold w-full sm:w-auto" disabled={isLoading}>
                    {isLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      'Request Access'
                    )}
                  </Button>
                </form>
              </motion.div>
              <div className="relative">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </section>
        {/* Features Section */}
        <section className="py-20 md:py-28 lg:py-32 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Why GlassTrust is Different</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We're not just another platform. We're a new standard for security, performance, and intelligence.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard key={index} {...feature} />
              ))}
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="py-20 md:py-28 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden p-8 md:p-12 lg:p-16 bg-gradient-to-r from-blue-600 to-orange-500">
              <div className="absolute inset-0 bg-gradient-mesh opacity-20"></div>
              <div className="relative text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold font-display">Ready to Elevate Your Security?</h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-blue-100">
                  Join the waitlist and be the first to experience the GlassTrust revolution. Secure your spot today.
                </p>
                <div className="mt-8">
                  <Button size="lg" variant="secondary" className="h-12 text-base font-semibold bg-white/90 text-primary hover:bg-white">
                    Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Toaster richColors closeButton />
    </div>
  );
}