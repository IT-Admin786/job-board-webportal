export interface CompanySummary {
  id: string;
  name: string;
  logoUrl?: string;
  industry: string;
  location: string;
  /** Employer size band, e.g. "201–500". Refers to the hiring organization. */
  sizeLabel?: string;
}

export interface CompanyValueCard {
  title: string;
  description: string;
}

export interface CompanyDetailRow {
  label: string;
  value: string;
}

export interface CompanyOffice {
  id: string;
  name: string;
  addressLines: string[];
  /** Relative coordinates (0–1) for the office MapPlaceholder marker. */
  mapX?: number;
  mapY?: number;
}

export interface CompanyProfile extends CompanySummary {
  tagline?: string;
  isVerifiedEmployer?: boolean;
  foundedYear?: number;
  websiteUrl?: string;
  websiteLabel?: string;
  coverImageUrl?: string;
  openJobCount: number;
  nearbyJobCount?: number;
  /** Multi-paragraph "About" copy. */
  about: string;
  mission?: string;
  values: CompanyValueCard[];
  culture: string;
  benefits: string[];
  detailRows: CompanyDetailRow[];
  offices: CompanyOffice[];
}
