import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface Slide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  cta?: {
    text: string;
    link: string;
  };
}

const slides: Slide[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1200',
    title: 'Premium Monitors',
    subtitle: 'Ultrawide curved displays for the ultimate trading & gaming experience',
    cta: { text: 'Shop Monitors', link: '/shop?category=monitors' },
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1200',
    title: 'Gaming Laptops',
    subtitle: 'Powerful machines for gamers, creators, and professionals',
    cta: { text: 'Explore Laptops', link: '/shop?category=laptops' },
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=1200',
    title: 'Ergonomic Chairs',
    subtitle: 'Work in comfort with premium gaming and office chairs',
    cta: { text: 'View Chairs', link: '/shop?category=chairs' },
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=1200',
    title: 'Complete Workstations',
    subtitle: 'Build your dream setup with our custom package builder',
    cta: { text: 'Build Package', link: '/packages' },
  },
];

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.4,
      },
    }),
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl">
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <div className="relative w-full h-full">
            <img
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className="w-full h-full object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
            
            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="container mx-auto px-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="max-w-lg"
                >
                  <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-foreground mb-4">
                    {slides[currentIndex].title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    {slides[currentIndex].subtitle}
                  </p>
                  {slides[currentIndex].cta && (
                    <Button className="samtop-button">
                      <span className="relative z-10">{slides[currentIndex].cta.text}</span>
                    </Button>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80 text-foreground"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/50 backdrop-blur-sm hover:bg-background/80 text-foreground"
        onClick={nextSlide}
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-primary w-8'
                : 'bg-foreground/30 hover:bg-foreground/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;