export interface CertificateItem {
  id: string;
  category: string;
  categoryAccent: 'primary' | 'secondary' | 'tertiary';
  title: string;
  modalTitle: string;
  issuer: string;
  modalIssuer: string;
  summaryLine: string;
  summaryTone: 'surface' | 'outline';
  summaryMono?: boolean;
  meta: string;
  verify: string;
  badgeText: string;
  badgeMono?: boolean;
  imageUrl: string;
  imageAlt: string;
  pdfUrl?: string;
  pdfFilename?: string;
  pdfRotation?: number;
}

export type SkillCategoryKey = 'all' | 'programming' | 'ai' | 'robotics';

export interface SkillCardItem {
  id: string;
  category: Exclude<SkillCategoryKey, 'all'>;
  title: string;
  icon: string;
  iconColor: 'primary' | 'secondary';
  spanTwoOnLg?: boolean;
  skills: string[];
}

export interface WorkshopItem {
  id: string;
  title: string;
  organizer: string;
  tag?: string;
  tagColor?: 'primary' | 'secondary';
}

export const PORTFOLIO_PROFILE = {
  name: 'Pranav Sreejith P',
  monogram: 'P',
  subtitle: 'Artificial Intelligence & Data Science Undergraduate',
  locationBadge: 'Kerala, India · RSET Kochi · B.Tech AI & DS',
  heroQuote:
    '"Hey, I\'m Pranav. I\'m an Artificial Intelligence and Data Science student passionate about technology, programming and exploring intelligent systems. I enjoy learning new technologies, experimenting with AI tools and developing my technical skills."',
  institutionShort: 'RSET, Kochi',
  institutionFull: 'Rajagiri School of Engineering & Technology (RSET), Kochi',
  degreeYear: 'B.Tech AI & DS · Second Year',
  batchLabel: 'Second Year · Batch 2025–2029',
  focusAreas: 'AI Agents, ML & Robotics',
  academicBatch: '2025–2029 (8 Semesters)',
  email: 'Pranavsreejith12@gmail.com',
  heroMeshUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpIpfW_0wxeHijTlyT6qetNysQNssLDkXd_aMMURpgUSEbsHXHxQPs-QRPsHXOvoX_aTq4t9c4VlbIxh-hmPXNC_9-qiol1Q_JfYOgjtbPJr9DAKFR6rEN8lNOKgcQvqE_ZmCggCCBsQfRMgboIdLTjixQNWlRlPz8BOT3dKo1lM33cl0pvt6cvkssSR9G3n5--KTbiIji3pPlmLPIKVGZs4CBAyZqHnL_nLPm9J1dpSiZehBnN6foF70',
  avatarUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9BScxTdTC9t9jW8bmP3CUPq02w7GwY8WU4vX5JaJiQ0CKFbiCeRFZiLptKq5qTjSxjh9xMIGiRltir9hp1ijgX1yrUOwQh31i0CH5QZj9yb62o3nsh_kWq-mlYT8_KUobSdLXgFpShFqanmJQSJPEmh-FcXccFGU8O2BJmlHQ8rnzVUBNkMyA5m2DVv0C5b1uqW24z8N3tNmrfhY1BEu_HyDLAyEK1OrH4eTrU0nNlY8J_8Je',
  socials: [
    {
      label: 'LinkedIn',
      shortLabel: 'LinkedIn',
      href: 'https://www.linkedin.com/in/pranav0012/',
      icon: 'work',
    },
    {
      label: 'X (Twitter)',
      shortLabel: 'X',
      href: 'https://x.com/Vencen0202',
      icon: 'alternate_email',
    },
    {
      label: 'Instagram',
      shortLabel: 'Instagram',
      href: 'https://www.instagram.com/itzpranav_/',
      icon: 'photo_camera',
    },
  ],
};

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#workshops', label: 'Workshops' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const CURRENTLY_EXPLORING = [
  {
    icon: 'precision_manufacturing',
    color: 'primary' as const,
    text: 'Robotics and embedded systems.',
  },
  {
    icon: 'smart_toy',
    color: 'secondary' as const,
    text: 'AI and intelligent agents.',
  },
  {
    icon: 'bolt',
    color: 'primary' as const,
    text: 'Automation and emerging technologies.',
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'rset',
    period: '2025–2029 · Second Year',
    periodColor: 'primary' as const,
    institution: 'Rajagiri School of Engineering & Technology',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    location: 'Kochi, Kerala · 8-Semester Program',
    tabular: true,
  },
  {
    id: 'mes',
    period: 'Secondary & Senior Secondary',
    periodColor: 'secondary' as const,
    institution: 'MES Central School, Kozhikode',
    degree: 'Completed Class 10 and Class 12.',
    location: 'Kozhikode, Kerala',
    tabular: false,
  },
];

