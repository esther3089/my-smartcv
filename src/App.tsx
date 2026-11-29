import React, { useState, useEffect } from 'react';
import { db, initializeDatabase, DEFAULT_PROFILE, DEFAULT_SETTINGS } from './db/db';
import type { UserProfile, UploadedDoc, GeneratedResume, AppSettings } from './types';
import { Navbar, type ActiveTab } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { PermanentProfile } from './components/PermanentProfile';
import { DocumentManager } from './components/DocumentManager';
import { JobInput } from './components/JobInput';
import { ResumeEditor } from './components/ResumeEditor';
import { ResumeList } from './components/ResumeList';
import { SettingsModal } from './components/SettingsModal';
import { Sparkles, Loader2 } from 'lucide-react';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [documents, setDocuments] = useState<UploadedDoc[]>([]);
  const [resumes, setResumes] = useState<GeneratedResume[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // Currently opened resume for Editing / Preview
  const [editingResume, setEditingResume] = useState<GeneratedResume | null>(null);

  // Settings Modal State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load all data from persistent IndexedDB
  const refreshData = async () => {
    try {
      await initializeDatabase();
      const loadedProfile = await db.profile.get('primary_user');
      const loadedDocs = await db.documents.toArray();
      const loadedResumes = await db.resumes.toArray();
      const loadedSettings = await db.settings.get('app_settings');

      if (loadedProfile) setProfile(loadedProfile);
      setDocuments(loadedDocs.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()));
      setResumes(loadedResumes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      if (loadedSettings) setSettings(loadedSettings);
    } catch (err) {
      console.error('Failed to load database:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Resume selection handler
  const handleSelectResume = (resume: GeneratedResume, _mode: 'preview' | 'edit') => {
    setEditingResume(resume);
  };

  // Generation complete handler
  const handleGenerationComplete = (newResume: GeneratedResume) => {
    setResumes((prev) => [newResume, ...prev]);
    setEditingResume(newResume);
  };

  // Profile update handler
  const handleProfileUpdated = async () => {
    const updated = await db.profile.get('primary_user');
    if (updated) setProfile(updated);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center animate-pulse">
          <Sparkles className="w-6 h-6 text-sky-200" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold tracking-tight">My SmartCV</h2>
          <p className="text-xs text-slate-400 mt-1">
            Loading personal workspace for Esther Ariwayo Oluwatobi...
          </p>
        </div>
      </div>
    );
  }

  // If a specific resume is opened in the Editor/Previewer
  if (editingResume) {
    return (
      <ResumeEditor
        initialResume={editingResume}
        userProfile={profile}
        onBack={() => setEditingResume(null)}
        onSaved={(updated) => {
          setEditingResume(updated);
          setResumes((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
        resumeCount={resumes.length}
      />

      {/* Main Dynamic View */}
      <main className="flex-1 pb-16">
        {activeTab === 'dashboard' && (
          <Dashboard
            profile={profile}
            documents={documents}
            resumes={resumes}
            setActiveTab={setActiveTab}
            onSelectResume={handleSelectResume}
          />
        )}

        {activeTab === 'profile' && (
          <PermanentProfile
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
          />
        )}

        {activeTab === 'documents' && (
          <DocumentManager
            documents={documents}
            profile={profile}
            onRefresh={refreshData}
            onApplyExtractedToProfile={async (updatedProfile) => {
              await db.profile.put(updatedProfile);
              setProfile(updatedProfile);
            }}
          />
        )}

        {activeTab === 'generate' && (
          <JobInput
            profile={profile}
            settings={settings}
            onGenerationComplete={handleGenerationComplete}
          />
        )}

        {activeTab === 'resumes' && (
          <ResumeList
            resumes={resumes}
            onSelectResume={handleSelectResume}
            onRefresh={refreshData}
            onNavigateToGenerate={() => setActiveTab('generate')}
          />
        )}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsSaved={refreshData}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-semibold text-slate-300">
            My SmartCV • Personal AI Resume Generator
          </p>
          <p className="text-[11px] text-slate-500">
            Strictly for Esther Ariwayo Oluwatobi • Lagos State University (2015–2019)
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
