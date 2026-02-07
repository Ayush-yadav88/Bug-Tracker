import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Clock, User, Flag, Send } from 'lucide-react';
import { Ticket, User as UserType, mockUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface TicketModalProps {
  ticket: Ticket | null;
  isOpen: boolean;
  onClose: () => void;
}

export function TicketModal({ ticket, isOpen, onClose }: TicketModalProps) {
  const [newComment, setNewComment] = useState('');

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!ticket) return null;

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

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-2xl glass-card rounded-l-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                  {ticket.id}
                </span>
                <span className={cn('px-2.5 py-1 rounded-full text-xs font-medium', statusStyles[ticket.status])}>
                  {ticket.status.replace('-', ' ')}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Title */}
              <div>
                <h2 className="text-2xl font-bold">{ticket.title}</h2>
                <p className="text-muted-foreground mt-2">{ticket.description}</p>
              </div>

              {/* Meta info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Flag className="w-3 h-3" />
                    Priority
                  </label>
                  <span className={cn('inline-block px-3 py-1 rounded-full text-sm font-medium', priorityStyles[ticket.priority])}>
                    {ticket.priority}
                  </span>
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <User className="w-3 h-3" />
                    Assignee
                  </label>
                  {ticket.assignee ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={ticket.assignee.avatar}
                        alt={ticket.assignee.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm">{ticket.assignee.name}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">Unassigned</span>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Created
                  </label>
                  <span className="text-sm">{formatDate(ticket.createdAt)}</span>
                </div>
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Updated
                  </label>
                  <span className="text-sm">{formatDate(ticket.updatedAt)}</span>
                </div>
              </div>

              {/* Tags */}
              {ticket.tags.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ticket.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-sm bg-muted/50 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Comments Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold">Comments ({ticket.comments.length})</h3>
                </div>

                <div className="space-y-4">
                  {ticket.comments.map((comment, index) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-3"
                    >
                      <img
                        src={comment.author.avatar}
                        alt={comment.author.name}
                        className="w-8 h-8 rounded-full flex-shrink-0"
                      />
                      <div className="flex-1 glass-card p-4 rounded-xl rounded-tl-none">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{comment.author.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(comment.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{comment.content}</p>
                      </div>
                    </motion.div>
                  ))}

                  {ticket.comments.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No comments yet. Be the first to comment!
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Comment Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-3">
                <img
                  src={mockUsers[0].avatar}
                  alt="You"
                  className="w-8 h-8 rounded-full flex-shrink-0"
                />
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className={cn(
                      'flex-1 h-10 px-4 rounded-lg',
                      'bg-muted/50 border border-border',
                      'text-sm placeholder:text-muted-foreground',
                      'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'
                    )}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 h-10 rounded-lg bg-primary text-primary-foreground font-medium flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
