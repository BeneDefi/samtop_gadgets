import { motion } from 'framer-motion';

const galleryImages = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600',
    alt: 'Multi-monitor trading setup',
    category: 'Setup',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600',
    alt: 'Gaming chair setup',
    category: 'Chair',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600',
    alt: 'Standing desk workspace',
    category: 'Desk',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600',
    alt: 'Ultrawide monitor',
    category: 'Monitor',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600',
    alt: 'Gaming laptop',
    category: 'Laptop',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600',
    alt: 'RGB keyboard setup',
    category: 'Accessories',
  },
];

const GallerySection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Setup Gallery</h2>
          <p className="section-subtitle">
            Get inspired by stunning workspace setups from our community
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 ? 'h-[300px] md:h-full' : 'h-[200px] md:h-[250px]'
                }`}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">
                    {image.category}
                  </span>
                  <h3 className="text-foreground font-semibold">{image.alt}</h3>
                </div>
              </div>

              {/* Border Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 rounded-xl border-2 border-primary/50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;