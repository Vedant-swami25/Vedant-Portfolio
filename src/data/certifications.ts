export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  period: string;
  imageUrl: string;
  imageAlt: string;
  width: number;
  height: number;
}

export const certifications: CertificationItem[] = [
  {
    id: 'go-beyond-numbers',
    index: '01',
    title: 'Go Beyond the Numbers: Translate Data into Insights',
    issuer: 'Google / Coursera',
    period: '07/2026 – 08/2026',
    imageUrl: '/assets/images/certifications/google-data-insights.webp',
    imageAlt:
      'Go Beyond the Numbers: Translate Data into Insights certificate awarded to Vedant Swami by Google and Coursera',
    width: 881,
    height: 682,
  },
  {
    id: 'foundations-data-science',
    index: '02',
    title: 'Foundations of Data Science',
    issuer: 'Google / Coursera',
    period: '07/2026 – 08/2026',
    imageUrl: '/assets/images/certifications/google-foundations-data-science.webp',
    imageAlt:
      'Foundations of Data Science certificate awarded to Vedant Swami by Google and Coursera',
    width: 886,
    height: 682,
  },
  {
    id: 'google-ai-professional',
    index: '03',
    title: 'Google AI Professional Certificate',
    issuer: 'Google / Coursera',
    period: '07/2026 – 08/2026',
    imageUrl: '/assets/images/certifications/google-ai-professional.webp',
    imageAlt:
      'Google AI Professional Certificate awarded to Vedant Swami by Google and Coursera',
    width: 946,
    height: 731,
  },
];
