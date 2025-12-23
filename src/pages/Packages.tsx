import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  Monitor, 
  Armchair, 
  Table, 
  Keyboard,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { products, Product, formatPrice } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PackageItem extends Product {
  quantity: number;
}

const steps = [
  { id: 1, title: 'Monitors', icon: Monitor, category: 'monitors' },
  { id: 2, title: 'Chairs', icon: Armchair, category: 'chairs' },
  { id: 3, title: 'Desks', icon: Table, category: 'desks' },
  { id: 4, title: 'Accessories', icon: Keyboard, category: 'accessories' },
  { id: 5, title: 'Review', icon: Check, category: null },
];

const prebuiltPackages = [
  {
    id: 'trader-basic',
    name: 'Trader Basic',
    description: 'Dual monitor setup for day trading',
    price: 950000,
    items: ['mon-004', 'mon-005', 'chr-002', 'dsk-002'],
  },
  {
    id: 'trader-pro',
    name: 'Trader Pro',
    description: 'Premium ultrawide trading station',
    price: 1368000,
    items: ['mon-001', 'chr-001', 'dsk-001', 'acc-001'],
  },
  {
    id: 'gamer-setup',
    name: 'Gaming Setup',
    description: 'Ultimate gaming experience',
    price: 1850000,
    items: ['mon-003', 'chr-001', 'dsk-001', 'acc-002'],
  },
];

