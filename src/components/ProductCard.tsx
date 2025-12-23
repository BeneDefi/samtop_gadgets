import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product, formatPrice } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart!`, {
      description: formatPrice(product.price),
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`}>
        <div className="product-card group h-full flex flex-col">
          {/* Image Container */}
          <div className="relative overflow-hidden aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.featured && (
                <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-full">
                  FEATURED
                </span>
              )}
              {discount > 0 && (
                <span className="px-3 py-1 bg-destructive text-destructive-foreground text-xs font-bold rounded-full">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="absolute top-3 right-3">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                product.inStock 
                  ? 'bg-primary/20 text-primary' 
                  : 'bg-destructive/20 text-destructive'
              }`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Quick Actions Overlay */}
            <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1.1 }}
                className="opacity-0 group-hover:opacity-100"
                style={{ transitionDelay: '0.1s' }}
              >
                <Button
                  size="icon"
                  variant="secondary"
                  className="w-12 h-12 rounded-full"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1.1 }}
                className="opacity-0 group-hover:opacity-100"
                style={{ transitionDelay: '0.2s' }}
              >
                <Button
                  size="icon"
                  variant="outline"
                  className="w-12 h-12 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Eye className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 flex-1 flex flex-col">
            {/* Brand */}
            <span className="text-xs text-primary font-medium uppercase tracking-wider">
              {product.brand}
            </span>
            
            {/* Name */}
            <h3 className="font-semibold text-foreground mt-1 line-clamp-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-secondary text-secondary" />
              ))}
              <span className="text-xs text-muted-foreground ml-1">(4.8)</span>
            </div>

            {/* Price */}
            <div className="mt-auto pt-4 flex items-center gap-2">
              <span className="text-lg font-bold text-secondary font-orbitron">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
