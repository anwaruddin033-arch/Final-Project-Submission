import { Service, Project, TeamMember, ContactMessage, AdminUser, Category } from '../types';
import { 
  INITIAL_SERVICES, 
  INITIAL_PROJECTS, 
  INITIAL_TEAM, 
  INITIAL_MESSAGES, 
  INITIAL_CATEGORIES,
  INITIAL_ADMIN 
} from '../data/initialData';

const STORAGE_KEYS = {
  SERVICES: 'technova_services_v1',
  PROJECTS: 'technova_projects_v1',
  TEAM: 'technova_team_v1',
  MESSAGES: 'technova_messages_v1',
  CATEGORIES: 'technova_categories_v1',
  ADMIN_SESSION: 'technova_admin_session_v1',
};

class StorageService {
  // Initialize with initial defaults if empty
  private get<T>(key: string, defaultVal: T): T {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) {
        localStorage.setItem(key, JSON.stringify(defaultVal));
        return defaultVal;
      }
      return JSON.parse(stored) as T;
    } catch (e) {
      console.warn('Storage read failed for', key, e);
      return defaultVal;
    }
  }

  private set<T>(key: string, val: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.error('Storage write failed for', key, e);
    }
  }

  // --- Services CRUD ---
  getServices(): Service[] {
    return this.get<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  }

  getServiceById(id: number): Service | undefined {
    return this.getServices().find(s => s.id === id);
  }

  addService(service: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Service {
    const services = this.getServices();
    const newId = services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newService: Service = {
      ...service,
      id: newId,
      created_at: now,
      updated_at: now
    };
    services.unshift(newService);
    this.set(STORAGE_KEYS.SERVICES, services);
    return newService;
  }

  updateService(id: number, updates: Partial<Service>): Service | null {
    const services = this.getServices();
    const index = services.findIndex(s => s.id === id);
    if (index === -1) return null;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    services[index] = {
      ...services[index],
      ...updates,
      updated_at: now
    };
    this.set(STORAGE_KEYS.SERVICES, services);
    return services[index];
  }

  deleteService(id: number): boolean {
    const services = this.getServices();
    const filtered = services.filter(s => s.id !== id);
    if (filtered.length === services.length) return false;
    this.set(STORAGE_KEYS.SERVICES, filtered);
    return true;
  }

  // --- Projects CRUD ---
  getProjects(): Project[] {
    return this.get<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  }

  getProjectById(id: number): Project | undefined {
    return this.getProjects().find(p => p.id === id);
  }

  addProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Project {
    const projects = this.getProjects();
    const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newProject: Project = {
      ...project,
      id: newId,
      created_at: now,
      updated_at: now
    };
    projects.unshift(newProject);
    this.set(STORAGE_KEYS.PROJECTS, projects);
    return newProject;
  }

  updateProject(id: number, updates: Partial<Project>): Project | null {
    const projects = this.getProjects();
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    projects[index] = {
      ...projects[index],
      ...updates,
      updated_at: now
    };
    this.set(STORAGE_KEYS.PROJECTS, projects);
    return projects[index];
  }

  deleteProject(id: number): boolean {
    const projects = this.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    if (filtered.length === projects.length) return false;
    this.set(STORAGE_KEYS.PROJECTS, filtered);
    return true;
  }

  // --- Team CRUD ---
  getTeam(): TeamMember[] {
    return this.get<TeamMember[]>(STORAGE_KEYS.TEAM, INITIAL_TEAM);
  }

  addTeamMember(member: Omit<TeamMember, 'id' | 'created_at' | 'updated_at'>): TeamMember {
    const team = this.getTeam();
    const newId = team.length > 0 ? Math.max(...team.map(t => t.id)) + 1 : 1;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newMember: TeamMember = {
      ...member,
      id: newId,
      created_at: now,
      updated_at: now
    };
    team.push(newMember);
    this.set(STORAGE_KEYS.TEAM, team);
    return newMember;
  }

  updateTeamMember(id: number, updates: Partial<TeamMember>): TeamMember | null {
    const team = this.getTeam();
    const index = team.findIndex(t => t.id === id);
    if (index === -1) return null;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    team[index] = {
      ...team[index],
      ...updates,
      updated_at: now
    };
    this.set(STORAGE_KEYS.TEAM, team);
    return team[index];
  }

  deleteTeamMember(id: number): boolean {
    const team = this.getTeam();
    const filtered = team.filter(t => t.id !== id);
    if (filtered.length === team.length) return false;
    this.set(STORAGE_KEYS.TEAM, filtered);
    return true;
  }

  // --- Contact Messages ---
  getMessages(): ContactMessage[] {
    return this.get<ContactMessage[]>(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES);
  }

  addMessage(msg: Omit<ContactMessage, 'id' | 'status' | 'created_at'>): ContactMessage {
    const messages = this.getMessages();
    const newId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newMessage: ContactMessage = {
      ...msg,
      id: newId,
      status: 'unread',
      created_at: now
    };
    messages.unshift(newMessage);
    this.set(STORAGE_KEYS.MESSAGES, messages);
    return newMessage;
  }

  updateMessageStatus(id: number, status: 'unread' | 'read' | 'replied'): boolean {
    const messages = this.getMessages();
    const msg = messages.find(m => m.id === id);
    if (!msg) return false;
    msg.status = status;
    this.set(STORAGE_KEYS.MESSAGES, messages);
    return true;
  }

  deleteMessage(id: number): boolean {
    const messages = this.getMessages();
    const filtered = messages.filter(m => m.id !== id);
    if (filtered.length === messages.length) return false;
    this.set(STORAGE_KEYS.MESSAGES, filtered);
    return true;
  }

  // --- Categories ---
  getCategories(): Category[] {
    return this.get<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }

  // --- Admin Session Auth ---
  getAdminSession(): AdminUser | null {
    const session = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    if (!session) return null;
    try {
      return JSON.parse(session);
    } catch {
      return null;
    }
  }

  setAdminSession(user: AdminUser | null): void {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    }
  }

  // Reset database back to default seed data
  resetToDefaults(): void {
    this.set(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    this.set(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    this.set(STORAGE_KEYS.TEAM, INITIAL_TEAM);
    this.set(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES);
    this.set(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }
}

export const storage = new StorageService();
