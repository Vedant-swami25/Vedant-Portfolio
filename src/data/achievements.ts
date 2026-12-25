export interface AchievementItem {
  id: string;
  index: string;
  status: string;
  title: string;
  description: string;
  icon: 'award' | 'trophy' | 'cpu' | 'code';
}

export const achievements: AchievementItem[] = [
  {
    id: 'adobe-hackathon',
    index: '01',
    status: 'Shortlisted',
    title: 'Adobe Hackathon',
    description: 'Shortlisted for the Adobe Hackathon.',
    icon: 'trophy',
  },
  {
    id: 'iit-kgp-hackathon',
    index: '02',
    status: 'Shortlisted',
    title: 'IIT Kharagpur Hackathon',
    description: 'Shortlisted for the IIT Kharagpur Hackathon.',
    icon: 'award',
  },
  {
    id: 'amazon-ml-challenge',
    index: '03',
    status: 'Participant',
    title: 'Amazon ML Challenge',
    description: 'Participated in the Amazon ML Challenge.',
    icon: 'cpu',
  },
  {
    id: 'unstop-devpost-hackathons',
    index: '04',
    status: 'Participant',
    title: 'Unstop & Devpost Hackathons',
    description: 'Participation in multiple Unstop and Devpost hackathons.',
    icon: 'code',
  },
];
