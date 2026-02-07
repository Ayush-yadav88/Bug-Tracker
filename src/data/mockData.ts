// Mock data for the Bug Tracker application

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'developer' | 'designer' | 'manager';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  members: User[];
  ticketCount: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'critical' | 'high' | 'medium' | 'low';
  assignee: User | null;
  reporter: User;
  projectId: string;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Morgan',
    email: 'alex@bugtrack.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    role: 'admin',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@bugtrack.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    role: 'developer',
  },
  {
    id: '3',
    name: 'James Wilson',
    email: 'james@bugtrack.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    role: 'developer',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily@bugtrack.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    role: 'designer',
  },
  {
    id: '5',
    name: 'Michael Brown',
    email: 'michael@bugtrack.io',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    role: 'manager',
  },
];

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'BugTrack Core',
    description: 'Main application development and core features',
    color: '#6366f1',
    members: [mockUsers[0], mockUsers[1], mockUsers[2]],
    ticketCount: 24,
    createdAt: '2024-01-15',
  },
  {
    id: 'proj-2',
    name: 'Mobile App',
    description: 'iOS and Android mobile application',
    color: '#06b6d4',
    members: [mockUsers[1], mockUsers[3]],
    ticketCount: 18,
    createdAt: '2024-02-01',
  },
  {
    id: 'proj-3',
    name: 'API Gateway',
    description: 'RESTful API and microservices infrastructure',
    color: '#8b5cf6',
    members: [mockUsers[2], mockUsers[4]],
    ticketCount: 12,
    createdAt: '2024-01-20',
  },
  {
    id: 'proj-4',
    name: 'Design System',
    description: 'Component library and design tokens',
    color: '#f59e0b',
    members: [mockUsers[3], mockUsers[0]],
    ticketCount: 8,
    createdAt: '2024-02-10',
  },
];

export const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'Authentication flow breaks on mobile Safari',
    description: 'Users report being logged out unexpectedly when using mobile Safari. The session token seems to expire prematurely.',
    status: 'in-progress',
    priority: 'critical',
    assignee: mockUsers[1],
    reporter: mockUsers[0],
    projectId: 'proj-1',
    comments: [
      {
        id: 'c1',
        content: 'Reproduced the issue. It seems related to cookie settings.',
        author: mockUsers[1],
        createdAt: '2024-03-10T10:30:00Z',
      },
      {
        id: 'c2',
        content: 'Can we try using localStorage as a fallback?',
        author: mockUsers[0],
        createdAt: '2024-03-10T11:15:00Z',
      },
    ],
    createdAt: '2024-03-09T14:00:00Z',
    updatedAt: '2024-03-10T11:15:00Z',
    tags: ['auth', 'mobile', 'safari'],
  },
  {
    id: 'TKT-002',
    title: 'Implement dark mode toggle',
    description: 'Add a toggle in settings to switch between light and dark themes.',
    status: 'todo',
    priority: 'medium',
    assignee: mockUsers[3],
    reporter: mockUsers[4],
    projectId: 'proj-1',
    comments: [],
    createdAt: '2024-03-08T09:00:00Z',
    updatedAt: '2024-03-08T09:00:00Z',
    tags: ['ui', 'feature'],
  },
  {
    id: 'TKT-003',
    title: 'API rate limiting not working correctly',
    description: 'The rate limiter allows more requests than configured. Need to investigate Redis connection pooling.',
    status: 'todo',
    priority: 'high',
    assignee: mockUsers[2],
    reporter: mockUsers[1],
    projectId: 'proj-3',
    comments: [],
    createdAt: '2024-03-07T16:00:00Z',
    updatedAt: '2024-03-07T16:00:00Z',
    tags: ['api', 'performance'],
  },
  {
    id: 'TKT-004',
    title: 'Update button component variants',
    description: 'Add new variants for the button component: ghost, link, and destructive.',
    status: 'done',
    priority: 'low',
    assignee: mockUsers[3],
    reporter: mockUsers[3],
    projectId: 'proj-4',
    comments: [
      {
        id: 'c3',
        content: 'All variants added and documented!',
        author: mockUsers[3],
        createdAt: '2024-03-06T15:00:00Z',
      },
    ],
    createdAt: '2024-03-05T10:00:00Z',
    updatedAt: '2024-03-06T15:00:00Z',
    tags: ['design-system', 'components'],
  },
  {
    id: 'TKT-005',
    title: 'Push notifications not delivered on Android',
    description: 'Firebase Cloud Messaging tokens are not being refreshed properly, causing notification failures.',
    status: 'in-progress',
    priority: 'high',
    assignee: mockUsers[1],
    reporter: mockUsers[4],
    projectId: 'proj-2',
    comments: [],
    createdAt: '2024-03-10T08:00:00Z',
    updatedAt: '2024-03-10T08:00:00Z',
    tags: ['mobile', 'notifications'],
  },
  {
    id: 'TKT-006',
    title: 'Optimize dashboard loading performance',
    description: 'The dashboard takes 3+ seconds to load. Need to implement lazy loading and optimize queries.',
    status: 'todo',
    priority: 'medium',
    assignee: null,
    reporter: mockUsers[0],
    projectId: 'proj-1',
    comments: [],
    createdAt: '2024-03-09T11:00:00Z',
    updatedAt: '2024-03-09T11:00:00Z',
    tags: ['performance', 'dashboard'],
  },
  {
    id: 'TKT-007',
    title: 'Add color picker to design tokens',
    description: 'Implement an interactive color picker for customizing design tokens in the admin panel.',
    status: 'in-progress',
    priority: 'medium',
    assignee: mockUsers[3],
    reporter: mockUsers[0],
    projectId: 'proj-4',
    comments: [],
    createdAt: '2024-03-08T14:00:00Z',
    updatedAt: '2024-03-08T14:00:00Z',
    tags: ['design-system', 'feature'],
  },
  {
    id: 'TKT-008',
    title: 'Fix memory leak in WebSocket handler',
    description: 'Memory usage keeps increasing when WebSocket connections are opened and closed repeatedly.',
    status: 'done',
    priority: 'critical',
    assignee: mockUsers[2],
    reporter: mockUsers[1],
    projectId: 'proj-3',
    comments: [
      {
        id: 'c4',
        content: 'Fixed by properly cleaning up event listeners on disconnect.',
        author: mockUsers[2],
        createdAt: '2024-03-09T17:00:00Z',
      },
    ],
    createdAt: '2024-03-07T09:00:00Z',
    updatedAt: '2024-03-09T17:00:00Z',
    tags: ['api', 'bug', 'memory'],
  },
];

export const currentUser = mockUsers[0];
