export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  highlightMetric?: {
    value: string;
    label: string;
  };
  imageLabel: string;
  imageUrl?: string;
  imageAlt?: string;
  deployed?: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'cropdoctor-ai',
    index: '01',
    title: 'CropDoctor AI',
    subtitle: 'Deep Learning-Based Plant Disease Detection',
    description:
      'Developed a plant disease classification system using EfficientNetV2-S and transfer learning with PyTorch, trained on the PlantVillage dataset (54,305 images across 38 classes) with 99.63% validation accuracy and integrated with a FastAPI backend for image-based disease prediction.',
    features: [
      'EfficientNetV2-S with transfer learning (PyTorch)',
      '54,305 PlantVillage images across 38 classes',
      '99.63% validation accuracy through training & evaluation',
      'FastAPI backend for image-based disease prediction',
    ],
    technologies: ['PyTorch', 'EfficientNetV2-S', 'Transfer Learning', 'FastAPI', 'Computer Vision'],
    highlightMetric: {
      value: '99.63%',
      label: 'Validation Accuracy',
    },
    imageLabel: 'CropDoctor AI — Image Placeholder',
  },
  {
    id: 'paypilot-ai',
    index: '02',
    title: 'PayPilot AI',
    subtitle: 'AI-Powered Payment Assistant',
    description:
      'Built a multi-agent shopping assistant with seven agents using FastAPI, React, and PostgreSQL (hackathon project), enforcing spending limits and human approval before any PayPal (sandbox) payment.',
    features: [
      'Multi-agent shopping assistant with seven agents',
      'FastAPI, React, and PostgreSQL stack',
      'Spending limits before payment execution',
      'Human approval before any PayPal (sandbox) payment',
    ],
    technologies: ['FastAPI', 'React', 'PostgreSQL', 'AI Agents', 'PayPal Sandbox'],
    imageLabel: 'PayPilot AI — Image Placeholder',
    repoUrl: 'https://github.com/Vedant-swami25/PayPilot-AI',
  },
  {
    id: 'edumentor-ai',
    index: '03',
    title: 'EduMentorAI',
    subtitle: 'AI-Powered Education Platform',
    description:
      'Built a personalized tutoring platform with FastAPI, Next.js, and PostgreSQL (pgvector), using document-based RAG with page citations and routing tasks across NVIDIA Nemotron, Mistral, and Groq with retries, timeouts, and fallbacks.',
    features: [
      'Personalized tutoring platform',
      'Document-based RAG with page citations',
      'FastAPI, Next.js, and PostgreSQL (pgvector)',
      'Task routing across NVIDIA Nemotron, Mistral & Groq with retries, timeouts, and fallbacks',
    ],
    technologies: [
      'FastAPI',
      'Next.js',
      'PostgreSQL',
      'pgvector',
      'RAG',
      'NVIDIA Nemotron',
      'Mistral',
      'Groq',
    ],
    imageLabel: 'EduMentorAI — Image Placeholder',
    repoUrl: 'https://github.com/Vedant-swami25/EduMentor-AI',
  },
  {
    id: 'autobuddy',
    index: '04',
    title: 'AutoBuddy',
    subtitle: 'Automotive Service Platform',
    description:
      'Built and deployed a vehicle breakdown assistance platform using Node.js, Express, and MongoDB, featuring garage verification, live tracking, booking management, and an interactive 3D vehicle view.',
    features: [
      'Garage verification',
      'Live tracking',
      'Booking management',
      'Interactive 3D vehicle view',
      'Deployed project',
    ],
    technologies: ['Node.js', 'Express', 'MongoDB', '3D Vehicle View', 'Full-Stack'],
    deployed: true,
    imageLabel: 'AutoBuddy — Image Placeholder',
    repoUrl: 'https://github.com/Vedant-swami25/AutoBuddy',
    liveUrl: 'https://autobuddy-ashy.vercel.app',
  },
];
