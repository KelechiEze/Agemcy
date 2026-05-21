export interface OfficeHub {
  city: string;
  countryCode: string;
  timezone: string; // e.g. "Asia/Jakarta"
  label: string; // e.g. "Jakarta, ID"
}

export interface PortfolioWork {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  textColor: string;
  bgColor: string;
  image: string;
  stats: { label: string; value: string }[];
}
