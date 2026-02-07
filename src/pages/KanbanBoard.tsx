import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KanbanColumn } from '@/components/kanban/KanbanColumn';
import { TicketCard } from '@/components/kanban/TicketCard';
import { TicketModal } from '@/components/kanban/TicketModal';
import { useProject } from '@/contexts/ProjectContext';
import { Ticket, mockProjects } from '@/data/mockData';
import { ArrowLeft, Filter, Search, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const columns = [
  { id: 'todo', title: 'To Do', color: '#6b7280' },
  { id: 'in-progress', title: 'In Progress', color: '#6366f1' },
  { id: 'done', title: 'Done', color: '#22c55e' },
];

export default function KanbanBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { tickets, updateTicketStatus, selectedTicket, setSelectedTicket } = useProject();
  const [localTickets, setLocalTickets] = useState<Ticket[]>(tickets);
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null);

  const project = mockProjects.find((p) => p.id === projectId);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const filteredTickets = useMemo(() => {
    let filtered = projectId
      ? localTickets.filter((t) => t.projectId === projectId)
      : localTickets;

    if (searchQuery) {
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (priorityFilter) {
      filtered = filtered.filter((t) => t.priority === priorityFilter);
    }

    return filtered;
  }, [localTickets, projectId, searchQuery, priorityFilter]);

  const getColumnTickets = (status: string) => {
    return filteredTickets.filter((t) => t.status === status);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const ticket = localTickets.find((t) => t.id === event.active.id);
    setActiveTicket(ticket || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTicket(null);

    if (!over) return;

    const ticketId = active.id as string;
    const overId = over.id as string;

    // Check if dropped on a column
    const newStatus = columns.find((c) => c.id === overId)?.id;
    if (newStatus) {
      setLocalTickets((prev) =>
        prev.map((t) =>
          t.id === ticketId ? { ...t, status: newStatus as Ticket['status'] } : t
        )
      );
      updateTicketStatus(ticketId, newStatus as Ticket['status']);
    }
  };

  const priorities = ['critical', 'high', 'medium', 'low'];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/projects')}
              className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                {project?.name || 'All Issues'}
              </h1>
              <p className="text-muted-foreground text-sm">
                {filteredTickets.length} issues
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search issues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  'w-48 h-9 pl-9 pr-3 rounded-lg text-sm',
                  'bg-muted/50 border border-border',
                  'placeholder:text-muted-foreground',
                  'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
                )}
              />
            </div>

            {/* Priority Filter */}
            <div className="flex items-center gap-1 p-1 bg-muted/50 rounded-lg">
              <button
                onClick={() => setPriorityFilter(null)}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm transition-colors',
                  !priorityFilter
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                All
              </button>
              {priorities.map((p) => (
                <button
                  key={p}
                  onClick={() => setPriorityFilter(priorityFilter === p ? null : p)}
                  className={cn(
                    'px-3 py-1.5 rounded-md text-sm capitalize transition-colors',
                    priorityFilter === p
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Add Issue */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm',
                'bg-gradient-primary text-white',
                'hover:shadow-lg hover:shadow-primary/25',
                'transition-shadow duration-300'
              )}
            >
              <Plus className="w-4 h-4" />
              Add Issue
            </motion.button>
          </div>
        </motion.div>

        {/* Kanban Board */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6"
          >
            {columns.map((column) => (
              <KanbanColumn
                key={column.id}
                id={column.id}
                title={column.title}
                color={column.color}
                tickets={getColumnTickets(column.id)}
                onTicketClick={setSelectedTicket}
              />
            ))}
          </motion.div>

          <DragOverlay>
            {activeTicket && (
              <div className="opacity-90">
                <TicketCard ticket={activeTicket} onClick={() => {}} />
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Ticket Detail Modal */}
      <TicketModal
        ticket={selectedTicket}
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
      />
    </DashboardLayout>
  );
}
