export interface Category {
  id: number;
  name: string;
  slug: string;
  type: 'service' | 'project';
  description?: string;
}

export interface Service {
  id: number;
  title: string;
  slug?: string;
  short_description: string;
  description: string;
  category: string;
  image_url: string;
  image_public_id: string;
  icon?: string;
  features?: string[];
  technologies?: string[];
  price_starting?: string;
  deliverables?: string[];
  is_featured?: boolean;
  order_index?: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: number;
  title: string;
  slug?: string;
  description: string;
  category: string;
  client?: string;
  completion_date?: string;
  live_url?: string;
  image_url: string;
  image_public_id: string;
  tags?: string[];
  metrics?: string;
  is_featured?: boolean;
  order_index?: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  department?: string;
  bio: string;
  image_url: string;
  image_public_id: string;
  skills?: string[];
  linkedin_url?: string;
  github_url?: string;
  email?: string;
  order_index?: number;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  created_at: string;
}

export interface AdminUser {
  id: number;
  username: string;
  email: string;
  role: string;
  avatar_url?: string;
  created_at: string;
}

export interface Testimonial {
  id: number;
  client_name: string;
  company: string;
  role: string;
  avatar_url: string;
  rating: number;
  content: string;
  project_type: string;
}

export interface ActivityLog {
  id: number;
  action: string;
  entity: 'service' | 'project' | 'team' | 'message' | 'auth';
  details: string;
  timestamp: string;
}

export interface PhpFileItem {
  path: string;
  filename: string;
  category: 'core' | 'config' | 'includes' | 'pages' | 'admin' | 'database' | 'assets' | 'docs';
  description: string;
  content: string;
}
