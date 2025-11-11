export const PERSONAL_DETAILS = {
  name: 'Naveen Reddy',
  role: 'Cybersecurity Engineer | Cloud | Technical Writing',
  email: 'naveenreddy85828@gmail.com',
  github: 'https://github.com/naveenreddy05',
  linkedin: 'https://www.linkedin.com/in/naveen-reddy-83b5ba247/',
  resume: 'https://drive.google.com/file/d/1Bt7dg95u6FUhu9Ol1-VZ2G5-PECN7AJV/view?usp=drivesdk',
};

export const HERO_SECTION = {
  headline:
    'I design, secure, and explain technology —\nfrom cloud infrastructure to detection engineering.',
  subText: 'Cybersecurity • Cloud • Technical Writing',
};

export const ABOUT_SECTION = {
  paragraph:
    'I’m a Cybersecurity Engineer passionate about cloud security, detection engineering, and technical writing. I focus on simplifying complex architectures and security workflows through clear, structured documentation that bridges developers and defense teams.',
};

export const WORK_EXPERIENCE = [
  {
    company: 'Opsolute',
    role: 'Technical Writer Intern',
    duration: '2025 – Present',
    tasks: [
      'Authored cybersecurity and cloud-oriented documentation.',
      'Produced developer guides and tool documentation ensuring clarity and consistency.',
    ],
  },
  {
    company: 'CyberWarFare Labs',
    role: 'Cyber Security Intern',
    duration: '2025',
    tasks: [
      'Implemented SIEM log pipelines (ELK, Filebeat).',
      'Performed blue-team analysis and cloud-based threat detection.',
    ],
  },
  {
    company: 'IIIT Kottayam',
    role: 'Digital Forensics Intern',
    duration: 'Apr–May 2025',
    tasks: [
      'Built blockchain-enabled VANET authentication protocol (37 % lower latency).',
      'Executed NS2 simulations and validated performance metrics.',
    ],
  },
];

export const TECHNICAL_WRITINGS = [
  { title: 'Investigating automated IAM enumeration activities', description: 'Exploring methods to detect and respond to automated IAM reconnaissance in cloud environments.' },
  { title: 'IAM abuse to SSM parameter access via Lambda', description: 'A deep dive into a specific attack path involving IAM, Lambda, and SSM parameter store.' },
  { title: 'Implementing logging and monitoring solutions – GCP', description: 'A guide to setting up robust logging and monitoring in Google Cloud Platform.' },
  { title: 'SNS escalation hunt', description: 'Techniques for hunting threat actors who abuse AWS Simple Notification Service for privilege escalation.' },
  { title: 'Ebook Author – Cravexa (published on Amazon Kindle)', description: 'Authored an ebook on advanced cloud security topics.' },
  { title: 'Cloud cost allocation methods', description: 'Comparing different strategies for allocating cloud costs across teams and projects.' },
  { title: 'S3 cost optimisation', description: 'Practical tips and techniques for reducing storage costs in AWS S3.' },
  { title: 'Forecasting cloud costs', description: 'How to build models for forecasting future cloud expenditure.' },
  { title: 'Immediate cost savings', description: 'Quick wins and immediate actions to reduce cloud bills.' },
  { title: 'Top-down vs bottom-up cloud costing', description: 'An analysis of two major approaches to cloud financial management.' },
  { title: 'Unit cost consideration', description: 'The importance of unit economics in understanding and optimizing cloud spend.' },
  { title: 'EKS cost optimisation', description: 'Strategies for managing and optimizing costs for containerized workloads on Amazon EKS.' },
];

export const FEATURED_PROJECTS = [
  {
    title: 'VANET Authentication Protocol Simulation',
    description:
      'A simulation of a secure vehicular ad-hoc network (VANET) authentication protocol using NS2, Elliptic Curve Cryptography (ECC), and Blockchain for enhanced security and performance.',
  },
  {
    title: 'ELK SIEM Dashboard',
    description:
      'Developed a multi-cloud security information and event management (SIEM) dashboard using the ELK stack (Elasticsearch, Logstash, Kibana) for centralized log visibility and automated alerting.',
  },
  {
    title: 'Cloud Log Ingestion Pipeline',
    description:
      'An automated pipeline for ingesting, parsing, and normalizing logs from AWS, Azure, and GCP into a centralized security data lake for threat analysis and compliance.',
  },
  {
    title: 'Third-Party Risk Management Framework',
    description:
      'Designed and implemented a framework for assessing and scoring the security posture of third-party vendors, helping to manage supply chain risk.',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Hack for Hire Hackathon (PESIT, 2024)',
    description: 'Won an internship offer for developing an innovative IoT automation prototype.',
  },
  {
    title: 'Smart India Hackathon (IIT Jammu, 2024)',
    description: 'Achieved 2nd place for creating a high-performance PDF fuzzing harness project to find security vulnerabilities.',
  },
];

export const EDUCATION = {
  degree: 'B.E. in Cyber Security (8th Semester)',
  institution: 'Cambridge Institute of Technology, Bengaluru',
  duration: '2022 – 2026',
  cgpa: '8.0 / 10',
};

export const CONTACT_SECTION = {
  text: 'Open to collaboration on cybersecurity documentation, detection engineering, and cloud security research. Feel free to reach out!',
};
