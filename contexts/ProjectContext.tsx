import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project } from '../types';

interface ProjectContextType {
  projects: Project[];
  addProject: (project: Omit<Project, 'id'>) => void;
  deleteProject: (id: number) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

const DEFAULT_PROJECTS: Project[] = [
  { 
    id: 1, 
    title: 'Residence Oisterwijk', 
    category: 'badkamer', 
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80', 
    images: [
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752229-250dd8131804?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Complete badkamer renovatie. Natuurstenen blad met geïntegreerde waskommen en messing kranen.' 
  },
  { 
    id: 2, 
    title: 'Penthouse Breda', 
    category: 'toilet', 
    image: 'https://images.unsplash.com/photo-1629079447841-d242abe6d1f9?auto=format&fit=crop&w=1200&q=80', 
    images: [
      'https://images.unsplash.com/photo-1629079447841-d242abe6d1f9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Minimalistisch zwevend toilet met doorlopende gietvloer.' 
  },
  { 
    id: 3, 
    title: 'Villa Tilburg', 
    category: 'tegelwerk', 
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=1200&q=80', 
    images: [
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504333638930-c8787321e1d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Grootformaat keramiek met imperfecte afwerking voor een organisch effect.' 
  },
  { 
    id: 4, 
    title: 'Suite Renovatie', 
    category: 'badkamer', 
    image: 'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80', 
    images: [
      'https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1552321901-72922632311b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Open ruimte met vrijstaand solid surface bad op een vlonder van donker hout.' 
  },
  { 
    id: 5, 
    title: 'Herenhuis Restoratie', 
    category: 'overig', 
    image: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80', 
    images: [
      'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Respectvolle renovatie van een jaren 30 badkamer met metrotegels.' 
  },
  { 
    id: 6, 
    title: 'Spa & Wellness', 
    category: 'badkamer', 
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80', 
    images: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1588854337421-29a8521f37e6?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Dubbele inloopdouche afgewerkt in betonciré en matchend keramiek.' 
  },
];

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('projects');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((p: Project) => {
        // Find default project to get full images if it's a default one
        const defaultMatch = DEFAULT_PROJECTS.find(dp => dp.id === p.id);
        if (defaultMatch && !p.images) {
          return { ...p, images: defaultMatch.images };
        }
        return p.images ? p : { ...p, images: [p.image] };
      });
    }
    return DEFAULT_PROJECTS;
  });

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject = {
      ...project,
      id: Date.now(), // Simple ID generation
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const deleteProject = (id: number) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjectContext must be used within a ProjectProvider');
  }
  return context;
};