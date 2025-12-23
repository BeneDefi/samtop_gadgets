import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import ImageCarousel from './ImageCarousel';
import Interactive3DMonitor from './3d/Interactive3DMonitor';
import FloatingGadgets from './3d/FloatingGadgets';

const HeroSection = () => {
  const whatsappLink = "https://wa.me/2347040339641?text=Hello%20Samtop%20Gadgets!%20I'm%20interested%20in%20building%20my%20perfect%20workspace%20setup.";

  return (
    <section className="relative min-h-screen pt-20 overflow-hidden bg-gradient-hero">
      {/* Floating 3D Background */}
      <FloatingGadgets />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm text-primary font-medium">Premium Workspace Setups</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              <span className="text-foreground">Elevate Your</span>
              <br />
              <span className="text-gradient-primary">Workspace</span>
              <br />
              <span className="text-gradient-gold">Experience</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Nigeria's premier destination for premium monitors, gaming setups, 
              and workspace solutions. Built for traders, gamers, and creators.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/shop">
                <Button className="samtop-button w-full sm:w-auto group">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Products
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="samtop-button-outline w-full sm:w-auto flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Chat With Us
                </Button>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border"
            >
              {[
                { value: '500+', label: 'Happy Customers' },
                { value: '100+', label: 'Products' },
                { value: '24hrs', label: 'Lagos Delivery' },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="font-orbitron text-2xl md:text-3xl font-bold text-secondary">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Monitor */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-radial from-primary/20 to-transparent rounded-full blur-3xl" />
              <Interactive3DMonitor />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ImageCarousel />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
