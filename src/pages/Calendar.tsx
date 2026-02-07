import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Clock,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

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

const events = [
  { id: 1, title: 'Sprint Planning', time: '09:00 AM', date: 15, type: 'meeting', attendees: 8 },
  { id: 2, title: 'Bug Review', time: '11:00 AM', date: 15, type: 'review', attendees: 4 },
  { id: 3, title: 'Design Sync', time: '02:00 PM', date: 17, type: 'meeting', attendees: 3 },
  { id: 4, title: 'Release v2.0', time: '04:00 PM', date: 20, type: 'release', attendees: 12 },
  { id: 5, title: 'Code Review', time: '10:00 AM', date: 22, type: 'review', attendees: 5 },
  { id: 6, title: 'Team Standup', time: '09:30 AM', date: 24, type: 'meeting', attendees: 10 },
];

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<number | null>(15);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const selectedEvents = events.filter(e => e.date === selectedDate);
  const hasEvent = (day: number) => events.some(e => e.date === day);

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
              <CalendarIcon className="w-8 h-8" />
              Calendar
            </h1>
            <p className="text-muted-foreground mt-1">Manage your schedule and deadlines</p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Grid */}
          <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-6 rounded-xl">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">{months[month]} {year}</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={prevMonth} className="border-sidebar-border">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextMonth} className="border-sidebar-border">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Days Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {daysOfWeek.map(day => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, index) => (
                <button
                  key={index}
                  onClick={() => day && setSelectedDate(day)}
                  disabled={!day}
                  className={cn(
                    "aspect-square p-2 rounded-lg text-sm relative transition-all",
                    day ? "hover:bg-sidebar-accent" : "",
                    selectedDate === day ? "bg-primary text-primary-foreground" : "",
                    day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear() && selectedDate !== day
                      ? "border border-primary"
                      : ""
                  )}
                >
                  {day}
                  {day && hasEvent(day) && (
                    <div className={cn(
                      "absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full",
                      selectedDate === day ? "bg-primary-foreground" : "bg-primary"
                    )} />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Events Sidebar */}
          <motion.div variants={itemVariants} className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">
              {selectedDate ? `Events on ${months[month]} ${selectedDate}` : 'Select a date'}
            </h3>
            
            {selectedEvents.length > 0 ? (
              <div className="space-y-4">
                {selectedEvents.map((event) => (
                  <div 
                    key={event.id} 
                    className={cn(
                      "p-4 rounded-lg border-l-4",
                      event.type === 'meeting' ? 'border-blue-500 bg-blue-500/10' :
                      event.type === 'review' ? 'border-yellow-500 bg-yellow-500/10' :
                      'border-green-500 bg-green-500/10'
                    )}
                  >
                    <h4 className="font-medium">{event.title}</h4>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {event.attendees}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <CalendarIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No events scheduled</p>
              </div>
            )}

            {/* Upcoming Events */}
            <div className="mt-6 pt-6 border-t border-sidebar-border">
              <h4 className="font-medium mb-3">Upcoming Events</h4>
              <div className="space-y-3">
                {events.slice(0, 4).map((event) => (
                  <div key={event.id} className="flex items-center gap-3 text-sm">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      event.type === 'meeting' ? 'bg-blue-500' :
                      event.type === 'review' ? 'bg-yellow-500' :
                      'bg-green-500'
                    )} />
                    <span className="flex-1 truncate">{event.title}</span>
                    <span className="text-muted-foreground">{months[month]} {event.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
