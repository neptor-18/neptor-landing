import { useState } from 'react';

const SEED_PROJECTS = [
  { id: 'prj_chai', name: 'Chai & Co. Café', status: 'Live', starred: true, domain: 'chaiandco.neptor.link', lastEdited: '2 hours ago', category: 'Café & Bakery', thumb: '/images/rest-cafe-bakery.jpg' },
  { id: 'prj_bombay', name: 'Bombay Brasserie', status: 'Live', starred: true, domain: 'bombaybrasserie.neptor.link', lastEdited: '5 hours ago', category: 'Fine Dining', thumb: '/images/rest-fine-dining.jpg' },
  { id: 'prj_kora', name: 'Kora Woodfire', status: 'Draft', starred: false, domain: '', lastEdited: '1 day ago', category: 'Woodfire Kitchen', thumb: '/images/rest-street-food.jpg' },
  { id: 'prj_tide', name: 'Tide & Oyster', status: 'Live', starred: false, domain: 'tideoyster.neptor.link', lastEdited: '2 days ago', category: 'Coastal Seafood', thumb: '/images/rest-coastal-seafood.jpg' },
  { id: 'prj_spice', name: 'SpiceRoute Grill', status: 'Draft', starred: false, domain: '', lastEdited: '4 days ago', category: 'Modern Indian', thumb: '/images/rest-modern-grill.jpg' },
  { id: 'prj_vinyl', name: 'Vinyl & Velvet Lounge', status: 'Building', starred: true, domain: '', lastEdited: 'Just now', category: 'Bar & Lounge', thumb: '/images/rest-cocktail-lounge.jpg' }
];

export function useProjectStore() {
  const [projects, setProjects] = useState(SEED_PROJECTS);

  const createProject = (name) => {
    const item = {
      id: `prj_${Date.now()}`,
      name: name.slice(0, 36) || 'Untitled Project',
      status: 'Building',
      starred: false,
      domain: '',
      lastEdited: 'Just now',
      category: 'Landing page',
      thumb: SEED_PROJECTS[0].thumb
    };
    setProjects((prev) => [item, ...prev]);
    return item;
  };

  const toggleStar = (id) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p)));
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return { projects, createProject, toggleStar, deleteProject };
}
