import { motion } from 'framer-motion';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Ticket } from '@/data/mockData';
import { TicketCard } from './TicketCard';
import { cn } from '@/lib/utils';
import { Plus } from 'lucide-react';

interface KanbanColumnProps {
  id: string;
  title: string;
  tickets: Ticket[];
  color: string;
  onTicketClick: (ticket: Ticket) => void;
}

export function KanbanColumn({ id, title, tickets, color, onTicketClick }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="kanban-column flex flex-col h-fit max-h-[calc(100vh-200px)]"
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color }}
          />
          <h3 className="font-semibold">{title}</h3>
          <span className="text-sm text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">
            {tickets.length}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-1 rounded-md hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Tickets Container */}
      <div
        ref={setNodeRef}
        className={cn(
          'flex-1 space-y-3 p-2 -m-2 rounded-lg transition-all duration-200 overflow-y-auto',
          isOver && 'bg-primary/10 ring-2 ring-primary/30 ring-inset'
        )}
      >
        <SortableContext items={tickets.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onClick={() => onTicketClick(ticket)}
            />
          ))}
        </SortableContext>

        {/* Empty state */}
        {tickets.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-8 text-muted-foreground"
          >
            <p className="text-sm">No tickets</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
