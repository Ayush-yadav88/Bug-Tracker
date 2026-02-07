import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  Bell,
  Check,
  CheckCheck,
  Bug,
  MessageSquare,
  UserPlus,
  AlertCircle,
  Settings,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const initialNotifications = [
  { 
    id: 1, 
    type: 'issue', 
    title: 'New bug assigned to you',
    message: 'Authentication flow broken on mobile devices',
    time: '2 min ago',
    read: false,
    icon: Bug
  },
  { 
    id: 2, 
    type: 'comment', 
    title: 'Sarah commented on your issue',
    message: '"I think we should prioritize this fix..."',
    time: '15 min ago',
    read: false,
    icon: MessageSquare
  },
  { 
    id: 3, 
    type: 'team', 
    title: 'New team member joined',
    message: 'David Wilson joined the Frontend team',
    time: '1 hour ago',
    read: false,
    icon: UserPlus
  },
  { 
    id: 4, 
    type: 'alert', 
    title: 'Critical issue needs attention',
    message: 'Payment processing error in production',
    time: '2 hours ago',
    read: true,
    icon: AlertCircle
  },
  { 
    id: 5, 
    type: 'issue', 
    title: 'Issue status updated',
    message: 'API Rate Limiting moved to Done',
    time: '3 hours ago',
    read: true,
    icon: Bug
  },
  { 
    id: 6, 
    type: 'comment', 
    title: 'Mike replied to your comment',
    message: '"Good catch! I will fix this ASAP..."',
    time: '5 hours ago',
    read: true,
    icon: MessageSquare
  },
  { 
    id: 7, 
    type: 'team', 
    title: 'You were added to a project',
    message: 'Mobile App Redesign project',
    time: '1 day ago',
    read: true,
    icon: UserPlus
  },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter(n => !n.read).length;
  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => !n.read);

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'issue': return 'text-blue-400 bg-blue-500/10';
      case 'comment': return 'text-green-400 bg-green-500/10';
      case 'team': return 'text-purple-400 bg-purple-500/10';
      case 'alert': return 'text-red-400 bg-red-500/10';
      default: return 'text-gray-400 bg-gray-500/10';
    }
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
              <Bell className="w-8 h-8" />
              Notifications
              {unreadCount > 0 && (
                <span className="text-sm bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </h1>
            <p className="text-muted-foreground mt-1">Stay updated with your team's activity</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={markAllAsRead} className="border-sidebar-border">
              <CheckCheck className="w-4 h-4 mr-2" />
              Mark all read
            </Button>
            <Button variant="outline" size="icon" className="border-sidebar-border">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants} className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              filter === 'all' 
                ? "bg-primary text-primary-foreground" 
                : "bg-sidebar hover:bg-sidebar-accent text-muted-foreground"
            )}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              filter === 'unread' 
                ? "bg-primary text-primary-foreground" 
                : "bg-sidebar hover:bg-sidebar-accent text-muted-foreground"
            )}
          >
            Unread ({unreadCount})
          </button>
        </motion.div>

        {/* Notifications List */}
        <motion.div variants={itemVariants} className="space-y-3">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <motion.div
                key={notification.id}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                className={cn(
                  "glass-card p-4 rounded-xl flex items-start gap-4 group cursor-pointer transition-all",
                  !notification.read && "border-l-4 border-primary"
                )}
                onClick={() => markAsRead(notification.id)}
              >
                <div className={cn("p-2 rounded-lg", getTypeColor(notification.type))}>
                  <notification.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className={cn("font-medium", !notification.read && "text-foreground")}>
                        {notification.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-0.5 truncate">
                        {notification.message}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {notification.time}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!notification.read && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); markAsRead(notification.id); }}
                      className="p-1.5 hover:bg-sidebar-accent rounded-lg text-muted-foreground hover:text-foreground"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteNotification(notification.id); }}
                    className="p-1.5 hover:bg-red-500/20 rounded-lg text-muted-foreground hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="glass-card p-12 rounded-xl text-center">
              <Bell className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium">No notifications</h3>
              <p className="text-muted-foreground mt-1">You're all caught up!</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
