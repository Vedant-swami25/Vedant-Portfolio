export interface SocialLink {
  label: string;
  href: string;
  display: string;
  platform: 'github' | 'linkedin' | 'email';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
}

export interface SecondaryEducationItem {
  level: string;
  board: string;
  location: string;
  detail: string;
}

export const personalInfo = {
  greeting: 'PORTFOLIO // 2026',
  name: 'VEDANT SWAMI',
  displayName: 'Vedant Swami',
  monogram: 'VS',
  role: 'Aspiring AI/ML Engineer',
  identityLine: 'AI/ML ENGINEER · BUILDER · EXPERIMENTER',
  statement: 'I BUILD INTELLIGENCE INTO EXPERIENCES.',
  profileImage: '/assets/images/profile/vedant-profile.png',
  rotatingTitles: [
    'Machine Learning Developer',
    'Generative AI Enthusiast',
    'Deep Learning Explorer',
    'AI Systems Builder',
  ],
  heroDescription:
    'Third-year B.Tech. AI & ML student building AI-powered applications, machine learning models, and LLM-based systems — currently researching Agentic AI architectures.',
  aboutParagraphs: [
    'Third-year B.Tech student specializing in Artificial Intelligence and Machine Learning with hands-on experience developing AI-powered applications, machine learning models, and LLM-based systems.',
    'Skilled in Python, PyTorch, Deep Learning, Computer Vision, Generative AI, and full-stack development. Experienced in building practical AI solutions through projects involving model training, LLM integration, and AI orchestration.',
    'Currently researching Agentic AI architectures and autonomous intelligent systems, with a strong interest in solving real-world problems through emerging AI technologies.',
  ],
  research: 'Research paper on Agentic AI (in progress).',
  education: {
    degree: 'B.Tech. in Artificial Intelligence & Machine Learning',
    institution: "Progressive Education Society's Modern College of Engineering",
    location: 'Pune, Maharashtra',
    duration: '09/2024 – Expected 06/2028',
    cgpa: '7.9 / 10.00',
  } satisfies EducationItem,
  secondaryEducation: [
    {
      level: 'H.S.C.',
      board: 'Maharashtra State Board of Secondary Education',
      location: 'Latur',
      detail: '06/2024',
    },
    {
      level: 'S.S.C.',
      board: 'Maharashtra State Board of Secondary Education',
      location: 'Latur',
      detail: '92.80%',
    },
  ] satisfies SecondaryEducationItem[],
  location: 'Pune, Maharashtra, India',
  phone: '+91-9579278177',
  email: 'vedantswami2006@gmail.com',
  contactRecipientEmail: 'vedantswami2005@gmail.com',
  resumeUrl: '/resume/Vedant_Swami_Resume.pdf',
  focusAreas: [
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'Generative AI',
    'Agentic AI',
    'NLP',
  ],
  coreStrengths: [
    'Communication',
    'Initiative',
    'Leadership',
    'Problem Solving',
    'Team Coordination',
    'Time Management',
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Vedant-swami25',
      display: 'github.com/Vedant-swami25',
      platform: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vedant-swami-a83640328/',
      display: 'linkedin.com/in/vedant-swami-a83640328',
      platform: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:vedantswami2006@gmail.com',
      display: 'vedantswami2006@gmail.com',
      platform: 'email',
    },
  ] satisfies SocialLink[],
};
