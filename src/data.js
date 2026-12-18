import { topLevelCount } from './lib/useCertificates.js';

export const profile = {
  name: 'Anas Mokhtar Eddanfor',
  location: 'Misurata, Libya',
  email: 'anas.addanfor@gmail.com',
  linkedin: 'https://www.linkedin.com/in/anas-eddanfor-bb068420b/',
  github: 'https://github.com/AnasAdda',
  cv: 'assets/Anas_Eddanfor_CV.pdf',
  photo: 'assets/profile-2026-10.jpg',
  heroBg: 'assets/hero-bg.jpg',
  headline: 'AI & Data · Control & Automation Engineer',
  roles: ['AI & Machine Learning', 'Data Science', 'Control & Automation'],
  intro:
    'Control & Automation engineer focused on AI and data. I build machine learning models that predict industrial failures, with a background in data centers, technical support and digital content.',
};

export const about = {
  paragraphs: [
    "I'm a Control & Automation engineering graduate from Misurata University (GPA 3.58/4) who now works at the meeting point of engineering, AI and data.",
    'In the Samsung Innovation Campus AI capstone, my team built a machine learning pipeline that warns of oil-well pump shutdowns hours before they happen. I have trained in machine learning, deep learning and multimodal AI agents with Huawei, NVIDIA and EC-Council, and completed the Huawei ICT Academy Train-the-Trainer program in AI Fundamentals.',
    'Before that I spent five years in hands-on technical support and earned a VMware data center virtualization certification, so I care about systems that are reliable in practice, not just on paper.',
  ],
  highlights: [
    { value: 'SIC', text: 'Samsung Innovation Campus AI course graduate, 2026' },
    { value: 'TtT', text: 'Huawei ICT Academy Train-the-Trainer, AI Fundamentals, 2026' },
    { value: 'HCIA-AI', text: 'Huawei AI training: ML, deep learning and foundation models' },
    { value: 'VCTA', text: 'VMware Certified Technical Associate, Data Center Virtualization' },
  ],
};

export const stats = [
  { label: 'Experience', value: '5+', unit: 'yrs' },
  { label: 'GPA', value: '3.58', unit: '/4' },
  { label: 'Certificates', value: String(topLevelCount) },
  { label: 'Languages', value: 'AR · EN' },
];

export const education = {
  degree: 'Electrical & Electronic Engineering, Control & Automation',
  level: 'B.Sc.',
  school: 'Misurata University',
  period: 'Fall 2024–2025',
  gpa: '3.58 / 4',
  project:
    'Enhancing the Performance of Industrial Robots Powered by Servo Motors Using the CANopen Protocol.',
};

export const experience = [
  {
    role: 'Marketing Team Member', org: 'Libyan Academy for Telecom and Informatics (LATI)', period: '2025 — Present',
    points: [
      "Promote the academy's ICT training programs and communicate with prospective trainees.",
      'Create visual and digital marketing content for campaigns and social media.',
      "Contributed to the academy's online registration platform and media archiving system.",
    ],
  },
  {
    role: 'Technical Support Officer', org: 'Dalil Shafi Company', period: '2020 — 2025',
    points: [
      'Provided day-to-day technical support for five years, diagnosing and resolving hardware, software and network issues.',
      'Explained technical problems and solutions clearly to non-technical colleagues.',
    ],
  },
];

export const projects = [
  {
    name: 'ESP failure prediction', org: 'Samsung Innovation Campus · AI capstone', url: 'https://github.com/AnasAdda/Data-Drillers',
    text: 'Team "Data Drillers": a two-stage ML pipeline on 4.19M rows of simulated SCADA data from 16 oil-well pumps. It predicts pump shutdowns, then names the failure mode, and recommends a safe operating frequency per well.',
    metrics: [['48%', 'shutdowns caught early'], ['180 min', 'median warning'], ['68.6%', 'root cause correct']],
    tags: ['Python', 'scikit-learn', 'XGBoost', 'K-Means', 'DBSCAN'],
  },
  {
    name: 'Machine predictive maintenance', org: 'Personal project · Machine learning', url: 'https://github.com/AnasAdda/Predictive-Maintenance-ML',
    text: 'Classifies machine failure types from operating data such as temperature, speed, torque and tool wear. Four models compared, with per-class precision and recall checked because failures are rare.',
    metrics: [['98.6%', 'test accuracy'], ['10,000', 'records'], ['4', 'models compared']],
    tags: ['Python', 'pandas', 'scikit-learn', 'Random Forest'],
  },
  {
    name: 'Online registration platform', org: 'LATI',
    text: 'Lets individuals register for the academy\'s training programs online, making it easier to collect applicant information and follow up with registrants.',
  },
  {
    name: 'Media archiving system', org: 'LATI',
    text: "Stores and organizes the academy's photos in one place, so media is easier to find and share and teams communicate better.",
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