export const SKILL_FILTERS: { key: SkillCategoryKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'programming', label: 'Programming' },
  { key: 'ai', label: 'AI & Tech' },
  { key: 'robotics', label: 'Robotics' },
];

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'programming',
    category: 'programming',
    title: 'Programming',
    icon: 'code',
    iconColor: 'primary',
    skills: ['C', 'Python', 'Java'],
  },
  {
    id: 'ai-emerging',
    category: 'ai',
    title: 'AI & Emerging Technologies',
    icon: 'psychology',
    iconColor: 'secondary',
    skills: ['Machine Learning fundamentals', 'Generative AI', 'AI Agents'],
  },
  {
    id: 'robotics',
    category: 'robotics',
    title: 'Robotics',
    icon: 'memory',
    iconColor: 'primary',
    skills: ['Basics of Robotics', 'Arduino', 'Raspberry Pi'],
  },
  {
    id: 'web-dev',
    category: 'programming',
    title: 'Web Development',
    icon: 'language',
    iconColor: 'primary',
    skills: ['HTML'],
  },
  {
    id: 'other-interests',
    category: 'ai',
    title: 'Other Interests',
    icon: 'shield',
    iconColor: 'secondary',
    spanTwoOnLg: true,
    skills: ['Cybersecurity', 'Automation', 'Problem solving'],
  },
];

