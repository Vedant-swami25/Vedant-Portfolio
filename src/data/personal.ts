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
    "I'm a third-year B.Tech student specializing in Artificial Intelligence and Machine Learning, passionate about building intelligent applications and exploring emerging AI technologies.",
  aboutParagraphs: [
    "I'm Vedant Swami, a third-year B.Tech student specializing in Artificial Intelligence and Machine Learning at Progressive Education Society's Modern College of Engineering, Pune.",
    "I'm interested in Machine Learning, Deep Learning, Computer Vision, Generative AI and LLM-powered applications.",
    'I enjoy transforming ideas into practical applications through experimentation, model development and full-stack engineering.',
  ],
  education: {
    degree: 'B.Tech – Artificial Intelligence & Machine Learning',
    institution: "Progressive Education Society's Modern College of Engineering",
    location: 'Pune, Maharashtra',
    duration: '2024 – 2028',
    cgpa: '7.9/10',
  } satisfies EducationItem,
  location: 'Pune, Maharashtra, India',
  email: 'vedantswami2006@gmail.com',
  resumeUrl: '/resume/Vedant_Swami_Resume.pdf',
  focusAreas: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI', 'LLMs'],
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
