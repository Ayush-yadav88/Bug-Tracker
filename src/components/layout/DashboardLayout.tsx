import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Background mesh gradient */}
      <div className="fixed inset-0 bg-mesh-gradient opacity-50 pointer-events-none" />
      
      <Sidebar />
      
      <div className="pl-[72px] lg:pl-[260px] transition-all duration-300">
        <Navbar />
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6 relative"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
