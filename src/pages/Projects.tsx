import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Plus, Users } from 'lucide-react';
import { useProject } from '@/contexts/ProjectContext';
import { useNavigate } from 'react-router-dom';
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

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export default function Projects() {
  const { projects, setCurrentProject } = useProject();
  const navigate = useNavigate();

  const handleProjectClick = (project: typeof projects[0]) => {
    setCurrentProject(project);
    navigate(`/board/${project.id}`);
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold gradient-text">Projects</h1>
            <p className="text-muted-foreground mt-1">Manage your project boards</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium',
              'bg-gradient-primary text-white',
              'hover:shadow-lg hover:shadow-primary/25',
              'transition-shadow duration-300'
            )}
          >
            <Plus className="w-5 h-5" />
            New Project
          </motion.button>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.2 } 
              }}
              onClick={() => handleProjectClick(project)}
              className="glass-card-hover p-6 cursor-pointer group relative overflow-hidden"
            >
              {/* Gradient accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-80 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, ${project.color}, ${project.color}80)`,
                }}
              />

              {/* Content */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold"
                    style={{ 
                      backgroundColor: `${project.color}20`,
                      color: project.color,
                    }}
                  >
                    {project.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors truncate">
                      {project.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex -space-x-2">
                    {project.members.slice(0, 3).map((member) => (
                      <img
                        key={member.id}
                        src={member.avatar}
                        alt={member.name}
                        className="w-8 h-8 rounded-full ring-2 ring-card"
                        title={member.name}
                      />
                    ))}
                    {project.members.length > 3 && (
                      <div className="w-8 h-8 rounded-full ring-2 ring-card bg-muted flex items-center justify-center text-xs font-medium">
                        +{project.members.length - 3}
                      </div>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {project.ticketCount} issues
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Add Project Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-card border-2 border-dashed border-border hover:border-primary/50 p-6 cursor-pointer flex flex-col items-center justify-center min-h-[200px] transition-colors group"
          >
            <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p className="mt-4 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              Create new project
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
