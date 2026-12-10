import { pdf } from '@react-pdf/renderer';
import type { PortfolioData } from '@data/portfolio';
import ResumeDocument from '@/components/Resume/ResumeDocument';
import { buildResumeViewModel } from '@/utils/resumeData';

export async function generateResumePdfBlob(
  portfolio: PortfolioData
): Promise<Blob> {
  const resume = buildResumeViewModel(portfolio);
  return pdf(<ResumeDocument resume={resume} />).toBlob();
}
