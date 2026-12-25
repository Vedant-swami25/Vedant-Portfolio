export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  type: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'code-club',
    index: '01',
    role: 'Activity Co-Head',
    organization: 'CoDE Club IT & AIML',
    type: 'Leadership',
    highlights: [
      'Technical activities and student engagement',
      'Workshops, hackathons and tech talks',
      'Coordination with faculty and students',
    ],
  },
  {
    id: 'legacy-x-hackathon',
    index: '02',
    role: 'Activity Co-Head',
    organization: 'Legacy X Hackathon',
    type: 'Event Leadership',
    highlights: [
      'Event planning and coordination',
      'Participant management',
      'Sponsorship outreach',
      'Volunteer and logistics management',
    ],
  },
];
