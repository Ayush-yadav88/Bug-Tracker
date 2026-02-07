import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Bug, Mail, Lock, User, ArrowRight, Loader2, Github, Chrome, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(name, email, password);
    navigate('/dashboard');
  };

  const benefits = [
    'Unlimited projects & issues',
    'Real-time team collaboration',
    'Built-in video calls',
    'Powerful analytics dashboard',
    'Priority email support',
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md relative z-10"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Bug className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">BugTrack</span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Create your account</h2>
            <p className="text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="flex items-center justify-center gap-2 h-11 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors">
              <Chrome className="w-5 h-5" />
              <span className="text-sm font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 h-11 rounded-xl bg-muted/50 border border-border hover:bg-muted transition-colors">
              <Github className="w-5 h-5" />
              <span className="text-sm font-medium">GitHub</span>
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground">or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className={cn(
                    'w-full h-12 pl-12 pr-4 rounded-xl',
                    'bg-muted/50 border border-border',
                    'placeholder:text-muted-foreground',
                    'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
                  )}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className={cn(
                    'w-full h-12 pl-12 pr-4 rounded-xl',
                    'bg-muted/50 border border-border',
                    'placeholder:text-muted-foreground',
                    'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
                  )}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  required
                  className={cn(
                    'w-full h-12 pl-12 pr-4 rounded-xl',
                    'bg-muted/50 border border-border',
                    'placeholder:text-muted-foreground',
                    'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
                  )}
                />
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20 mt-0.5"
              />
              <label htmlFor="terms" className="text-sm text-muted-foreground">
                I agree to the{' '}
                <a href="#" className="text-primary hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-primary hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={cn(
                'w-full h-12 rounded-xl font-medium',
                'bg-gradient-primary text-white',
                'hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02]',
                'active:scale-[0.98]',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
                'flex items-center justify-center gap-2 transition-all'
              )}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Create account
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-accent via-primary to-primary" />
        <div className="absolute inset-0 bg-mesh-gradient opacity-30" />
        
        {/* Floating shapes */}
        <div className="absolute top-32 right-20 w-32 h-32 bg-white/10 rounded-3xl -rotate-12 animate-float" />
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-white/5 rounded-2xl rotate-12 animate-float" style={{ animationDelay: '0.5s' }} />
        
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Bug className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">BugTrack</span>
          </Link>
          
          <div className="max-w-md">
            <h1 className="text-4xl font-bold mb-4">
              Start your free trial today
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Join thousands of teams already using BugTrack to ship better software.
            </p>
            
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span>{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {['Sarah', 'Alex', 'James', 'Emily'].map((name) => (
                <img
                  key={name}
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`}
                  alt={name}
                  className="w-10 h-10 rounded-full ring-2 ring-primary"
                />
              ))}
            </div>
            <p className="text-sm text-white/80">
              <span className="font-semibold text-white">10,000+</span> teams already on board
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}