import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import CategoryGrid from '@/components/CategoryGrid';
import ProductCard from '@/components/ProductCard';
import TestimonialsSection from '@/components/TestimonialsSection';
import GallerySection from '@/components/GallerySection';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Truck, Headphones, CreditCard } from 'lucide-react';

const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

const features = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day delivery in Lagos & Akure',
  },
  {
    icon: Shield,
    title: 'Warranty',
    description: 'Up to 2 years manufacturer warranty',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'WhatsApp support always available',
  },
  {
    icon: CreditCard,
    title: 'Secure Payment',
    description: 'Bank transfer & pay on delivery',
  },
];

const Index = () => {
  const cartCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Samtop Gadgets - Premium Workspace Setups in Nigeria</title>
        <meta 
          name="description" 
          content="Nigeria's premier destination for premium monitors, gaming laptops, ergonomic chairs, and workspace solutions. Built for traders, gamers, and creators." 
        />
        <meta name="keywords" content="monitors, gaming laptops, trading setup, workspace Nigeria, Samtop Gadgets" />
      </Helmet>

      <Header cartCount={cartCount} />
      
      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Features Bar */}
        <section className="py-12 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <CategoryGrid />

        {/* Featured Products */}
        <section className="py-20 bg-gradient-to-b from-card to-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12"
            >
              <div>
                <h2 className="section-title">Featured Products</h2>
                <p className="text-muted-foreground">Handpicked premium gadgets for your perfect setup</p>
              </div>
              <Link to="/shop">
                <Button variant="outline" className="group border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  View All Products
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <GallerySection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-background to-secondary/20" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/30 rounded-full blur-[100px]" />
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-6">
                Ready to Build Your
                <span className="text-gradient-gold"> Dream Setup?</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Use our custom package builder to create the perfect workspace 
                tailored to your needs and budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/packages">
                  <Button className="samtop-button">
                    <span className="relative z-10">Build Custom Package</span>
                  </Button>
                </Link>
                <a href="https://wa.me/2347040339641" target="_blank" rel="noopener noreferrer">
                  <Button className="samtop-button-outline">
                    Get Expert Help
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Index;
