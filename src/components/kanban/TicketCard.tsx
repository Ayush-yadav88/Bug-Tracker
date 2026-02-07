import { motion } from 'framer-motion';
import { Ticket } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface TicketCardProps {
  ticket: Ticket;
  onClick: () => void;
}

export function TicketCard({ ticket, onClick }: TicketCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: ticket.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityStyles = {
    critical: 'priority-critical',
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low',
  };

  const statusColors = {
    todo: 'bg-muted-foreground',
    'in-progress': 'bg-primary',
    done: 'bg-green-400',
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'glass-card p-4 cursor-pointer relative overflow-hidden group',
        'transition-all duration-200',
        'hover:border-primary/30',
        isDragging && 'shadow-2xl shadow-primary/20 ring-2 ring-primary/30 z-50'
      )}
    >
      {/* Status indicator strip */}
      <div
        className={cn(
          'absolute left-0 top-0 bottom-0 w-1',
          statusColors[ticket.status]
        )}
      />

      <div className="pl-3 space-y-3">
        {/* Header with priority */}
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs text-muted-foreground font-mono">
            {ticket.id}
          </span>
          <span
            className={cn(
              'px-2 py-0.5 rounded-full text-xs font-medium',
              priorityStyles[ticket.priority]
            )}
          >
            {ticket.priority}
          </span>
        </div>

        {/* Title */}
        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
          {ticket.title}
        </h4>

        {/* Tags */}
        {ticket.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {ticket.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-xs bg-muted/50 text-muted-foreground"
              >
                {tag}
              </span>
            ))}
            {ticket.tags.length > 2 && (
              <span className="px-2 py-0.5 rounded-md text-xs bg-muted/50 text-muted-foreground">
                +{ticket.tags.length - 2}
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/30">
          {ticket.assignee ? (
            <div className="flex items-center gap-2">
              <img
                src={ticket.assignee.avatar}
                alt={ticket.assignee.name}
                className="w-6 h-6 rounded-full ring-1 ring-border"
              />
              <span className="text-xs text-muted-foreground">
                {ticket.assignee.name.split(' ')[0]}
              </span>
            </div>
          ) : (
            <span className="text-xs text-muted-foreground">Unassigned</span>
          )}
          {ticket.comments.length > 0 && (
            <span className="text-xs text-muted-foreground">
              💬 {ticket.comments.length}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
