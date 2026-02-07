import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import {
  LayoutDashboard,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Users,
  FolderKanban,
} from 'lucide-react';
import { useProject } from '@/contexts/ProjectContext';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const { tickets, projects } = useProject();

  const stats = [
    {
      label: 'Total Issues',
      value: tickets.length,
      icon: LayoutDashboard,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'In Progress',
      value: tickets.filter((t) => t.status === 'in-progress').length,
      icon: Clock,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      label: 'Completed',
      value: tickets.filter((t) => t.status === 'done').length,
      icon: CheckCircle2,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
    },
    {
      label: 'Critical',
      value: tickets.filter((t) => t.priority === 'critical').length,
      icon: AlertCircle,
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
    },
  ];

  const recentActivity = tickets.slice(0, 5).map((ticket) => ({
    id: ticket.id,
    title: ticket.title,
    status: ticket.status,
    priority: ticket.priority,
    updatedAt: ticket.updatedAt,
  }));

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold gradient-text">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your overview.</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="glass-card-hover p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={cn('p-3 rounded-lg', stat.bgColor)}>
                  <stat.icon className={cn('w-5 h-5', stat.color)} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold">Recent Activity</h2>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        'w-2 h-2 rounded-full',
                        activity.status === 'done' && 'bg-green-400',
                        activity.status === 'in-progress' && 'bg-primary',
                        activity.status === 'todo' && 'bg-muted-foreground'
                      )}
                    />
                    <div>
                      <p className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                        {activity.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{activity.id}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs font-medium',
                      activity.priority === 'critical' && 'priority-critical',
                      activity.priority === 'high' && 'priority-high',
                      activity.priority === 'medium' && 'priority-medium',
                      activity.priority === 'low' && 'priority-low'
                    )}
                  >
                    {activity.priority}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Projects Overview */}
          <motion.div variants={itemVariants} className="glass-card p-6">
            <div className="flex items-center gap-2 mb-6">
              <FolderKanban className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold">Projects</h2>
            </div>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-3 h-3 rounded-sm"
                      style={{ backgroundColor: project.color }}
                    />
                    <p className="font-medium group-hover:text-primary transition-colors">
                      {project.name}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{project.members.length}</span>
                    </div>
                    <span>{project.ticketCount} issues</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
