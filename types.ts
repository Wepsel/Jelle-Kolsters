export interface Project {
  id: number;
  title: string;
  category: 'badkamer' | 'toilet' | 'tegelwerk' | 'overig';
  image: string;
  images?: string[];
  description: string;
}

export interface Service {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  detailedDescription?: string;
  features: string[];
}

export interface NavItem {
  label: string;
  path: string;
}