import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  Target, 
  Users, 
  Award, 
  Leaf,
  MessageCircle,
  MapPin,
  Calendar,
  TrendingUp,
  Heart
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';

const teamMembers = [
  {
    name: 'Samtop',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Tech enthusiast with a passion for creating perfect workspaces',
  },
  {
    name: 'Adaeze Okonkwo',
    role: 'Operations Manager',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    bio: 'Ensures smooth logistics and customer satisfaction',
  },
  {
    name: 'Chidi Eze',
    role: 'Tech Specialist',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    bio: 'Expert in monitors, setups, and technical specifications',
  },
  {
    name: 'Funke Adeyemi',
    role: 'Customer Success',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    bio: 'Dedicated to helping customers find their perfect setup',
  },
];

const milestones = [
  { year: '2020', title: 'Founded', description: 'Samtop Gadgets launched in Lagos' },
  { year: '2021', title: '500+ Customers', description: 'Reached our first major milestone' },
  { year: '2022', title: 'Akure Expansion', description: 'Opened second location in Akure' },
  { year: '2023', title: 'Studio Launch', description: 'Built content studio for unboxing videos' },
  { year: '2024', title: 'Online Store', description: 'Launched full e-commerce platform' },
];

const values = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'We source only premium, tested products from trusted brands',
  },
  {
    icon: Users,
    title: 'Customer Focused',
    description: 'Your satisfaction drives everything we do',
  },
  {
    icon: TrendingUp,
    title: 'Innovation',
    description: 'Always bringing the latest tech trends to Nigeria',
  },
  {
    icon: Heart,
    title: 'Community',
    description: 'Building a community of traders, gamers, and creators',
  },
];

const About = () => {
  const cartCount = useCartStore((state) => state.getItemCount());

  return (
    <>
      <Helmet>
        <title>About Us - Samtop Gadgets | Our Story & Mission</title>
        <meta 
          name="description" 
          content="Learn about Samtop Gadgets - Nigeria's premier workspace solutions provider. Our story, team, and commitment to quality." 
        />
      </Helmet>

      <Header cartCount={cartCount} />
      
      <main className="min-h-screen pt-24 pb-20 bg-background">
        {/* Hero Section */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-foreground mb-6">
                About <span className="text-gradient-primary">Samtop Gadgets</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We're Nigeria's premier destination for premium workspace setups. 
                From ultrawide monitors to ergonomic chairs, we help traders, gamers, 
                designers, and creators build their perfect workspaces.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                  <Target className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">Our Mission</span>
                </div>
                <h2 className="font-orbitron text-3xl font-bold text-foreground mb-6">
                  Elevating Workspaces Across Nigeria
                </h2>
                <p className="text-muted-foreground mb-4">
                  At Samtop Gadgets, we believe that a great workspace leads to great work. 
                  Our mission is to provide Nigerians with access to premium, world-class 
                  workspace equipment at competitive prices.
                </p>
                <p className="text-muted-foreground mb-6">
                  Whether you're a forex trader needing multiple monitors, a gamer seeking 
                  the ultimate setup, or a designer requiring color-accurate displays, 
                  we've got you covered.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Lagos & Akure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Since 2020</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {values.map((value, index) => (
                  <div
                    key={value.title}
                    className="bg-background rounded-xl p-5 border border-border"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <value.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="section-title">Our Journey</h2>
              <p className="section-subtitle">Key milestones in our growth story</p>
            </motion.div>

            <div className="relative max-w-4xl mx-auto">
              {/* Timeline Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center gap-8 mb-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-card rounded-xl p-6 border border-border inline-block">
                      <span className="text-secondary font-orbitron font-bold text-xl">
                        {milestone.year}
                      </span>
                      <h3 className="font-semibold text-foreground mt-2">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-4 border-background absolute left-1/2 -translate-x-1/2" />
                  
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="section-title">Meet Our Team</h2>
              <p className="section-subtitle">The people behind Samtop Gadgets</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-background rounded-2xl overflow-hidden border border-border group"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  </div>
                  <div className="p-5 -mt-12 relative z-10">
                    <h3 className="font-orbitron font-bold text-foreground">{member.name}</h3>
                    <p className="text-primary text-sm font-medium">{member.role}</p>
                    <p className="text-muted-foreground text-sm mt-2">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Sustainability */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <Leaf className="w-8 h-8 text-primary" />
                <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground">
                  Our Sustainability Commitment
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-muted-foreground mb-4">
                    We're committed to reducing our environmental impact through responsible 
                    sourcing and packaging practices.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      Eco-friendly packaging materials
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      Refurbished product recycling program
                    </li>
                    <li className="flex items-center gap-3 text-foreground">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      Energy-efficient delivery routes
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-muted-foreground mb-4">
                    Our UK-used (refurbished) product line gives quality tech a second life, 
                    reducing e-waste while making premium equipment more accessible.
                  </p>
                  <a href="https://wa.me/2347040339641" target="_blank" rel="noopener noreferrer">
                    <Button className="samtop-button">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      <span className="relative z-10">Learn More</span>
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
