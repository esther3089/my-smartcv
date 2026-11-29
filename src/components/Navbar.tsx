import React from 'react';
import { FileText, UserCheck, FolderOpen, Sparkles, Settings as SettingsIcon, LayoutDashboard, BookmarkCheck } from 'lucide-react';

export type ActiveTab = 'dashboard' | 'profile' | 'documents' | 'generate' | 'resumes';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenSettings: () => void;
  resumeCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSettings,
  resumeCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-sky-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-white">
                  My SmartCV
                </span>
                <span className="bg-sky-500/20 text-sky-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-sky-500/30">
                  AI Personal
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block tracking-wide">
                One Profile. Every Job. A Perfectly Tailored Resume.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('generate')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'generate'
                  ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white shadow-md shadow-blue-600/30 ring-1 ring-white/20'
                  : 'text-sky-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-sky-300" />
              Generate New Resume
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'profile'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              Permanent Profile
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'documents'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FolderOpen className="w-4 h-4" />
              My Documents
            </button>

            <button
              onClick={() => setActiveTab('resumes')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all relative ${
                activeTab === 'resumes'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              My Resumes
              {resumeCount > 0 && (
                <span className="bg-sky-400 text-slate-900 text-[10px] font-bold px-1.5 py-0.2 rounded-full ml-1">
                  {resumeCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action: User profile tag & Settings */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-slate-800 text-xs">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-[11px] text-white">
                EO
              </div>
              <div className="text-left">
                <span className="font-semibold text-slate-200 block text-[11px]">
                  Esther Ariwayo O.
                </span>
                <span className="text-slate-400 text-[9px] block">
                  LASU (2015–2019)
                </span>
              </div>
            </div>

            <button
              onClick={onOpenSettings}
              title="System Settings & Backup"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-800 bg-slate-950 px-2 py-2 text-[10px]">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'dashboard' ? 'text-sky-400 font-bold' : 'text-slate-400'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('generate')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'generate' ? 'text-sky-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Generate
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'profile' ? 'text-sky-400 font-bold' : 'text-slate-400'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          Profile
        </button>
        <button
          onClick={() => setActiveTab('documents')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'documents' ? 'text-sky-400 font-bold' : 'text-slate-400'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          Docs
        </button>
        <button
          onClick={() => setActiveTab('resumes')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            activeTab === 'resumes' ? 'text-sky-400 font-bold' : 'text-slate-400'
          }`}
        >
          <BookmarkCheck className="w-4 h-4" />
          Resumes ({resumeCount})
        </button>
      </div>
    </header>
  );
};
