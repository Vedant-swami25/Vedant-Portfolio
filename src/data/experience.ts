export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'code-club',
    index: '01',
    role: 'Activity Co-Head',
    organization: 'CoDE Club IT & AIML',
    type: 'Leadership',
    period: '01/2026 – Present',
    highlights: [
      'Coordinate technical activities, student engagement initiatives, workshops, and learning programs.',
      'Work with a team to plan and execute events, hackathons, tech talks, and hands-on sessions; collaborate with faculty and student teams.',
    ],
  },
  {
    id: 'legacy-x-hackathon',
    index: '02',
    role: 'Activity Co-Head',
    organization: 'Legacy X Hackathon, CoDE Club',
    type: 'Event Leadership',
    period: '01/2026 – Present',
    highlights: [
      'Handled end-to-end event coordination, including planning, participant management, sponsorship outreach, and on-ground execution.',
      'Managed volunteer activities and logistics to support a smooth hackathon experience.',
    ],
  },
  {
    id: 'drama-competition',
    index: '03',
    role: 'Team Member',
    organization: 'Interdepartmental Drama Competition',
    type: 'Winning Team',
    period: '01/2026 – Present',
    highlights: [
      'Contributed to script development, rehearsals, coordination, and stage execution as part of the winning team.',
    ],
  },
];
