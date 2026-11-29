import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set up pdf.js worker using CDN for browser compatibility
if (typeof window !== 'undefined' && 'Worker' in window) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version || '3.11.174'}/pdf.worker.min.js`;
}

export interface ExtractedDocumentData {
  text: string;
  wordCount: number;
  detectedEmails: string[];
  detectedPhones: string[];
  detectedSkills: string[];
  detectedDates: string[];
  detectedDegrees: string[];
  detectedCompanies: string[];
}

export async function parseDocumentFile(file: File): Promise<ExtractedDocumentData> {
  const fileExt = file.name.split('.').pop()?.toLowerCase();
  let rawText = '';

  if (fileExt === 'pdf') {
    rawText = await extractTextFromPdf(file);
  } else if (fileExt === 'docx') {
    rawText = await extractTextFromDocx(file);
  } else if (fileExt === 'txt') {
    rawText = await file.text();
  } else if (['jpg', 'jpeg', 'png'].includes(fileExt || '')) {
    rawText = `[Image Document: ${file.name}]\nFile uploaded successfully. Note: For scanned image certificates or receipts, you can manually verify or type key details into your profile.`;
  } else {
    throw new Error(`Unsupported file format .${fileExt}. Supported formats: PDF, DOCX, TXT, PNG, JPG.`);
  }

  return analyzeExtractedText(rawText);
}

async function extractTextFromPdf(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let fullText = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageItems = textContent.items
        .map((item: any) => item.str || '')
        .join(' ');
      fullText += pageItems + '\n\n';
    }

    return fullText.trim();
  } catch (err: any) {
    console.error('PDF extraction failed:', err);
    throw new Error(`Could not parse PDF: ${err.message || 'Corrupted or protected PDF'}`);
  }
}

async function extractTextFromDocx(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value.trim();
  } catch (err: any) {
    console.error('DOCX extraction failed:', err);
    throw new Error(`Could not parse DOCX: ${err.message || 'Corrupted Word document'}`);
  }
}

export function analyzeExtractedText(rawText: string): ExtractedDocumentData {
  const text = rawText;
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  // Regex extractors
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi;
  const detectedEmails = Array.from(new Set(text.match(emailRegex) || []));

  const phoneRegex = /(\+?\d{1,4}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g;
  const detectedPhones = Array.from(new Set(text.match(phoneRegex) || [])).slice(0, 3);

  const dateRegex = /\b(19\d\d|20\d\d)\b/g;
  const detectedDates = Array.from(new Set(text.match(dateRegex) || [])).slice(0, 10);

  // Common skills dictionary for automated recognition
  const commonSkillDictionary = [
    'Python', 'JavaScript', 'TypeScript', 'React', 'HTML', 'CSS', 'SQL',
    'Excel', 'PowerPoint', 'Microsoft Office', 'Project Management', 'Agile',
    'Scrum', 'Data Analysis', 'Business Analysis', 'Leadership', 'Communication',
    'Customer Service', 'Problem Solving', 'Strategic Planning', 'Operations',
    'Quality Assurance', 'Budgeting', 'Negotiation', 'Research', 'Marketing',
    'Financial Modeling', 'Risk Management', 'Compliance', 'Product Management',
    'Process Improvement', 'Tableau', 'Power BI', 'Google Analytics', 'Git',
    'Reporting', 'Team Leadership', 'Stakeholder Management'
  ];

  const detectedSkills: string[] = [];
  commonSkillDictionary.forEach(skill => {
    const regex = new RegExp(`\\b${skill}\\b`, 'i');
    if (regex.test(text)) {
      detectedSkills.push(skill);
    }
  });

  // Common degrees pattern
  const degreePatterns = [
    /Bachelor of [A-Za-z ]+/gi,
    /B\.Sc\.?[A-Za-z ]*/gi,
    /B\.A\.?[A-Za-z ]*/gi,
    /Master of [A-Za-z ]+/gi,
    /M\.Sc\.?[A-Za-z ]*/gi,
    /Ph\.D\.?[A-Za-z ]*/gi,
    /Diploma in [A-Za-z ]+/gi,
    /Certificate in [A-Za-z ]+/gi
  ];

  const detectedDegrees: string[] = [];
  degreePatterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach(m => {
        const cleaned = m.trim().replace(/[\r\n]+/g, ' ');
        if (cleaned.length < 50 && !detectedDegrees.includes(cleaned)) {
          detectedDegrees.push(cleaned);
        }
      });
    }
  });

  return {
    text,
    wordCount,
    detectedEmails,
    detectedPhones,
    detectedSkills,
    detectedDates,
    detectedDegrees,
    detectedCompanies: []
  };
}
