import React from 'react';
import type { GeneratedResume } from '../../types';
import { Mail, Phone, MapPin, Globe, CheckCircle2 } from 'lucide-react';

interface TemplateProps {
  resume: GeneratedResume;
}

export const ModernProfessional: React.FC<TemplateProps> = ({ resume }) => {
  const { content } = resume;

  return (
    <div className="bg-white text-slate-800 p-8 sm:p-10 shadow-lg max-w-[210mm] mx-auto min-h-[297mm] font-sans text-[13px] leading-relaxed border border-slate-200 print:shadow-none print:border-none print:p-6">
      {/* Header */}
      <header className="border-b-2 border-blue-900 pb-5 mb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 uppercase">
          {content.fullName}
        </h1>
        <p className="text-blue-800 font-semibold text-base mt-1 tracking-wide">
          {resume.jobTitle}
        </p>

        {/* Contact info row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 mt-3">
          <span className="flex items-center gap-1.5 font-medium text-slate-700">
            <Mail className="w-3.5 h-3.5 text-blue-700" />
            {content.email}
          </span>
          {content.phone && (
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-700" />
              {content.phone}
            </span>
          )}
          {content.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-700" />
              {content.location}
            </span>
          )}
          {content.links?.linkedin && (
            <span className="flex items-center gap-1.5 text-blue-700">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              {content.links.linkedin.replace(/^https?:\/\//, '')}
            </span>
          )}
          {content.links?.portfolio && (
            <span className="flex items-center gap-1.5 text-blue-700">
              <Globe className="w-3.5 h-3.5" />
              {content.links.portfolio.replace(/^https?:\/\//, '')}
            </span>
          )}
        </div>
      </header>

      {/* Main Content Sections */}
      <div className="space-y-5">
        {/* Professional Summary */}
        {content.professionalSummary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Professional Summary
            </h2>
            <p className="text-slate-700 leading-normal text-justify">
              {content.professionalSummary}
            </p>
          </section>
        )}

        {/* Skills by Category */}
        {content.skillsByCategory && content.skillsByCategory.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Core Competencies & Technical Skills
            </h2>
            <div className="space-y-1.5">
              {content.skillsByCategory.map((cat, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-start text-xs">
                  <span className="font-semibold text-slate-900 sm:w-44 shrink-0">
                    {cat.category}:
                  </span>
                  <span className="text-slate-700">
                    {cat.skills.join(' • ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {content.workExperience && content.workExperience.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-2.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Work Experience
            </h2>
            <div className="space-y-4">
              {content.workExperience.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-baseline flex-wrap">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {exp.title}
                      <span className="font-semibold text-blue-800 ml-1.5">— {exp.company}</span>
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate} {exp.location && `| ${exp.location}`}
                    </span>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="pl-0.5">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education (Permanent Anchor: Lagos State University 2015–2019) */}
        {content.education && content.education.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Education & Academic Background
            </h2>
            <div className="space-y-2">
              {content.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline flex-wrap">
                    <h3 className="font-bold text-slate-900 text-sm">
                      {edu.degree} in {edu.fieldOfStudy}
                      <span className="font-semibold text-blue-800 ml-1.5">— {edu.institution}</span>
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  {edu.details && edu.details.length > 0 && (
                    <ul className="list-disc list-outside ml-4 mt-1 text-xs text-slate-600 space-y-0.5">
                      {edu.details.map((d, dIdx) => (
                        <li key={dIdx}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications & Professional Development */}
        {content.certifications && content.certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Certifications & Professional Development
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {content.certifications.map((cert) => (
                <div key={cert.id} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800">{cert.name}</span>
                    <span className="text-slate-500"> — {cert.issuer} ({cert.date})</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Awards & Honors */}
        {content.achievements && content.achievements.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Key Achievements & Awards
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
              {content.achievements.map((ach, aIdx) => (
                <li key={aIdx}>{ach}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Languages */}
        {content.languages && content.languages.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-1 mb-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Languages
            </h2>
            <p className="text-xs text-slate-700">
              {content.languages.map((l) => `${l.language} (${l.proficiency})`).join('  •  ')}
            </p>
          </section>
        )}
      </div>
    </div>
  );
};
