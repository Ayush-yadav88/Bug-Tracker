import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  HelpCircle,
  BookOpen,
  MessageCircle,
  Video,
  FileText,
  ExternalLink,
  Search,
  ChevronRight,
  Mail,
  Zap
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { cn } from '@/lib/utils';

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

const categories = [
  { 
    icon: BookOpen, 
    title: 'Getting Started', 
    description: 'Learn the basics of BugTrack',
    articles: 12,
    color: 'text-blue-400 bg-blue-500/10'
  },
  { 
    icon: Zap, 
    title: 'Features Guide', 
    description: 'Deep dive into all features',
    articles: 24,
    color: 'text-yellow-400 bg-yellow-500/10'
  },
  { 
    icon: MessageCircle, 
    title: 'FAQs', 
    description: 'Frequently asked questions',
    articles: 18,
    color: 'text-green-400 bg-green-500/10'
  },
  { 
    icon: Video, 
    title: 'Video Tutorials', 
    description: 'Watch and learn',
    articles: 8,
    color: 'text-purple-400 bg-purple-500/10'
  },
];

const popularArticles = [
  { id: 1, title: 'How to create your first project', category: 'Getting Started', views: 1250 },
  { id: 2, title: 'Understanding the Kanban board', category: 'Features', views: 980 },
  { id: 3, title: 'Inviting team members', category: 'Team', views: 856 },
  { id: 4, title: 'Setting up notifications', category: 'Settings', views: 742 },
  { id: 5, title: 'Using keyboard shortcuts', category: 'Tips', views: 634 },
];

const faqs = [
  { 
    question: 'How do I reset my password?', 
    answer: 'Go to Settings > Security > Change Password. You can also reset via the login page.' 
  },
  { 
    question: 'Can I export my data?', 
    answer: 'Yes! Navigate to Settings > Data Export to download your projects and issues.' 
  },
  { 
    question: 'How do I assign issues to team members?', 
    answer: 'Open any issue and use the assignee dropdown to select team members.' 
  },
];

export default function Help() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold gradient-text flex items-center justify-center gap-3">
            <HelpCircle className="w-8 h-8" />
            Help & Support
          </h1>
          <p className="text-muted-foreground mt-2">
            Find answers, tutorials, and resources to help you get the most out of BugTrack
          </p>
          
          {/* Search */}
          <div className="relative mt-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 text-lg bg-sidebar border-sidebar-border"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <motion.div
              key={category.title}
              whileHover={{ y: -4 }}
              className="glass-card p-6 rounded-xl cursor-pointer group"
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", category.color)}>
                <category.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold group-hover:text-primary transition-colors">{category.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
              <p className="text-xs text-muted-foreground mt-3">{category.articles} articles</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Popular Articles */}
          <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Popular Articles
            </h3>
            <div className="space-y-3">
              {popularArticles.map((article) => (
                <div 
                  key={article.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-sidebar-accent/50 cursor-pointer group transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium group-hover:text-primary transition-colors">{article.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{article.category} • {article.views} views</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick FAQs */}
          <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" />
              Quick FAQs
            </h3>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="border border-sidebar-border rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-sidebar-accent/50 transition-colors"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <ChevronRight className={cn(
                      "w-4 h-4 text-muted-foreground transition-transform",
                      expandedFaq === index && "rotate-90"
                    )} />
                  </button>
                  {expandedFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 text-sm text-muted-foreground"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Contact Support */}
        <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Still need help?</h3>
                <p className="text-muted-foreground">Our support team is here for you 24/7</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 rounded-lg border border-sidebar-border hover:bg-sidebar-accent transition-colors flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Live Chat
              </button>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-opacity flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Support
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
