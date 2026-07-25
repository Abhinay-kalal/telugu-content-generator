import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';
import { GeneratedOutput } from '../types/copilot';

// Copy content to clipboard and trigger confetti
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    
    // Launch celebratory particle confetti
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#7C3AED', '#A855F7', '#10B981', '#FFFFFF'],
    });
    
    return true;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
}

// Download content as TXT file
export function downloadAsTxt(output: GeneratedOutput) {
  const fileContent = `====================================================
TELUGU AI CONTENT COPILOT - GENERATED OUTPUT
====================================================
Title: ${output.title}
Category: ${output.category.toUpperCase()} | Platform: ${output.platform} | Language: ${output.language.toUpperCase()}
Generated Date: ${output.createdAt}
====================================================

${output.content}

----------------------------------------------------
CALL TO ACTION (CTA):
${output.callToAction}

----------------------------------------------------
HASHTAGS:
${output.hashtags.join(' ')}

----------------------------------------------------
SEO KEYWORDS:
${output.seoKeywords.join(', ')}

----------------------------------------------------
SUGGESTED AI IMAGE PROMPT:
${output.imagePrompt}

${output.translation ? `----------------------------------------------------
ENGLISH TRANSLATION / SUMMARY:
${output.translation}` : ''}
====================================================
Powered by Telugu AI Content Copilot
`;

  const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${output.title.replace(/[^a-zA-Z0-9\u0C00-\u0C7F]/g, '_')}_Copilot.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Download output as PDF document
export function downloadAsPdf(output: GeneratedOutput) {
  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;

    // Header background bar
    doc.setFillColor(124, 58, 237); // #7C3AED Primary Purple
    doc.rect(0, 0, pageWidth, 15, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('TELUGU AI CONTENT COPILOT', 14, 10);

    yPos = 28;
    doc.setTextColor(17, 24, 39); // Dark header text
    doc.setFontSize(16);
    
    // Sanitize title for standard PDF fonts if needed
    const safeTitle = output.title.length > 50 ? output.title.substring(0, 50) + '...' : output.title;
    doc.text(safeTitle, 14, yPos);

    yPos += 10;
    doc.setFontSize(10);
    doc.setTextColor(107, 114, 128);
    doc.text(`Category: ${output.category} | Platform: ${output.platform} | Language: ${output.language}`, 14, yPos);

    yPos += 12;
    doc.setLineWidth(0.5);
    doc.setDrawColor(226, 232, 240);
    doc.line(14, yPos, pageWidth - 14, yPos);

    yPos += 10;
    doc.setFontSize(11);
    doc.setTextColor(31, 41, 55);

    // Split text for multi-line PDF wrapping
    const textLines = doc.splitTextToSize(output.content, pageWidth - 28);
    doc.text(textLines, 14, yPos);
    yPos += textLines.length * 6 + 10;

    // Call to Action Section
    if (output.callToAction && yPos < 250) {
      doc.setFontSize(11);
      doc.setTextColor(124, 58, 237);
      doc.text('Call to Action:', 14, yPos);
      yPos += 6;
      doc.setTextColor(55, 65, 81);
      doc.setFontSize(10);
      const ctaLines = doc.splitTextToSize(output.callToAction, pageWidth - 28);
      doc.text(ctaLines, 14, yPos);
      yPos += ctaLines.length * 5 + 8;
    }

    // Hashtags Section
    if (output.hashtags && output.hashtags.length > 0 && yPos < 255) {
      doc.setFontSize(10);
      doc.setTextColor(16, 185, 129); // Accent Emerald
      const tagsText = output.hashtags.join(' ');
      const tagLines = doc.splitTextToSize(`Hashtags: ${tagsText}`, pageWidth - 28);
      doc.text(tagLines, 14, yPos);
      yPos += tagLines.length * 5 + 8;
    }

    // Footer page number
    doc.setFontSize(9);
    doc.setTextColor(156, 163, 175);
    doc.text('Generated with Telugu AI Content Copilot - Next-Gen AI Suite', 14, 285);

    doc.save(`${safeTitle.replace(/[^a-zA-Z0-9]/g, '_')}_Copilot.pdf`);
  } catch (err) {
    console.error('PDF export failed, falling back to TXT download:', err);
    downloadAsTxt(output);
  }
}

// Share API helper
export async function shareContent(output: GeneratedOutput): Promise<boolean> {
  if (navigator.share) {
    try {
      await navigator.share({
        title: output.title,
        text: `${output.title}\n\n${output.content}\n\n${output.hashtags.join(' ')}`,
        url: window.location.href,
      });
      return true;
    } catch (e) {
      console.warn('Share cancelled or failed', e);
    }
  }
  return copyToClipboard(`${output.title}\n\n${output.content}`);
}
