import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Monitor, 
  Laptop, 
  Armchair, 
  Table, 
  Keyboard, 
  Smartphone,
  ArrowRight
} from 'lucide-react';

const categories = [
  {
    id: 'monitors',
    name: 'Monitors',
    icon: Monitor,
    description: 'Ultrawide, curved & IPS displays',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
    count: 15,
  },
  {
    id: 'laptops',
    name: 'Laptops',
    icon: Laptop,
    description: 'Gaming, business & creator laptops',
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400',
    count: 12,
  },
  {
    id: 'chairs',
    name: 'Chairs',
    icon: Armchair,
    description: 'Ergonomic gaming & office chairs',
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400',
    count: 8,
  },
  {
    id: 'desks',
    name: 'Desks',
    icon: Table,
    description: 'Electric sit-stand & gaming desks',
    image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400',
    count: 6,
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: Keyboard,
    description: 'Keyboards, mice, mats & more',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400',
    count: 25,
  },
  {
    id: 'phones',
    name: 'Phones',
    icon: Smartphone,
    description: 'Latest smartphones & tablets',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
    count: 10,
  },
];

const CategoryGrid = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">
            Find the perfect gadgets for your workspace from our curated collection
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/shop?category=${category.id}`}
                className="block"
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <motion.div
                  className="relative h-64 md:h-80 rounded-2xl overflow-hidden group"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Background Image */}
                  <img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                  
                  {/* Icon */}
                  <motion.div
                    className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-primary/20 backdrop-blur-sm flex items-center justify-center"
                    animate={{ 
                      scale: hoveredId === category.id ? 1.1 : 1,
                      backgroundColor: hoveredId === category.id ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.2)'
                    }}
                  >
                    <category.icon className={`w-6 h-6 transition-colors ${
                      hoveredId === category.id ? 'text-primary-foreground' : 'text-primary'
                    }`} />
                  </motion.div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-orbitron font-bold text-lg text-foreground mb-1">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-primary font-medium">
                        {category.count} Products
                      </span>
                      <motion.div
                        animate={{ x: hoveredId === category.id ? 5 : 0 }}
                        className="text-primary"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Hover Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-primary pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === category.id ? 1 : 0 }}
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