const Packages = () => {
  const cartCount = useCartStore((state) => state.getItemCount());
  const addItem = useCartStore((state) => state.addItem);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedItems, setSelectedItems] = useState<PackageItem[]>([]);
  const [showPrebuilt, setShowPrebuilt] = useState(true);

  const currentCategory = steps.find((s) => s.id === currentStep)?.category;
  const categoryProducts = currentCategory 
    ? products.filter((p) => p.category === currentCategory)
    : [];

  const totalPrice = useMemo(() => {
    return selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [selectedItems]);

  const addToPackage = (product: Product) => {
    setSelectedItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    toast.success(`Added ${product.name}!`);
  };

  const removeFromPackage = (productId: string) => {
    setSelectedItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setSelectedItems((prev) => {
      return prev.map((item) => {
        if (item.id === productId) {
          const newQty = Math.max(0, item.quantity + delta);
          if (newQty === 0) return null;
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean) as PackageItem[];
    });
  };

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      toast.error('Please add items to your package');
      return;
    }

    const itemsList = selectedItems
      .map((item) => `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`)
      .join('\n');

    const message = encodeURIComponent(
      `*Custom Package Order*\n\n${itemsList}\n\n*Total: ${formatPrice(totalPrice)}*\n\nPlease confirm availability and delivery.`
    );

    window.open(`https://wa.me/2347040339641?text=${message}`, '_blank');
  };

  const handlePrebuiltSelect = (pkg: typeof prebuiltPackages[0]) => {
    const pkgItems = pkg.items
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean) as Product[];
    
    setSelectedItems(pkgItems.map((p) => ({ ...p, quantity: 1 })));
    setShowPrebuilt(false);
    setCurrentStep(5); // Go to review
    toast.success(`${pkg.name} package loaded!`);
  };

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <>
      <Helmet>
        <title>Build Your Package - Samtop Gadgets | Custom Workspace Builder</title>
        <meta 
          name="description" 
          content="Create your perfect workspace bundle with our custom package builder. Select monitors, chairs, desks, and accessories with live pricing." 
        />
      </Helmet>

      <Header cartCount={cartCount} />
      
      <main className="min-h-screen pt-24 pb-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-foreground mb-4">
              Build Your <span className="text-gradient-gold">Package</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Create the perfect workspace tailored to your needs with our interactive builder
            </p>
          </motion.div>

          {/* Pre-built Packages Toggle */}
          {showPrebuilt && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-orbitron text-2xl font-bold text-foreground">
                  <Sparkles className="inline-block w-6 h-6 text-secondary mr-2" />
                  Quick Start Packages
                </h2>
                <Button variant="outline" onClick={() => setShowPrebuilt(false)}>
                  Build Custom
                </Button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {prebuiltPackages.map((pkg, index) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-card rounded-2xl p-6 border border-border hover:border-primary transition-all cursor-pointer group"
                    onClick={() => handlePrebuiltSelect(pkg)}
                  >
                    <h3 className="font-orbitron text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {pkg.name}
                    </h3>
                    <p className="text-muted-foreground mb-4">{pkg.description}</p>
                    <div className="text-2xl font-bold text-secondary font-orbitron mb-4">
                      {formatPrice(pkg.price)}
                    </div>
                    <Button className="w-full samtop-button">
                      <span className="relative z-10">Select Package</span>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Wizard Interface */}
          {!showPrebuilt && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Step Indicators */}
                <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4">
                  {steps.map((step, index) => (
                    <motion.button
                      key={step.id}
                      onClick={() => setCurrentStep(step.id)}
                      className={`flex flex-col items-center min-w-[80px] ${
                        step.id === currentStep
                          ? 'text-primary'
                          : step.id < currentStep
                          ? 'text-secondary'
                          : 'text-muted-foreground'
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-colors ${
                        step.id === currentStep
                          ? 'bg-primary text-primary-foreground'
                          : step.id < currentStep
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        <step.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium">{step.title}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Product Selection */}
                {currentStep < 5 && (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-card rounded-2xl p-6 border border-border"
                  >
                    <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                      Select {steps[currentStep - 1].title}
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
                      {categoryProducts.map((product) => {
                        const isSelected = selectedItems.some((i) => i.id === product.id);
                        return (
                          <motion.div
                            key={product.id}
                            whileHover={{ scale: 1.02 }}
                            className={`relative rounded-xl overflow-hidden border transition-all cursor-pointer ${
                              isSelected
                                ? 'border-primary ring-2 ring-primary/20'
                                : 'border-border hover:border-primary/50'
                            }`}
                            onClick={() => addToPackage(product)}
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-32 object-cover"
                            />
                            <div className="p-4">
                              <p className="text-xs text-primary mb-1">{product.brand}</p>
                              <h3 className="font-semibold text-foreground text-sm line-clamp-2 mb-2">
                                {product.name}
                              </h3>
                              <p className="text-secondary font-bold font-orbitron">
                                {formatPrice(product.price)}
                              </p>
                            </div>
                            {isSelected && (
                              <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-primary-foreground" />
                              </div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between mt-6 pt-6 border-t border-border">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                      <Button onClick={nextStep} className="samtop-button">
                        <span className="relative z-10 flex items-center">
                          {currentStep === 4 ? 'Review Package' : 'Next'}
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </span>
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Review Step */}
                {currentStep === 5 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-card rounded-2xl p-6 border border-border"
                  >
                    <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                      Review Your Package
                    </h2>

                    {selectedItems.length === 0 ? (
                      <div className="text-center py-12">
                        <p className="text-muted-foreground mb-4">No items selected yet</p>
                        <Button onClick={() => setCurrentStep(1)}>Start Building</Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {selectedItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 p-4 bg-muted rounded-xl"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <p className="text-xs text-primary">{item.brand}</p>
                              <h3 className="font-semibold text-foreground">{item.name}</h3>
                              <p className="text-secondary font-bold font-orbitron">
                                {formatPrice(item.price)}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="icon"
                                variant="outline"
                                className="w-8 h-8"
                                onClick={() => updateQuantity(item.id, -1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="w-8 text-center font-bold">{item.quantity}</span>
                              <Button
                                size="icon"
                                variant="outline"
                                className="w-8 h-8"
                                onClick={() => updateQuantity(item.id, 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                              <Button
                                size="icon"
                                variant="destructive"
                                className="w-8 h-8 ml-2"
                                onClick={() => removeFromPackage(item.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-between mt-6 pt-6 border-t border-border">
                      <Button variant="outline" onClick={() => setCurrentStep(1)}>
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Edit Package
                      </Button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Sidebar - Live Pricing */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="sticky top-28 bg-card rounded-2xl p-6 border border-border"
                >
                  <h3 className="font-orbitron font-bold text-foreground mb-6">
                    Your Package
                  </h3>

                  {selectedItems.length === 0 ? (
                    <p className="text-muted-foreground text-sm mb-6">
                      Start adding items to build your package
                    </p>
                  ) : (
                    <div className="space-y-3 mb-6 max-h-[300px] overflow-y-auto">
                      {selectedItems.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-muted-foreground truncate pr-2">
                            {item.name} x{item.quantity}
                          </span>
                          <span className="text-foreground font-medium">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="border-t border-border pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-foreground">Total</span>
                      <span className="text-2xl font-bold text-secondary font-orbitron">
                        {formatPrice(totalPrice)}
                      </span>
                    </div>
                  </div>

                  <Button
                    className="w-full samtop-button mb-3"
                    onClick={handleCheckout}
                    disabled={selectedItems.length === 0}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    <span className="relative z-10">Order via WhatsApp</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      selectedItems.forEach((item) => {
                        for (let i = 0; i < item.quantity; i++) {
                          addItem(item);
                        }
                      });
                      toast.success('Package added to cart!');
                    }}
                    disabled={selectedItems.length === 0}
                  >
                    Add All to Cart
                  </Button>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Packages;
