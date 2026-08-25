import React, { useState, useEffect } from 'react';
import { storage } from './services/storage';
import { Service, Project, TeamMember, ContactMessage, AdminUser } from './types';
import { INITIAL_TESTIMONIALS } from './data/initialData';

// Public Components
import { Navbar } from './components/public/Navbar';
import { Hero } from './components/public/Hero';
import { StatsSection } from './components/public/StatsSection';
import { ServicesSection } from './components/public/ServicesSection';
import { ServiceDetailsModal } from './components/public/ServiceDetailsModal';
import { ProjectsSection } from './components/public/ProjectsSection';
import { TestimonialsSection } from './components/public/TestimonialsSection';
import { AboutPage } from './components/public/AboutPage';
import { ServicesPage } from './components/public/ServicesPage';
import { ProjectsPage } from './components/public/ProjectsPage';
import { ContactPage } from './components/public/ContactPage';
import { Footer } from './components/public/Footer';

// Code Inspector & ZIP Downloader
import { PhpCodeExplorer } from './components/common/PhpCodeExplorer';

// Admin Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ServicesManager } from './components/admin/ServicesManager';
import { ProjectsManager } from './components/admin/ProjectsManager';
import { TeamManager } from './components/admin/TeamManager';
import { MessagesManager } from './components/admin/MessagesManager';
import { DatabaseViewer } from './components/admin/DatabaseViewer';

export function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<string>('home');
  const [adminTab, setAdminTab] = useState<string>('dashboard');

  // Active Data State from MySQL Local Persistence Layer
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  // Selected Service for Modal
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [contactSubjectPrefill, setContactSubjectPrefill] = useState<string>('');

  // Initial Data Load
  const refreshData = () => {
    setServices(storage.getServices());
    setProjects(storage.getProjects());
    setTeam(storage.getTeam());
    setMessages(storage.getMessages());
    setAdminUser(storage.getAdminSession());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const unreadMessagesCount = messages.filter((m) => m.status === 'unread').length;

  const handleNavigate = (view: string) => {
    if (view === 'admin-dashboard' && !adminUser) {
      setCurrentView('admin-login');
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (user: AdminUser) => {
    storage.setAdminSession(user);
    setAdminUser(user);
    setCurrentView('admin-dashboard');
  };

  const handleLogout = () => {
    storage.setAdminSession(null);
    setAdminUser(null);
    setCurrentView('home');
  };

  const handleBookConsultation = (serviceTitle: string) => {
    setContactSubjectPrefill(serviceTitle);
    setCurrentView('contact');
  };

  // Top Bar Banner for quick assessment switching
  const AssessmentQuickSwitcher = () => (
    <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="bg-blue-600 text-white font-mono text-[10px] uppercase px-2 py-0.5 rounded font-bold">
          Plan A Assessment
        </span>
        <span className="text-slate-300 font-medium">TechNova Solutions &bull; Core PHP + MySQL + Cloudinary</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => handleNavigate('home')}
          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
            currentView !== 'code-inspector' && !currentView.startsWith('admin')
              ? 'bg-blue-600 text-white'
              : 'hover:bg-slate-800 text-slate-300'
          }`}
        >
          Public Site
        </button>

        <button
          onClick={() => handleNavigate('code-inspector')}
          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
            currentView === 'code-inspector'
              ? 'bg-blue-600 text-white'
              : 'hover:bg-slate-800 text-slate-300'
          }`}
        >
          PHP/SQL Source & ZIP
        </button>

        <button
          onClick={() => handleNavigate(adminUser ? 'admin-dashboard' : 'admin-login')}
          className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
            currentView.startsWith('admin')
              ? 'bg-blue-600 text-white'
              : 'hover:bg-slate-800 text-slate-300'
          }`}
        >
          Admin Portal {unreadMessagesCount > 0 && `(${unreadMessagesCount})`}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Assessment Top Switcher */}
      <AssessmentQuickSwitcher />

      {/* --- View: PHP Code Explorer & ZIP Downloader --- */}
      {currentView === 'code-inspector' && (
        <PhpCodeExplorer />
      )}

      {/* --- View: Admin Login --- */}
      {currentView === 'admin-login' && (
        <AdminLogin
          onLoginSuccess={handleLoginSuccess}
          onBackToWebsite={() => setCurrentView('home')}
        />
      )}

      {/* --- View: Admin Dashboard & CRUD Management --- */}
      {currentView === 'admin-dashboard' && adminUser && (
        <AdminLayout
          adminUser={adminUser}
          activeTab={adminTab}
          onTabChange={setAdminTab}
          onLogout={handleLogout}
          onViewPublicSite={() => setCurrentView('home')}
          unreadCount={unreadMessagesCount}
          onDatabaseReset={refreshData}
        >
          {adminTab === 'dashboard' && (
            <AdminDashboard
              services={services}
              projects={projects}
              team={team}
              messages={messages}
              onNavigateTab={setAdminTab}
            />
          )}

          {adminTab === 'services' && (
            <ServicesManager
              services={services}
              onRefresh={refreshData}
            />
          )}

          {adminTab === 'projects' && (
            <ProjectsManager
              projects={projects}
              onRefresh={refreshData}
            />
          )}

          {adminTab === 'team' && (
            <TeamManager
              team={team}
              onRefresh={refreshData}
            />
          )}

          {adminTab === 'messages' && (
            <MessagesManager
              messages={messages}
              onRefresh={refreshData}
            />
          )}

          {adminTab === 'database' && (
            <DatabaseViewer onRefreshAll={refreshData} />
          )}
        </AdminLayout>
      )}

      {/* --- Views: Public Commercial Website --- */}
      {currentView !== 'code-inspector' && !currentView.startsWith('admin') && (
        <>
          <Navbar
            currentView={currentView}
            onNavigate={handleNavigate}
            unreadCount={unreadMessagesCount}
          />

          <main className="flex-1">
            {/* View: Home */}
            {currentView === 'home' && (
              <>
                <Hero
                  onNavigate={handleNavigate}
                />
                <StatsSection
                  totalServices={services.length}
                  totalProjects={projects.length}
                />
                <ServicesSection
                  services={services}
                  onSelectService={setSelectedService}
                  onViewAll={() => setCurrentView('services')}
                />
                <ProjectsSection
                  projects={projects}
                  onViewAll={() => setCurrentView('projects')}
                />
                <TestimonialsSection testimonials={INITIAL_TESTIMONIALS} />
              </>
            )}

            {/* View: About Us */}
            {currentView === 'about' && (
              <AboutPage
                teamMembers={team}
                onNavigate={handleNavigate}
              />
            )}

            {/* View: Services Catalog */}
            {currentView === 'services' && (
              <ServicesPage
                services={services}
                onSelectService={setSelectedService}
              />
            )}

            {/* View: Projects / Gallery */}
            {currentView === 'projects' && (
              <ProjectsPage
                projects={projects}
              />
            )}

            {/* View: Contact */}
            {currentView === 'contact' && (
              <ContactPage
                prefillSubject={contactSubjectPrefill}
                onMessageSent={refreshData}
              />
            )}
          </main>

          <Footer onNavigate={handleNavigate} />
        </>
      )}

      {/* Service Details Modal */}
      {selectedService && (
        <ServiceDetailsModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookConsultation={handleBookConsultation}
        />
      )}
    </div>
  );
}

export default App;
