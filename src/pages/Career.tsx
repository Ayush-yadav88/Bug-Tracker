import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bug, MapPin, Clock, ArrowRight, Briefcase, Heart, Zap, Globe, Coffee, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

const careers = [
  { title: 'Senior Frontend Developer', location: 'Remote', type: 'Full-time', department: 'Engineering' },
  { title: 'Backend Engineer', location: 'San Francisco', type: 'Full-time', department: 'Engineering' },
  { title: 'Product Designer', location: 'Remote', type: 'Full-time', department: 'Design' },
  { title: 'DevOps Engineer', location: 'New York', type: 'Contract', department: 'Infrastructure' },
  { title: 'Technical Writer', location: 'Remote', type: 'Part-time', department: 'Documentation' },
  { title: 'Customer Success Manager', location: 'London', type: 'Full-time', department: 'Support' },
];

const benefits = [
  { icon: Globe, title: 'Remote First', description: 'Work from anywhere in the world' },
  { icon: Heart, title: 'Health Coverage', description: 'Full medical, dental, and vision' },
  { icon: Coffee, title: 'Unlimited PTO', description: 'Take time when you need it' },
  { icon: Zap, title: 'Learning Budget', description: '$2,000/year for courses & books' },
  { icon: Users, title: 'Team Retreats', description: 'Annual company-wide meetups' },
  { icon: Briefcase, title: 'Equity Options', description: 'Own a piece of the company' },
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

export default function Career() {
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
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About Us</Link>
              <Link to="/career" className="text-sm text-foreground font-medium">Career</Link>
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
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">We're hiring!</span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Join Our <span className="gradient-text">Mission</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10">
              Help us build the future of bug tracking. We're looking for passionate 
              people who want to make a difference in how teams ship software.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Why Work at <span className="gradient-text">BugTrack</span>
            </h2>
            <p className="text-xl text-muted-foreground">Benefits that make a difference</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              Open <span className="gradient-text">Positions</span>
            </h2>
            <p className="text-xl text-muted-foreground">Find your next opportunity</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {careers.map((job) => (
              <motion.div
                key={job.title}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="p-6 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 cursor-pointer transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <span className="text-xs text-primary font-medium uppercase tracking-wider">{job.department}</span>
                    <h3 className="text-lg font-semibold mt-1 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-4">Don't see a role that fits?</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-primary text-white font-medium hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              Send us your resume
              <ArrowRight className="w-5 h-5" />
            </Link>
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
