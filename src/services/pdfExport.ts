import html2pdf from 'html2pdf.js';
import type { GeneratedResume } from '../types';

export async function exportResumeToPdf(resume: GeneratedResume, elementId: string = 'resume-preview-document'): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Resume preview element #${elementId} not found`);
  }

  const fileName = `${resume.title.replace(/[^a-zA-Z0-9_-]/g, '_')}_${resume.content.fullName.replace(/\s+/g, '_')}.pdf`;

  // Clone element or configure options for pristine print rendering
  const opt = {
    margin: [10, 10, 10, 10] as [number, number, number, number],
    filename: fileName,
    image: { type: 'jpeg' as const, quality: 0.98 },
    html2canvas: {
      scale: 2.5, // High resolution for crisp, sharp text
      useCORS: true,
      letterRendering: true,
      scrollY: 0,
      scrollX: 0
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait' as const,
      compress: true
    },
    pagebreak: {
      mode: ['avoid-all', 'css', 'legacy']
    }
  };

  try {
    await html2pdf().set(opt).from(element).save();
  } catch (err: any) {
    console.error('PDF generation error:', err);
    // Fallback: window.print if html2pdf encounters DOM issue
    window.print();
  }
}