export const ACHIEVEMENT_CTF: CertificateItem = {
  id: 'switf-ctf',
  category: '3rd Prize · Cybersecurity',
  categoryAccent: 'tertiary',
  title: 'SWITF Capture the Flag (CTF) – 3rd Prize',
  modalTitle: 'SWI{F}TF – A Capture The Flag Challenge (3rd Place)',
  issuer: 'Department of Information Technology, RSET (Autonomous)',
  modalIssuer: 'Department of Information Technology, RSET (Autonomous)',
  summaryLine: 'Secured Third Place on 13th March 2026',
  summaryTone: 'surface',
  meta: 'Secured Third Place on 13th March 2026',
  verify: 'Achievement certificate verified via uploaded RSET IT Department document',
  badgeText: '13 March 2026',
  imageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBM8vI2C__wUQzu_HMg_2ZsC4oTedWtVVhrudm_dtxnEMBbxd83LF0V8QirzkoK0narCuhjHLQcReCqwaM22plqG7koq0E7or6egXWA9AZyv-6usf1OJXEw_lx7ADAyUQszS8ipbY-SEz3wpK2MEb8iQDt8TJULEdSSDkiH63F1TkWPMwMixkKTQkU2X9qKUvIKxF3DXJnV2C38SPg95r7JSWmVnAfL2A32uevMQOXzzK2eBzEaKE4L5fohXNHYjw',
  imageAlt: 'SWI{F}TF Capture The Flag 3rd Place certificate preview',
};

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'nptel-ml',
    category: 'Elite Certification',
    categoryAccent: 'primary',
    title: 'Introduction to Machine Learning',
    modalTitle: 'Introduction to Machine Learning',
    issuer: 'NPTEL – IIT Kharagpur · SWAYAM',
    modalIssuer: 'NPTEL – IIT Kharagpur (SWAYAM)',
    summaryLine: 'Jul–Sep 2026 (8-week) · Score: 79%',
    summaryTone: 'surface',
    summaryMono: true,
    meta: 'Jul–Sep 2026 (8-week course) · Consolidated Score: 79% · Elite Certification',
    verify: 'Roll No: NPTEL26CS119S155300625',
    badgeText: 'NPTEL26CS119',
    badgeMono: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBoI-htHCaYt4a0iDudbIYw-VouWcrG3W-q4d9be5KDssmKWMx2N0wr7Sl-G9alB8ySdIRO0hHnRpJliyu7LZZm8y_apUjdOOj45FKJ92qR8-tcbJXvsXixb8cv3TOPTk4cyDgLeumxXYmEzZ4Mxh9ukgnyQ5P7OQf7U3Aj1nycJ5B4OONB7Z-2P2K18biOCn6-vA3Jw4FwV0TEZDw_V3VQ-qFgCFUEDa7dInEZLs_h8RzJIp1Cyg',
    imageAlt: 'NPTEL Introduction to Machine Learning certificate',
    pdfUrl: '/assets/aistudio/NOC26CS119S155300625_9698a274.pdf',
    pdfFilename: 'NPTEL_Introduction_to_Machine_Learning.pdf',
  },
  {
    id: 'kerala-cyber',
    category: 'Cybersecurity',
    categoryAccent: 'secondary',
    title: 'Kerala Cyber Security First Responder Certification',
    modalTitle: 'Kerala Cyber Security First Responder Certification',
    issuer: 'Kerala Police (Cyber Operations & Cyber Division) · C.L.I.C.K.',
    modalIssuer: 'Kerala Police (Cyber Operations & Cyber Division) · C.L.I.C.K.',
    summaryLine: 'Cyber First Responder Awareness Programme & Cyber Safety Pledge.',
    summaryTone: 'outline',
    meta: 'Community Led Initiative for Cyber Resilient Keralam · Cyber First Responder Awareness Programme',
    verify: 'Signed by ADGP Cyber Operations & DGP State Police Chief, Kerala Police',
    badgeText: 'Attached',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBu9JfnJlodht5S3RPuJ_ovWHTdmWkOn8a2ZgxhE0LiFQH0pWPuDzpv-Ia58pZtz1YHnfqPhkmOjHpJbL0tziT2yA0cFAhzSPg3BZ-5vntzOVGGeWqBrr54C-FRvGmKQhI2Ww6ExWCc5xEZHpy6H3JS2E_5-9AFq3vi4prtmEZjdxzEpA-OQHHEeDSwLXZWHtRH-paXiD3Vg9DvsxLceao8wWy-Wa4SbD0CLOtUoEXqBTNKgSc5S8DfAA_lvTUz5Egk6aSg',
    imageAlt: 'Kerala Police Cyber First Responder certificate',
    pdfUrl: '/assets/aistudio/Cyber_First_Responder_4f6c21a7.pdf',
    pdfFilename: 'Kerala_Cyber_First_Responder_Certificate.pdf',
  },
  {
    id: 'ieee-english',
    category: 'Communication',
    categoryAccent: 'primary',
    title: 'English for Engineers',
    modalTitle: 'IEEE English for Technical Professionals',
    issuer: 'IEEE Educational Activities',
    modalIssuer: 'IEEE Educational Activities',
    summaryLine: 'IEEE English for Technical Professionals · 18 Dec 2025',
    summaryTone: 'outline',
    summaryMono: true,
    meta: 'Certificate of Completion · 18 December 2025',
    verify: 'Signed by Timothy Kurzweg, Vice President, IEEE Educational Activities',
    badgeText: 'Attached',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD1zKoiVfU5aH-ouNGZSQvy543uIiBBEm2oh6CEJ4tyqgu9uGCklewTYO2rWNGA4VXimLNefV__iNFctupJlp-1rJOGP7UrRG6zi_ifvG2H-bUElUKQ-BPtQctXN_GGr_ulmriIRolcfKFYYRdVU9BcUrjyGrFV8rl1jA-bGvdUnNxhv6e7qkldy046B949W-20b4-VcRi6-_1JJoFnAYNiIxp5RnWDeXoADavj8VGFPYFP5aSWtK1DWKRt',
    imageAlt: 'IEEE English for Technical Professionals certificate',
    pdfUrl: '/assets/aistudio/Meridian_Global_2010.1_bf6003f0.pdf',
    pdfFilename: 'IEEE_English_for_Technical_Professionals.pdf',
  },
  {
    id: 'time-management',
    category: 'Productivity',
    categoryAccent: 'primary',
    title: 'Time Management',
    modalTitle: 'Time Management: Maximizing Productivity',
    issuer: 'Tech Mahindra Foundation · atingi',
    modalIssuer: 'Tech Mahindra Foundation · atingi e-Learning platform',
    summaryLine: '10 September 2026',
    summaryTone: 'outline',
    summaryMono: true,
    meta: 'Certificate of Completion · 10 September 2026',
    verify: 'Certificate attached (QR code included on document)',
    badgeText: 'Attached',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDC7KI-iBrP34HoqYiWVQjZBVmcIfFsyYk10MzMyR8Al1ihhijtPue6njIgT-nwRQpL6vPOsYPPQ6A7T8FPkt_nmao9Qx8KR0yCDd8ozz1RMAf1q9mNVe6FBSxv1ih536XQdY4BCwumBKsafDMcS343MdGD4NxGeO8dz3VNWFk4E-v77Q2MTutNmRIfNb_MsUtfZJZnJtqES6UqbUgQtpD2tLqEsumSoa3Ya-LWgt8i_05QRFQj-EnjdljL9pNc',
    imageAlt: 'Tech Mahindra Foundation Time Management certificate',
    pdfUrl: '/assets/aistudio/U2508070_1285445628_f20c8418.pdf',
    pdfFilename: 'Time_Management_Maximizing_Productivity.pdf',
  },
  {
    id: 'ieee-java',
    category: 'Programming',
    categoryAccent: 'primary',
    title: 'Introduction to Java',
    modalTitle: 'Introduction to Java',
    issuer: 'IEEE SB CE Kallooppara · IEEE Computer Society',
    modalIssuer: 'IEEE SB CE Kallooppara in association with IEEE Computer Society',
    summaryLine: '15–21 June 2026',
    summaryTone: 'outline',
    summaryMono: true,
    meta: 'Program held 15th June 2026 to 21st June 2026',
    verify: 'Certificate of Participation · College of Engineering Kallooppara',
    badgeText: 'Attached',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAaEq7cteSLbFjFVUcYSr0VRzgJnt4vEUm_m6-nKg7n-dSYtlY0-bzg71Nepqag1Trib3-KVn8qukMjcL8OZKtj-cXe4ks1mo6fKPQGiWgmiXxskknUVZt2OQEOzRyhNzuk1UaEqQdBSoawZuGZVXWdRnTZvSNZo_FTdWyMjSeWZgl1IKr7bs2T92QcwuAPIDCN_m14v8deBmeHJfclm0grYZ3gw8L_S2d5xrVohuwSKJzz1YsW0Ao',
    imageAlt: 'IEEE SB CE Kallooppara Introduction to Java certificate',
    pdfUrl: '/assets/aistudio/gs_aedb0659.pdf',
    pdfFilename: 'IEEE_Introduction_to_Java.pdf',
    pdfRotation: 90,
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: 'nit-genai',
    title: 'Generative AI Workshop',
    organizer: 'NIT Calicut',
    tag: '3 days',
    tagColor: 'primary',
  },
  {
    id: 'rset-agents',
    title: 'Deep Dive into Agents and Its Components',
    organizer: 'RSET',
    tag: 'AI Agents',
    tagColor: 'secondary',
  },
  {
    id: 'confluence-3',
    title: 'CONFLUENCE 3.0 – India Impact of AI',
    organizer: 'Technical Summit',
  },
  {
    id: 'confluence-2',
    title: 'CONFLUENCE 2.0',
    organizer: 'RSET',
  },
];

export const WEB3_COMMUNITIES = ['Plena Finance', 'SorcerersAI', 'papaya_meta', 'Forcefi'];

export const CV_SUMMARY_TEXT = [
  'Pranav Sreejith P | Kerala, India | Pranavsreejith12@gmail.com',
  'B.Tech Artificial Intelligence & Data Science — RSET Kochi (2025–2029)',
  'Achievement: SWITF CTF – 3rd Prize (RSET IT Dept, 13 Mar 2026)',
  'Skills: C, Python, Java, HTML, ML fundamentals, Generative AI, AI Agents, Robotics, Arduino, Raspberry Pi, Cybersecurity',
  'Certifications: NPTEL Intro to ML (79%, Elite), Kerala Cyber Security First Responder, IEEE English for Engineers, Tech Mahindra Time Management, IEEE/CoE Kallooppara Intro to Java',
  'Workshops: NIT Calicut GenAI Workshop (3 days), RSET Agents Deep Dive, CONFLUENCE 2.0 & 3.0',
].join('\n');
