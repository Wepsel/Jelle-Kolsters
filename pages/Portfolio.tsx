import React, { useState, useEffect } from 'react';
import { useProjectContext } from '../contexts/ProjectContext';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const { projects } = useProjectContext();
  const [filter, setFilter] = useState<'alles' | 'badkamer' | 'toilet' | 'tegelwerk' | 'overig'>('alles');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  // Stop body scroll when modal open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [selectedProject]);

  const filteredProjects = filter === 'alles' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIdx(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject || !selectedProject.images) return;
    setCurrentImageIdx((prev) => (prev + 1) % selectedProject.images!.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject || !selectedProject.images) return;
    setCurrentImageIdx((prev) => (prev - 1 + selectedProject.images!.length) % selectedProject.images!.length);
  };

  const FilterButton = ({ label, value }: { label: string, value: typeof filter }) => (
    <button
      onClick={() => setFilter(value)}
      className={`px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
        filter === value 
          ? 'text-primary border-b border-primary' 
          : 'text-secondary hover:text-primary border-b border-transparent'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-surface pt-32">
      <div className="container px-6 md:px-12 max-w-[1600px] mx-auto pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mb-24"
        >
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase mb-6 block">Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-display text-primary leading-tight">
            Gerealiseerde <span className="italic">Projecten.</span>
          </h1>
        </motion.div>

        {/* Filters - Minimalist Editorial */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-16"
        >
          <FilterButton label="Alles" value="alles" />
          <FilterButton label="Badkamers" value="badkamer" />
          <FilterButton label="Toiletten" value="toilet" />
          <FilterButton label="Tegelwerk" value="tegelwerk" />
        </motion.div>

        {/* Masonry-style Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
          {filteredProjects.map((project, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              key={project.id} 
              className="group cursor-pointer"
              onClick={() => openProject(project)}
            >
              <div className={`overflow-hidden mb-6 ${idx % 3 === 1 ? 'aspect-[4/5]' : 'aspect-square'}`}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-primary font-display text-2xl mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-secondary text-sm font-light leading-relaxed max-w-sm line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center text-secondary py-32 font-display text-2xl italic">
            Geen projecten gevonden in deze categorie.
          </div>
        )}
      </div>

      {/* Project Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && selectedProject.images && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/95 backdrop-blur-md p-0 md:p-8"
            onClick={closeProject}
          >
            <button 
              onClick={closeProject} 
              className="absolute top-6 right-6 md:top-8 md:right-8 text-white/50 hover:text-white transition-colors z-[110]"
            >
              <X size={32} strokeWidth={1} />
            </button>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative w-full max-w-[1500px] h-full flex flex-col md:flex-row gap-0 md:gap-12 items-center justify-center bg-transparent"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Container */}
              <div className="relative w-full md:w-3/4 h-[60vh] md:h-[85vh] flex items-center justify-center group bg-black/20">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentImageIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    src={selectedProject.images[currentImageIdx]} 
                    alt={`${selectedProject.title} detail ${currentImageIdx + 1}`}
                    className="w-full h-full object-contain"
                  />
                </AnimatePresence>
                
                {selectedProject.images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-primary/40 hover:bg-primary border border-white/20 text-white backdrop-blur-md transition-all md:opacity-0 md:group-hover:opacity-100"
                    >
                       <ChevronLeft size={24} strokeWidth={1} />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-primary/40 hover:bg-primary border border-white/20 text-white backdrop-blur-md transition-all md:opacity-0 md:group-hover:opacity-100"
                    >
                       <ChevronRight size={24} strokeWidth={1} />
                    </button>
                    
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                       {selectedProject.images.map((_, idx) => (
                         <button 
                           key={idx} 
                           onClick={() => setCurrentImageIdx(idx)}
                           className={`h-1.5 rounded-full transition-all ${idx === currentImageIdx ? 'w-6 bg-white' : 'w-1.5 bg-white/30 hover:bg-white/60'}`} 
                           aria-label={`View image ${idx + 1}`}
                         />
                       ))}
                    </div>
                  </>
                )}
              </div>

              {/* Text / Context Container */}
              <div className="w-full md:w-1/4 flex flex-col justify-center px-8 md:px-0 py-8 md:py-0">
                <span className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">
                  {selectedProject.category}
                </span>
                <h3 className="text-white font-display text-4xl mb-6">{selectedProject.title}</h3>
                <p className="text-white/60 font-light leading-relaxed mb-8">
                  {selectedProject.description}
                </p>
                <div className="h-[1px] w-12 bg-white/20"></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};