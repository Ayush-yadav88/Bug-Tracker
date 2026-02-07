import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useProject } from '@/contexts/ProjectContext';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Activity,
  Calendar,
  Users,
  Bug,
  CheckCircle2
} from 'lucide-react';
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

export default function Reports() {
  const { tickets, projects } = useProject();

  const completedTickets = tickets.filter(t => t.status === 'done').length;
  const inProgressTickets = tickets.filter(t => t.status === 'in-progress').length;
  const todoTickets = tickets.filter(t => t.status === 'todo').length;

  const stats = [
    { label: 'Completion Rate', value: `${Math.round((completedTickets / tickets.length) * 100)}%`, icon: TrendingUp, color: 'text-green-400' },
    { label: 'Active Projects', value: projects.length, icon: PieChart, color: 'text-blue-400' },
    { label: 'This Week', value: '+12', icon: Activity, color: 'text-purple-400' },
    { label: 'Team Velocity', value: '8.5', icon: BarChart3, color: 'text-cyan-400' },
  ];

  const weeklyData = [
    { day: 'Mon', completed: 5, created: 3 },
    { day: 'Tue', completed: 8, created: 6 },
    { day: 'Wed', completed: 4, created: 7 },
    { day: 'Thu', completed: 9, created: 4 },
    { day: 'Fri', completed: 6, created: 5 },
    { day: 'Sat', completed: 2, created: 1 },
    { day: 'Sun', completed: 1, created: 2 },
  ];

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold gradient-text">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your team's performance and project progress</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-5 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={cn("p-3 rounded-lg bg-primary/10", stat.color)}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Activity */}
          <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Weekly Activity
            </h3>
            <div className="space-y-3">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex items-center gap-3">
                  <span className="w-10 text-sm text-muted-foreground">{day.day}</span>
                  <div className="flex-1 flex gap-1 h-6">
                    <div 
                      className="bg-green-500/80 rounded-sm transition-all"
                      style={{ width: `${day.completed * 10}%` }}
                    />
                    <div 
                      className="bg-blue-500/80 rounded-sm transition-all"
                      style={{ width: `${day.created * 10}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-16">
                    {day.completed}/{day.created}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500/80 rounded-sm" /> Completed
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-500/80 rounded-sm" /> Created
              </span>
            </div>
          </motion.div>

          {/* Issue Distribution */}
          <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-primary" />
              Issue Distribution
            </h3>
            <div className="flex items-center justify-center py-4">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="20"
                    className="text-muted/20"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeDasharray={`${(completedTickets / tickets.length) * 377} 377`}
                    className="text-green-500"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="20"
                    strokeDasharray={`${(inProgressTickets / tickets.length) * 377} 377`}
                    strokeDashoffset={`-${(completedTickets / tickets.length) * 377}`}
                    className="text-yellow-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold">{tickets.length}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="text-center p-2 rounded-lg bg-green-500/10">
                <CheckCircle2 className="w-4 h-4 text-green-500 mx-auto" />
                <p className="text-lg font-bold mt-1">{completedTickets}</p>
                <p className="text-xs text-muted-foreground">Done</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-yellow-500/10">
                <Activity className="w-4 h-4 text-yellow-500 mx-auto" />
                <p className="text-lg font-bold mt-1">{inProgressTickets}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-blue-500/10">
                <Bug className="w-4 h-4 text-blue-500 mx-auto" />
                <p className="text-lg font-bold mt-1">{todoTickets}</p>
                <p className="text-xs text-muted-foreground">To Do</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Performance */}
        <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Team Performance
          </h3>
          <div className="space-y-4">
            {['Alex Johnson', 'Sarah Chen', 'Mike Brown', 'Emily Davis'].map((name, i) => (
              <div key={name} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-medium">
                  {name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2 bg-muted/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        style={{ width: `${85 - i * 10}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">{85 - i * 10}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">{12 - i * 2}</p>
                  <p className="text-xs text-muted-foreground">Issues</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
