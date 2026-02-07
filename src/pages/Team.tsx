import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { 
  Users, 
  Mail, 
  Phone, 
  MapPin,
  MoreVertical,
  UserPlus,
  Search,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

const teamMembers = [
  { 
    id: 1, 
    name: 'Alex Johnson', 
    role: 'Team Lead', 
    email: 'alex@bugtrack.com',
    phone: '+1 234 567 890',
    location: 'San Francisco, CA',
    status: 'online',
    avatar: 'AJ',
    projects: 5,
    issues: 23
  },
  { 
    id: 2, 
    name: 'Sarah Chen', 
    role: 'Senior Developer', 
    email: 'sarah@bugtrack.com',
    phone: '+1 234 567 891',
    location: 'New York, NY',
    status: 'online',
    avatar: 'SC',
    projects: 4,
    issues: 18
  },
  { 
    id: 3, 
    name: 'Mike Brown', 
    role: 'Full Stack Developer', 
    email: 'mike@bugtrack.com',
    phone: '+1 234 567 892',
    location: 'Austin, TX',
    status: 'away',
    avatar: 'MB',
    projects: 3,
    issues: 15
  },
  { 
    id: 4, 
    name: 'Emily Davis', 
    role: 'UI/UX Designer', 
    email: 'emily@bugtrack.com',
    phone: '+1 234 567 893',
    location: 'Seattle, WA',
    status: 'offline',
    avatar: 'ED',
    projects: 4,
    issues: 12
  },
  { 
    id: 5, 
    name: 'David Wilson', 
    role: 'Backend Developer', 
    email: 'david@bugtrack.com',
    phone: '+1 234 567 894',
    location: 'Denver, CO',
    status: 'online',
    avatar: 'DW',
    projects: 3,
    issues: 20
  },
  { 
    id: 6, 
    name: 'Lisa Wang', 
    role: 'QA Engineer', 
    email: 'lisa@bugtrack.com',
    phone: '+1 234 567 895',
    location: 'Boston, MA',
    status: 'online',
    avatar: 'LW',
    projects: 5,
    issues: 28
  },
];

export default function Team() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <Users className="w-8 h-8" />
              Team Members
            </h1>
            <p className="text-muted-foreground mt-1">{teamMembers.length} members in your team</p>
          </div>
          <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            <UserPlus className="w-4 h-4 mr-2" />
            Invite Member
          </Button>
        </motion.div>

        {/* Search & Filters */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-sidebar border-sidebar-border"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="border-sidebar-border">
              <Filter className="w-4 h-4" />
            </Button>
            <div className="flex rounded-lg border border-sidebar-border overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  "px-3 py-2 text-sm transition-colors",
                  viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-sidebar hover:bg-sidebar-accent'
                )}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  "px-3 py-2 text-sm transition-colors",
                  viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-sidebar hover:bg-sidebar-accent'
                )}
              >
                List
              </button>
            </div>
          </div>
        </motion.div>

        {/* Team Grid/List */}
        {viewMode === 'grid' ? (
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredMembers.map((member) => (
              <motion.div
                key={member.id}
                whileHover={{ y: -4 }}
                className="glass-card p-6 rounded-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                        {member.avatar}
                      </div>
                      <div className={cn(
                        "absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-sidebar",
                        member.status === 'online' ? 'bg-green-500' :
                        member.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'
                      )} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <button className="p-1 hover:bg-sidebar-accent rounded">
                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{member.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{member.location}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-sidebar-border flex justify-between">
                  <div className="text-center">
                    <p className="text-lg font-bold">{member.projects}</p>
                    <p className="text-xs text-muted-foreground">Projects</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">{member.issues}</p>
                    <p className="text-xs text-muted-foreground">Issues</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold capitalize">{member.status}</p>
                    <p className="text-xs text-muted-foreground">Status</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div variants={itemVariants} className="glass-card rounded-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-sidebar-accent/50">
                <tr>
                  <th className="text-left p-4 font-medium">Member</th>
                  <th className="text-left p-4 font-medium hidden md:table-cell">Email</th>
                  <th className="text-left p-4 font-medium hidden lg:table-cell">Location</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Issues</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="border-t border-sidebar-border hover:bg-sidebar-accent/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-medium">
                          {member.avatar}
                        </div>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell text-muted-foreground">{member.email}</td>
                    <td className="p-4 hidden lg:table-cell text-muted-foreground">{member.location}</td>
                    <td className="p-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium capitalize",
                        member.status === 'online' ? 'bg-green-500/20 text-green-400' :
                        member.status === 'away' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/20 text-gray-400'
                      )}>
                        {member.status}
                      </span>
                    </td>
                    <td className="p-4 font-medium">{member.issues}</td>
                    <td className="p-4">
                      <button className="p-1 hover:bg-sidebar-accent rounded">
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </motion.div>
    </DashboardLayout>
  );
}
