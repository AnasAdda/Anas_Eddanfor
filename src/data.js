import { topLevelCount } from './lib/useCertificates.js';

export const profile = {
  name: 'Anas Mokhtar Eddanfor',
  location: 'Misurata, Libya',
  email: 'anas.addanfor@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anas-eddanfor-bb068420b/',
  github: 'https://github.com/AnasAdda',
  cv: 'assets/Anas_Eddanfor_CV.pdf',
  cvAr: 'assets/Anas_Eddanfor_CV_AR.pdf',
  photo: 'assets/profile-2026-10.jpg',
  heroBg: 'assets/hero-bg.jpg',
  status: 'Open to AI, data and automation roles',
  title: 'AI & Data Engineer',
  headline: 'I turn industrial data into early warnings and better decisions.',
  intro:
    'Engineer in machine learning, data and automation. I build models that spot equipment failures before they happen, and I back them with five years of keeping real systems running.',
  roles: ['Machine Learning', 'Data Science', 'Industrial Automation', 'Data Center Virtualization'],
};

// Proof points shown under the hero.
export const stats = [
  { label: 'Shutdowns caught early', value: '48%', unit: '' },
  { label: 'Model accuracy', value: '98.6%', unit: '' },
  { label: 'Years hands-on', value: '5+', unit: '' },
  { label: 'Certifications', value: String(topLevelCount) },
];

export const about = {
  paragraphs: [
    'I help teams get value out of the data their machines already produce. My background is Control & Automation engineering, so I understand sensors, drives and industrial processes, and I add the machine learning and data skills to turn that data into predictions people can act on.',
    'In the Samsung Innovation Campus AI program my team built a pipeline that warns of oil-well pump shutdowns a median of three hours in advance and names the likely cause. Before moving into AI I spent five years in technical support and earned a VMware data center certification, so I build things that work in practice and keep working.',
    'I also completed the Huawei ICT Academy Train-the-Trainer program in AI Fundamentals, so I can explain AI clearly to teams and help them adopt it.',
  ],
  highlights: [
    { value: 'AI', text: 'Samsung Innovation Campus AI program, Huawei HCIA-AI, NVIDIA and EC-Council training' },
    { value: 'TtT', text: 'Huawei ICT Academy Train-the-Trainer, AI Fundamentals' },
    { value: 'DCV', text: 'VMware Certified Technical Associate, Data Center Virtualization' },
    { value: 'PMP', text: 'Instructor-led PMP exam prep course (PMI Authorized Training Partner)' },
  ],
};

// What I offer an employer.
export const services = [
  {
    icon: 'brain', title: 'Predictive maintenance & ML',
    text: 'Models that flag equipment failures early and identify the likely cause, from sensor and SCADA data.',
    points: ['Failure prediction', 'Root-cause classification', 'Model evaluation for rare events'],
  },
  {
    icon: 'chart', title: 'Data analysis & monitoring',
    text: 'Clean, explore and explain operational data, and turn it into dashboards and clear recommendations.',
    points: ['Python, pandas, SQL', 'Clustering & insights', 'Monitoring dashboards'],
  },
  {
    icon: 'server', title: 'Infrastructure & IT',
    text: 'Reliable systems underneath the data: virtualized servers, Linux, networking and day-to-day support.',
    points: ['VMware vSphere', 'Linux & networking', '5 years of user support'],
  },
  {
    icon: 'pen', title: 'AI training & communication',
    text: 'Explain AI to non-specialists and produce clear visual content that gets the message across.',
    points: ['Huawei Train-the-Trainer, AI', 'Workshops & onboarding', 'Adobe Creative Suite'],
  },
];

export const education = {
  degree: 'Electrical & Electronic Engineering, Control & Automation',
  level: 'B.Sc.',
  school: 'Misurata University',
  period: '2025',
  gpa: '3.58 / 4',
  project:
    'Enhancing the Performance of Industrial Robots Powered by Servo Motors Using the CANopen Protocol.',
};

