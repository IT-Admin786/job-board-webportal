export interface TermsPoint {
  title: string;
  description: string;
}

export interface TermsSection {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
  points?: TermsPoint[];
}

export interface NumberedTermsSection extends TermsSection {
  number: number;
}

export interface TermsQuickSummaryItem {
  label: string;
  description: string;
}
