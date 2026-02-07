import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Project, Ticket, mockProjects, mockTickets } from '@/data/mockData';

interface ProjectContextType {
  projects: Project[];
  currentProject: Project | null;
  tickets: Ticket[];
  setCurrentProject: (project: Project | null) => void;
  getProjectTickets: (projectId: string) => Ticket[];
  updateTicketStatus: (ticketId: string, status: Ticket['status']) => void;
  selectedTicket: Ticket | null;
  setSelectedTicket: (ticket: Ticket | null) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects] = useState<Project[]>(mockProjects);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const getProjectTickets = (projectId: string) => {
    return tickets.filter((ticket) => ticket.projectId === projectId);
  };

  const updateTicketStatus = (ticketId: string, status: Ticket['status']) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status, updatedAt: new Date().toISOString() }
          : ticket
      )
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        currentProject,
        tickets,
        setCurrentProject,
        getProjectTickets,
        updateTicketStatus,
        selectedTicket,
        setSelectedTicket,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}