export const experience = [
  {
    role: 'Marketing Team Member', org: 'Libyan Academy for Telecom and Informatics (LATI)', period: '2025 — Present',
    points: [
      "Market the academy's ICT training programs and communicate with prospective trainees.",
      'Produce visual and digital content for campaigns and social media.',
      "Contributed to the academy's online registration platform and media archiving system, making applicant data and media easier to manage.",
    ],
  },
  {
    role: 'Technical Support Officer', org: 'Dalil Shafi Company', period: '2020 — 2025',
    points: [
      'Kept users productive for five years by diagnosing and fixing hardware, software and network issues.',
      'Translated technical problems into clear explanations and fixes for non-technical colleagues.',
    ],
  },
];

export const projects = [
  {
    name: 'Predicting oil-well pump failures', org: 'Samsung Innovation Campus · AI capstone · team "Data Drillers"', url: 'https://github.com/AnasAdda/Data-Drillers',
    problem: 'Electric submersible pumps fail without warning, stopping production.',
    text: 'A two-stage ML pipeline on 4.19M rows of simulated SCADA data from 16 wells: it predicts shutdowns, names the failure mode, and recommends a safe operating frequency per well.',
    metrics: [['48%', 'shutdowns caught early'], ['180 min', 'median warning'], ['68.6%', 'root cause correct']],
    tags: ['Python', 'scikit-learn', 'XGBoost', 'K-Means', 'DBSCAN'],
  },
  {
    name: 'Machine failure classification', org: 'Personal project · Machine learning', url: 'https://github.com/AnasAdda/Predictive-Maintenance-ML',
    problem: 'Maintenance teams need to know not just that a machine will fail, but how.',
    text: 'Classifies failure types from temperature, speed, torque and tool-wear data. Four models compared, with precision and recall checked per class because failures are rare.',
    metrics: [['98.6%', 'test accuracy'], ['10,000', 'records'], ['4', 'models compared']],
    tags: ['Python', 'pandas', 'scikit-learn', 'Random Forest'],
  },
  {
    name: 'Online registration platform', org: 'LATI',
    problem: 'Applicant details arrived scattered and were hard to follow up.',
    text: "Helped deliver the academy's online registration platform, so applicants sign up in one place and staff can follow up quickly.",
  },
  {
    name: 'Media archiving system', org: 'LATI',
    problem: 'Event photos were spread across devices and hard to find.',
    text: "Helped deliver a system that stores and organizes the academy's photos in one place, so teams find and share media faster.",
  },
];

export const skills = [
  { title: 'Machine Learning & AI', icon: 'brain', items: ['Supervised learning', 'Classification', 'Clustering', 'Deep learning', 'Foundation models', 'Multimodal AI agents'] },
  { title: 'Data Science', icon: 'chart', items: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'Matplotlib', 'Feature engineering', 'Model evaluation'] },
  { title: 'Data & Infrastructure', icon: 'server', items: ['SQL', 'PostgreSQL', 'Linux', 'VMware vSphere', 'Data center virtualization', 'Networking'] },
  { title: 'Engineering', icon: 'chip', items: ['Control systems', 'Industrial control systems', 'Servo motors', 'CANopen', 'Embedded systems', 'AutoCAD Electrical'] },
  { title: 'Tools & Automation', icon: 'code', items: ['Jupyter', 'Google Colab', 'Git', 'n8n', 'Workflow automation'] },
  { title: 'Creative', icon: 'pen', items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects'] },
];

export const softSkills = ['Analytical problem solving', 'Teamwork', 'Adaptability', 'Clear communication'];

export const languages = [
  { name: 'Arabic', level: 'Native', pct: 100 },
  { name: 'English', level: 'B2 · CEFR', pct: 70 },
];

export const interests = ['Artificial Intelligence', 'Robotics', 'Football', 'Swimming'];
