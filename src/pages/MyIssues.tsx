import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useProject } from '@/contexts/ProjectContext';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export default function MyIssues() {
  const { tickets, setSelectedTicket } = useProject();
  const myTickets = tickets.filter((t) => t.assignee?.id === '1');

  const priorityStyles = {
    critical: 'priority-critical',
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low',
  };

  const statusStyles = {
    todo: 'status-todo',
    'in-progress': 'status-in-progress',
    done: 'status-done',
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold gradient-text">My Issues</h1>
          <p className="text-muted-foreground mt-1">
            {myTickets.length} issues assigned to you
          </p>
        </motion.div>

        <motion.div variants={containerVariants} className="space-y-3">
          {myTickets.map((ticket) => (
            <motion.div
              key={ticket.id}
              variants={itemVariants}
              whileHover={{ x: 4 }}
              onClick={() => setSelectedTicket(ticket)}
              className="glass-card-hover p-4 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="text-sm font-mono text-muted-foreground flex-shrink-0">
                    {ticket.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-medium truncate">{ticket.title}</h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {ticket.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs font-medium',
                      statusStyles[ticket.status]
                    )}
                  >
                    {ticket.status.replace('-', ' ')}
                  </span>
                  <span
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs font-medium',
                      priorityStyles[ticket.priority]
                    )}
                  >
                    {ticket.priority}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {myTickets.length === 0 && (
            <motion.div
              variants={itemVariants}
              className="glass-card p-12 text-center"
            >
              <p className="text-muted-foreground">
                No issues assigned to you yet.
              </p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
