import { useEffect, useState } from 'react';
import {
  getLocalStorageUsageKB,
  loadApplications,
  loadAuthSession,
  loadSiteData,
  resetSiteDataToDefault,
  saveApplications,
  saveAuthSession,
  saveSiteData,
} from './utils/storage';
import {
  ActivityItem,
  AuthSession,
  GalleryItem,
  NssSiteData,
  PageId,
  VolunteerApplication,
} from './types/nss';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AdminQuickAddModal } from './components/AdminQuickAddModal';
import { LoginModal } from './components/LoginModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { CampPage } from './pages/CampPage';
import { GalleryPage } from './pages/GalleryPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [auth, setAuth] = useState<AuthSession>(() => loadAuthSession());
  const [loginOpen, setLoginOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [quickAddMode, setQuickAddMode] = useState<'activity' | 'gallery' | null>(null);
  const [siteData, setSiteData] = useState<NssSiteData>(() => loadSiteData());
  const [applications, setApplications] = useState<VolunteerApplication[]>(() => loadApplications());
  const [storageUsageKB, setStorageUsageKB] = useState<number>(() => getLocalStorageUsageKB());
  const [storageWarning, setStorageWarning] = useState<string>('');

  const canEditSite =
    auth.role === 'administrator' ||
    auth.role === 'teacher' ||
    (auth.role === 'student' && auth.designation === 'Student Leader');

  const effectiveEditMode = editMode && canEditSite;

  useEffect(() => {
    saveAuthSession(auth);
    try {
      if (auth.role === 'administrator') {
        window.localStorage.setItem('nss_admin_logged_in', 'true');
      } else {
        window.localStorage.removeItem('nss_admin_logged_in');
      }
      window.dispatchEvent(new Event('nss-auth-change'));
    } catch {
      // Ignore storage errors
    }
  }, [auth]);

  useEffect(() => {
    const result = saveSiteData(siteData);
    if (!result.ok) {
      setStorageWarning(result.error ?? 'Storage limit reached.');
    } else {
      setStorageWarning('');
    }
    setStorageUsageKB(getLocalStorageUsageKB());
  }, [siteData]);

  useEffect(() => {
    const result = saveApplications(applications);
    if (!result.ok) {
      setStorageWarning(result.error ?? 'Unable to save volunteer application.');
    }
    setStorageUsageKB(getLocalStorageUsageKB());
  }, [applications]);

  const handleLogin = (session: AuthSession) => {
    setAuth(session);
    const hasEditRole =
      session.role === 'administrator' ||
      session.role === 'teacher' ||
      (session.role === 'student' && session.designation === 'Student Leader');
    setEditMode(hasEditRole);
  };

  const handleLogout = () => {
    setAuth({ role: 'guest', displayName: 'Visitor', title: 'Public Visitor' });
    setEditMode(false);
    setQuickAddMode(null);
    try {
      window.localStorage.removeItem('nss_admin_logged_in');
      window.dispatchEvent(new Event('nss-auth-change'));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetToDefault = () => {
    if (auth.role !== 'administrator') return;
    const fresh = resetSiteDataToDefault();
    setSiteData(fresh);
    setStorageWarning('');
    setStorageUsageKB(getLocalStorageUsageKB());
  };

  const handleAddActivity = (item: ActivityItem) => {
    setSiteData((prev) => ({
      ...prev,
      activities: [item, ...prev.activities],
    }));
  };

  const handleAddGallery = (item: GalleryItem) => {
    setSiteData((prev) => ({
      ...prev,
      gallery: [item, ...prev.gallery],
    }));
  };

  const handleSubmitApplication = (app: VolunteerApplication) => {
    setApplications((prev) => [app, ...prev]);
  };

  const handleDeleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        auth={auth}
        onOpenLogin={() => setLoginOpen(true)}
        onLogout={handleLogout}
        editMode={effectiveEditMode}
        onToggleEditMode={() => setEditMode((prev) => !prev)}
        onOpenQuickAdd={(type) => setQuickAddMode(type)}
        onResetToDefault={handleResetToDefault}
        storageUsageKB={storageUsageKB}
        storageWarning={storageWarning}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            data={siteData}
            editMode={effectiveEditMode}
            userRole={auth.role}
            onUpdateData={setSiteData}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'about' && (
          <AboutPage
            data={siteData}
            editMode={effectiveEditMode && auth.role === 'administrator'}
            onUpdateData={setSiteData}
          />
        )}
        {activePage === 'activities' && (
          <ActivitiesPage
            data={siteData}
            editMode={effectiveEditMode}
            userRole={auth.role}
            onUpdateData={setSiteData}
          />
        )}
        {activePage === 'camp' && (
          <CampPage data={siteData} editMode={effectiveEditMode} onUpdateData={setSiteData} />
        )}
        {activePage === 'gallery' && (
          <GalleryPage data={siteData} editMode={effectiveEditMode} onUpdateData={setSiteData} />
        )}
        {activePage === 'team' && (
          <TeamPage
            data={siteData}
            editMode={
              effectiveEditMode &&
              (auth.role === 'administrator' || auth.role === 'teacher')
            }
            onUpdateData={setSiteData}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage
            data={siteData}
            editMode={effectiveEditMode && auth.role === 'administrator'}
            userRole={auth.role}
            onUpdateData={setSiteData}
            applications={applications}
            onSubmitApplication={handleSubmitApplication}
            onDeleteApplication={handleDeleteApplication}
          />
        )}
      </main>

      <Footer
        data={siteData}
        onNavigate={setActivePage}
        isStaff={auth.role !== 'guest'}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLogin={handleLogin}
      />

      <AdminQuickAddModal
        mode={quickAddMode}
        onClose={() => setQuickAddMode(null)}
        onAddActivity={handleAddActivity}
        onAddGallery={handleAddGallery}
      />
    </div>
  );
}