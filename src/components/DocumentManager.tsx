import React, { useState } from 'react';
import type { UploadedDoc, UserProfile } from '../types';
import { db } from '../db/db';
import { parseDocumentFile, type ExtractedDocumentData } from '../services/documentParser';
import {
  Upload,
  FileText,
  FileCheck,
  Trash2,
  Eye,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FolderOpen
} from 'lucide-react';

interface Props {
  documents: UploadedDoc[];
  profile: UserProfile;
  onRefresh: () => void;
  onApplyExtractedToProfile: (updatedProfile: UserProfile) => void;
}

export const DocumentManager: React.FC<Props> = ({
  documents,
  profile,
  onRefresh,
  onApplyExtractedToProfile
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<UploadedDoc['category']>('CV / Resume');
  const [previewDoc, setPreviewDoc] = useState<UploadedDoc | null>(null);
  const [extractedReview, setExtractedReview] = useState<{
    file: File;
    data: ExtractedDocumentData;
    category: UploadedDoc['category'];
  } | null>(null);

  // File drop / select handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    const validExts = ['pdf', 'docx', 'txt', 'png', 'jpg', 'jpeg'];
    if (!validExts.includes(ext || '')) {
      alert('Supported formats: PDF, DOCX, TXT, PNG, JPG.');
      return;
    }

    setIsProcessing(true);
    try {
      const extracted = await parseDocumentFile(file);
      setExtractedReview({
        file,
        data: extracted,
        category: selectedCategory
      });
    } catch (err: any) {
      console.error('File parsing error:', err);
      alert(`Could not extract document content: ${err.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // Confirm save document to persistent database
  const handleConfirmSaveDoc = async () => {
    if (!extractedReview) return;

    const { file, data, category } = extractedReview;
    const docId = `doc_${Date.now()}`;

    // Read base64 preview if possible
    let dataUrl: string | undefined;
    if (file.size < 5 * 1024 * 1024) {
      try {
        dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      } catch (e) {
        console.warn('Could not create dataUrl preview', e);
      }
    }

    const newDoc: UploadedDoc = {
      id: docId,
      name: file.name,
      fileType: (file.name.split('.').pop()?.toLowerCase() as any) || 'pdf',
      fileSize: file.size,
      uploadedAt: new Date().toISOString(),
      category,
      extractedText: data.text,
      parsedSummary: data.text.slice(0, 300) + '...',
      extractedSkills: data.detectedSkills,
      extractedDates: data.detectedDates,
      dataUrl
    };

    await db.documents.put(newDoc);
    setExtractedReview(null);
    onRefresh();
  };

  // 1-Click apply detected skills and info into user profile
  const handleSyncToProfile = (doc: UploadedDoc) => {
    if (!doc.extractedSkills || doc.extractedSkills.length === 0) {
      alert('No new skills detected in this document.');
      return;
    }

    const existingSkillNames = new Set(profile.skills.map((s) => s.name.toLowerCase()));
    const newSkillsToAdd = doc.extractedSkills
      .filter((s) => !existingSkillNames.has(s.toLowerCase()))
      .map((name) => ({
        id: `sk_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name,
        category: 'Professional' as const,
        level: 'Advanced' as const
      }));

    if (newSkillsToAdd.length === 0) {
      alert('All skills found in this document are already saved in your verified profile!');
      return;
    }

    const updatedProfile: UserProfile = {
      ...profile,
      skills: [...profile.skills, ...newSkillsToAdd],
      updatedAt: new Date().toISOString()
    };

    onApplyExtractedToProfile(updatedProfile);
    alert(`Added ${newSkillsToAdd.length} verified skill(s) from "${doc.name}" to your profile!`);
  };

  const handleDeleteDoc = async (id: string) => {
    if (confirm('Are you sure you want to remove this document from your saved vault?')) {
      await db.documents.delete(id);
      onRefresh();
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Title */}
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <FolderOpen className="w-7 h-7 text-blue-600" />
          My Documents & Verified Credentials Vault
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Upload your existing CVs, previous resumes, LASU degree certificates, and professional credentials.
          All documents are parsed and persistently stored for tailored resume generation.
        </p>
      </div>

      {/* Upload Box */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border-2 border-dashed border-slate-300 hover:border-blue-500 transition-colors">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Upload className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900">
              Upload CV, Resume, or Certificate
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Supports PDF, DOCX, TXT, PNG, and JPG (Up to 25MB)
            </p>
          </div>

          {/* Category Selector */}
          <div className="flex items-center justify-center gap-2 text-xs">
            <span className="font-semibold text-slate-700">Document Type:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="border border-slate-300 rounded-lg px-2.5 py-1.5 font-medium text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="CV / Resume">CV / Previous Resume</option>
              <option value="Degree Certificate">Degree Certificate (LASU)</option>
              <option value="Professional Certificate">Professional Certificate</option>
              <option value="Training Certificate">Training Certificate</option>
              <option value="Transcript">Academic Transcript</option>
              <option value="Other">Other Supporting Document</option>
            </select>
          </div>

          <label className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 py-3 rounded-xl cursor-pointer shadow-md hover:shadow transition-all">
            {isProcessing ? (
              <span>Extracting Document Content...</span>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Select & Extract Document</span>
              </>
            )}
            <input
              type="file"
              accept=".pdf,.docx,.txt,.jpg,.jpeg,.png"
              onChange={handleFileUpload}
              disabled={isProcessing}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Review Modal / Drawer for newly uploaded document */}
      {extractedReview && (
        <div className="bg-sky-50 border-2 border-sky-400 rounded-2xl p-6 shadow-md space-y-4 animate-in fade-in">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-600" />
              <h3 className="font-bold text-slate-900 text-sm">
                Extracted Content Review: {extractedReview.file.name}
              </h3>
            </div>
            <span className="text-xs bg-sky-200 text-sky-900 font-semibold px-2.5 py-0.5 rounded-full">
              {extractedReview.category}
            </span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-sky-200 max-h-60 overflow-y-auto text-xs text-slate-700 font-mono whitespace-pre-wrap">
            {extractedReview.data.text}
          </div>

          {/* Detected Insights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {extractedReview.data.detectedSkills.length > 0 && (
              <div className="bg-white p-3 rounded-lg border border-sky-100">
                <span className="font-bold text-slate-900 block mb-1">
                  Detected Skills ({extractedReview.data.detectedSkills.length}):
                </span>
                <div className="flex flex-wrap gap-1">
                  {extractedReview.data.detectedSkills.map((s, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {extractedReview.data.detectedDegrees.length > 0 && (
              <div className="bg-white p-3 rounded-lg border border-sky-100">
                <span className="font-bold text-slate-900 block mb-1">
                  Detected Qualifications:
                </span>
                <div className="space-y-0.5 text-slate-700">
                  {extractedReview.data.detectedDegrees.map((d, idx) => (
                    <div key={idx} className="text-[11px] font-medium text-blue-900">• {d}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setExtractedReview(null)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200/50 rounded-lg"
            >
              Discard
            </button>
            <button
              onClick={handleConfirmSaveDoc}
              className="px-5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm flex items-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              Save Document to Permanent Vault
            </button>
          </div>
        </div>
      )}

      {/* Stored Documents List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">
            Saved Documents in Vault ({documents.length})
          </h3>
          <span className="text-xs text-slate-500">
            Available offline & persistent across sessions
          </span>
        </div>

        {documents.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <FileText className="w-10 h-10 mx-auto text-slate-300" />
            <p className="text-sm font-medium">No documents uploaded yet.</p>
            <p className="text-xs text-slate-400">
              Upload your CV, LASU certificates, or transcripts to empower the AI engine with verified facts.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm">{doc.name}</h4>
                      <span className="text-[10px] bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded-full border border-slate-200">
                        {doc.category}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Uploaded on {new Date(doc.uploadedAt).toLocaleDateString()} • {(doc.fileSize / 1024).toFixed(1)} KB
                    </div>
                    {doc.extractedSkills && doc.extractedSkills.length > 0 && (
                      <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                        <span className="font-semibold text-slate-700">Skills detected:</span>
                        <span>{doc.extractedSkills.slice(0, 5).join(', ')}</span>
                        {doc.extractedSkills.length > 5 && <span>+{doc.extractedSkills.length - 5} more</span>}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {doc.extractedSkills && doc.extractedSkills.length > 0 && (
                    <button
                      onClick={() => handleSyncToProfile(doc)}
                      title="Import detected skills to Permanent Profile"
                      className="text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3 py-1.5 rounded-lg flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                      Sync Skills
                    </button>
                  )}

                  <button
                    onClick={() => setPreviewDoc(doc)}
                    className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg"
                    title="View Extracted Text"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDeleteDoc(doc.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete Document"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* View Extracted Text Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-sm">{previewDoc.name}</h3>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg p-1"
              >
                &times;
              </button>
            </div>
            <div className="p-5 overflow-y-auto text-xs text-slate-700 font-mono whitespace-pre-wrap leading-relaxed">
              {previewDoc.extractedText}
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 text-xs font-semibold bg-slate-800 text-white rounded-lg hover:bg-slate-900"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
