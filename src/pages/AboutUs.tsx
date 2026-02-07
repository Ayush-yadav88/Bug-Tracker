import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bug, Target, Eye, Heart, Users, Award, Rocket, Globe, Linkedin, Twitter, Github } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { value: '10K+', label: 'Active Teams' },
  { value: '1M+', label: 'Issues Resolved' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50+', label: 'Countries' },
];

const team = [
  { name: 'Sarah Chen', role: 'CEO & Co-founder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { name: 'Alex Morgan', role: 'CTO & Co-founder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { name: 'James Wilson', role: 'VP Engineering', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
  { name: 'Emily Davis', role: 'Head of Design', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
  { name: 'Michael Brown', role: 'Head of Product', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { name: 'Lisa Wang', role: 'VP Sales', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
];

const values = [
  { icon: Target, title: 'Customer First', description: 'Everything we build starts with understanding our users\' needs.' },
  { icon: Rocket, title: 'Ship Fast', description: 'We believe in rapid iteration and continuous improvement.' },
  { icon: Heart, title: 'Quality Matters', description: 'We take pride in building reliable, polished products.' },
  { icon: Users, title: 'Team Spirit', description: 'Collaboration and transparency are at our core.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Bug className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl gradient-text">BugTrack</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <Link to="/about" className="text-sm text-foreground font-medium">About Us</Link>
              <Link to="/career" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Career</Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact Us</Link>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Sign in
              </Link>
              <Link to="/register" className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-primary text-white hover:shadow-lg hover:shadow-primary/25 transition-all">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh-gradient opacity-50" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              About <span className="gradient-text">BugTrack</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We're on a mission to help development teams ship better software, faster. 
              Founded in 2020, we've grown from a simple idea to a platform trusted by thousands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center"
              >
                <p className="text-4xl sm:text-5xl font-bold gradient-text">{stat.value}</p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  BugTrack was born out of frustration. As developers ourselves, we spent countless hours 
                  wrestling with clunky bug tracking tools that slowed us down instead of speeding us up.
                </p>
                <p>
                  We knew there had to be a better way. So we set out to build the issue tracker we always 
                  wanted—one that's fast, intuitive, and actually enjoyable to use.
                </p>
                <p>
                  Today, BugTrack helps over 10,000 teams around the world ship better software. But we're 
                  just getting started. Our mission is to make bug tracking so seamless that it becomes 
                  invisible—letting you focus on what really matters: building great products.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-3xl bg-gradient-primary flex items-center justify-center mx-auto mb-6 glow-primary">
                    <Bug className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-2xl font-bold gradient-text">Since 2020</p>
                  <p className="text-muted-foreground">Building the future of bug tracking</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-xl text-muted-foreground">What drives us every day</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Meet the <span className="gradient-text">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground">The people behind BugTrack</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="text-center group"
              >
                <div className="relative mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-24 h-24 rounded-2xl mx-auto ring-4 ring-border group-hover:ring-primary/50 transition-all"
                  />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
                <div className="flex items-center justify-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to get <span className="gradient-text">started</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of teams already using BugTrack
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="px-8 py-4 rounded-xl bg-gradient-primary text-white font-semibold hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                Start Free Trial
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl bg-muted/50 border border-border font-semibold hover:bg-muted transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Bug className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">BugTrack</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            © 2024 BugTrack. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
