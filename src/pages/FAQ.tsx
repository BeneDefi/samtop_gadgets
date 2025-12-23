import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { faqItems } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const cartCount = useCartStore((state) => state.getItemCount());

  const categories = [...new Set(faqItems.map((item) => item.category))];

  return (
    <>
      <Helmet>
        <title>FAQ - Samtop Gadgets | Frequently Asked Questions</title>
        <meta name="description" content="Find answers to common questions about delivery, returns, warranties, and payment methods at Samtop Gadgets." />
      </Helmet>

      <Header cartCount={cartCount} />
      
      <main className="min-h-screen pt-24 pb-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-foreground mb-4">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h1>
            <p className="text-muted-foreground text-lg">Everything you need to know about shopping with us</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary">
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-5">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-center mt-12 p-8 bg-card rounded-2xl border border-border">
            <h2 className="font-orbitron text-xl font-bold text-foreground mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-6">Our team is ready to help you find the perfect setup</p>
            <a href="https://wa.me/2347040339641" target="_blank" rel="noopener noreferrer">
              <Button className="samtop-button">
                <MessageCircle className="w-4 h-4 mr-2" />
                <span className="relative z-10">Chat on WhatsApp</span>
              </Button>
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default FAQ;