import React, { useState } from 'react';
import type { AppSettings } from '../types';
import { db, exportDatabaseBackup, importDatabaseBackup } from '../db/db';
import {
  Settings,
  X,
  Key,
  Database,
  Download,
  Upload,
  CheckCircle
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSettingsSaved: () => void;
}

export const SettingsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  settings,
  onSettingsSaved
}) => {
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  if (!isOpen) return null;

  const handleSaveSettings = async () => {
    try {
      await db.settings.put(formData);
      onSettingsSaved();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (e) {
      console.error('Failed to save settings:', e);
      alert('Error saving settings.');
    }
  };

  const handleExportBackup = async () => {
    setIsExporting(true);
    try {
      const jsonBackup = await exportDatabaseBackup();
      const blob = new Blob([jsonBackup], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `MySmartCV_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Backup error:', e);
      alert('Failed to export backup.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm('Importing this backup will merge or restore your profile, documents, and resumes. Proceed?')) {
      return;
    }

    setIsImporting(true);
    try {
      const text = await file.text();
      await importDatabaseBackup(text);
      alert('Database backup restored successfully!');
      window.location.reload();
    } catch (e: any) {
      alert(`Import failed: ${e.message}`);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-sky-400" />
            <h2 className="font-bold text-base">System Settings & Data Management</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-lg font-bold p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {/* AI Provider Config */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-600" />
              AI Resume Engine Configuration
            </h3>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Active AI Engine:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, aiProvider: 'local' })}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      formData.aiProvider === 'local'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Intelligent Local Engine (Zero Keys Required)
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, aiProvider: 'gemini' })}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      formData.aiProvider === 'gemini'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Google Gemini API
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, aiProvider: 'openai' })}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      formData.aiProvider === 'openai'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    OpenAI API
                  </button>
                </div>
              </div>

              {/* Gemini Settings */}
              {formData.aiProvider === 'gemini' && (
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <label className="font-semibold text-slate-800 block">
                    Google Gemini API Key:
                  </label>
                  <input
                    type="password"
                    placeholder="AIzaSy..."
                    value={formData.geminiApiKey}
                    onChange={(e) => setFormData({ ...formData, geminiApiKey: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg p-2 font-mono text-xs focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-[11px] text-slate-500">
                    Your key is stored securely in your browser's private database only and never shared.
                  </p>
                </div>
              )}

              {/* OpenAI Settings */}
              {formData.aiProvider === 'openai' && (
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <label className="font-semibold text-slate-800 block">
                    OpenAI API Key:
                  </label>
                  <input
                    type="password"
                    placeholder="sk-proj-..."
                    value={formData.openaiApiKey}
                    onChange={(e) => setFormData({ ...formData, openaiApiKey: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg p-2 font-mono text-xs focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-[11px] text-slate-500">
                    Stored locally in your client database.
                  </p>
                </div>
              )}

              {formData.aiProvider === 'local' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-emerald-800 text-xs">
                  <strong>Ready Out-Of-The-Box:</strong> The local engine uses advanced natural language keyword extraction and ATS hierarchy scoring to tailor your resume offline without requiring any third-party subscription or API key!
                </div>
              )}
            </div>
          </div>

          {/* Database Backup & Restore */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-600" />
              Persistent Database Backup & Restore
            </h3>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <p className="text-slate-600">
                All your profile details, uploaded documents, and generated resumes are stored permanently in your browser's IndexedDB. You can export a full JSON backup to safeguard your data or transfer it to another computer.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  disabled={isExporting}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold px-4 py-2 rounded-lg"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isExporting ? 'Exporting...' : 'Export Full JSON Backup'}</span>
                </button>

                <label className="flex items-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-lg cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isImporting ? 'Restoring...' : 'Restore from Backup (.json)'}</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* GitHub Hosting & Custom Domain Guide */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <svg className="w-4 h-4 fill-slate-800" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub Hosting & Domain Deployment Guide
            </h3>
            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-[11px] leading-relaxed space-y-2">
              <p className="text-sky-300 font-bold">How to host My SmartCV on GitHub Pages:</p>
              <div>1. Create a GitHub repository (e.g. `my-smartcv` or `username.github.io`).</div>
              <div>2. Push this repository code to GitHub (`git add .`, `git commit -m "My SmartCV"`, `git push`).</div>
              <div>3. In GitHub: Go to <strong>Settings</strong> &gt; <strong>Pages</strong> &gt; Source: <strong>GitHub Actions</strong>.</div>
              <div>4. Under <strong>Custom domain</strong>, you can add your custom domain (e.g. `estherariwayo.com`) or use the free `username.github.io/my-smartcv`.</div>
              <div className="text-emerald-400 font-semibold">✓ Automated `.github/workflows/deploy.yml` is already included in this project!</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            My SmartCV • Esther Ariwayo Oluwatobi Edition
          </span>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200/60 rounded-lg"
            >
              Close
            </button>
            <button
              onClick={handleSaveSettings}
              className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
            >
              {saveSuccess ? (
                <>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Saved!</span>
                </>
              ) : (
                <span>Save Settings</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
