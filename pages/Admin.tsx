import React, { useState } from 'react';
import { useProjectContext } from '../contexts/ProjectContext';
import { Trash2, Plus, Lock, Image, Save, LogOut, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Admin: React.FC = () => {
  const { projects, addProject, deleteProject } = useProjectContext();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'badkamer' as 'badkamer' | 'toilet' | 'tegelwerk' | 'overig',
    image: '',
    description: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Onjuist wachtwoord');
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProject(newProject);
    setIsAdding(false);
    setNewProject({ title: '', category: 'badkamer', image: '', description: '' });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center px-4">
        <div className="bg-white p-8 md:p-12 w-full max-w-md shadow-2xl border-t-4 border-accent">
          <div className="text-center mb-8">
            <Lock className="w-12 h-12 text-accent mx-auto mb-4" />
            <h1 className="text-2xl font-display font-bold text-primary uppercase tracking-widest">Inloggen Beheer</h1>
            <p className="text-slate-500 text-sm mt-2">Toegang tot projectbeheer</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Wachtwoord"
                className="w-full pb-2 border-b-2 border-slate-200 focus:border-accent outline-none transition-colors text-center text-lg"
              />
            </div>
            <button type="submit" className="w-full bg-primary text-white font-bold py-4 hover:bg-accent transition-colors uppercase tracking-widest text-sm">
              Inloggen
            </button>
            <div className="text-center">
              <Link to="/" className="text-xs text-slate-400 hover:text-primary underline">Terug naar website</Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <div className="bg-primary text-white py-6 px-4 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="font-display font-bold uppercase tracking-widest text-xl">Dashboard</h1>
            <span className="hidden md:inline text-slate-500 text-sm">| Jelle Kolsters</span>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:text-accent transition-colors">
            <LogOut size={16} /> Uitloggen
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
           <div>
             <h2 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Projecten</h2>
             <p className="text-slate-500">Beheer hier uw portfolio items.</p>
           </div>
           <button 
             onClick={() => setIsAdding(!isAdding)}
             className="bg-accent text-white px-6 py-3 font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:bg-primary transition-colors shadow-md"
           >
             {isAdding ? <><ArrowLeft size={16} /> Annuleren</> : <><Plus size={16} /> Nieuw Project</>}
           </button>
        </div>

        {/* Add Project Form */}
        {isAdding && (
          <div className="bg-white p-8 shadow-xl border-l-4 border-accent mb-12 animate-fade-in-down">
            <h3 className="font-display font-bold text-xl uppercase tracking-wider mb-6 text-primary flex items-center gap-2">
              <Plus size={20} className="text-accent" /> Nieuw Project Toevoegen
            </h3>
            <form onSubmit={handleAddSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Titel</label>
                    <input 
                      type="text" 
                      required
                      value={newProject.title}
                      onChange={e => setNewProject({...newProject, title: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-colors"
                      placeholder="Bijv. Renovatie Breda"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Categorie</label>
                    <select 
                      value={newProject.category}
                      onChange={e => setNewProject({...newProject, category: e.target.value as any})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-colors"
                    >
                      <option value="badkamer">Badkamer</option>
                      <option value="toilet">Toilet</option>
                      <option value="tegelwerk">Tegelwerk</option>
                      <option value="overig">Overig</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                   <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Afbeelding URL</label>
                    <input 
                      type="text" 
                      required
                      value={newProject.image}
                      onChange={e => setNewProject({...newProject, image: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-colors"
                      placeholder="https://..."
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Gebruik een link naar een afbeelding (bijv. Unsplash of Imgur).</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Omschrijving</label>
                    <textarea 
                      required
                      value={newProject.description}
                      onChange={e => setNewProject({...newProject, description: e.target.value})}
                      rows={2}
                      className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-accent outline-none transition-colors resize-none"
                      placeholder="Korte omschrijving van het werk..."
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <button type="submit" className="bg-primary text-white px-8 py-3 font-bold uppercase tracking-widest text-sm hover:bg-accent transition-colors flex items-center gap-2">
                  <Save size={16} /> Opslaan
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Projects List */}
        <div className="bg-white shadow-sm border border-slate-200">
          <div className="grid grid-cols-1 divide-y divide-slate-100">
            {projects.map((project) => (
              <div key={project.id} className="p-4 flex flex-col md:flex-row items-center gap-6 hover:bg-slate-50 transition-colors group">
                <div className="w-full md:w-24 h-24 flex-shrink-0 bg-slate-200 overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow text-center md:text-left">
                  <span className="text-xs font-bold text-accent uppercase tracking-widest mb-1 block">{project.category}</span>
                  <h4 className="text-lg font-bold text-primary font-display uppercase">{project.title}</h4>
                  <p className="text-sm text-slate-500 line-clamp-1">{project.description}</p>
                </div>

                <button 
                  onClick={() => {
                    if(window.confirm('Weet u zeker dat u dit project wilt verwijderen?')) {
                      deleteProject(project.id);
                    }
                  }}
                  className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors rounded-full"
                  title="Verwijderen"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};