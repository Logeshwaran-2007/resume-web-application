/**
 * Centralized portfolio configuration.
 * Update personal details, links, images, skills, projects, and achievements here.
 */

export const portfolioData = {
  personal: {
    name: 'Aarav Krishnan',
    initials: 'AK',
    title: 'Computer Science and Business Systems Student',
    tagline: 'Building software systems where engineering precision meets real-world impact.',
    heroIntro:
      'Passionate about full-stack software development, algorithmic problem-solving, and embedded IoT engineering. Bridging core computer science fundamentals with business-aligned product thinking.',
    location: 'Madurai, Tamil Nadu, India',
    availability: 'Open to Software & IoT Internships',
    avatar: './images/profile-placeholder.svg',
    resumeUrl: './resume.pdf',
    resumeFileName: 'Aarav_Krishnan_CSBS_Resume.pdf',
    email: 'aarav.krishnan@example.com',
    socials: {
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourusername',
      email: 'mailto:aarav.krishnan@example.com',
    },
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    headline: 'Engineering scalable software with a systems mindset.',
    paragraphs: [
      'I am an undergraduate pursuing a B.Tech in Computer Science and Business Systems (CSBS) at Thiagarajar College of Engineering. My academic foundation combines core computer science principles—data structures, algorithms, databases, and software engineering—with business analytics and enterprise systems.',
      'Beyond the classroom, I enjoy architecting full-stack web applications with React.js and Node.js, solving algorithmic challenges in C++ and Python, and building automated hardware-software prototypes using microcontrollers and sensors.',
      'My goal is to grow into a versatile Software Engineer capable of designing resilient, user-centric systems that solve meaningful problems at scale.',
    ],
    highlights: [
      {
        label: 'Academic Track',
        value: 'B.Tech CSBS',
        detail: 'Computer Science + Business Systems',
      },
      {
        label: 'Core Focus',
        value: 'Full-Stack & IoT',
        detail: 'Web platforms & embedded telemetry',
      },
      {
        label: 'Problem Solving',
        value: 'DSA & Systems',
        detail: 'C++, Java, Python & clean architecture',
      },
    ],
  },

  education: [
    {
      degree: 'B.Tech Computer Science and Business Systems',
      institution: 'Thiagarajar College of Engineering',
      location: 'Madurai, Tamil Nadu',
      period: '2024 – 2028',
      expectedGraduation: '2028',
      status: 'Pursuing',
      summary:
        'Interdisciplinary engineering curriculum integrating software development, database management, operating systems, data analytics, and business technology strategy.',
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Computer Networks & IoT',
        'Software Engineering',
        'Business Strategy & Analytics',
      ],
    },
    {
      degree: 'Higher Secondary Education (Class XII)',
      institution: 'Your Higher Secondary School',
      location: 'Tamil Nadu, India',
      period: '2022 – 2024',
      expectedGraduation: '2024',
      status: 'Completed',
      summary:
        'Focused on Mathematics, Physics, and Computer Science with strong foundational training in logical reasoning and programming.',
      coursework: ['Mathematics', 'Physics', 'Computer Science'],
    },
  ],

  skills: [
    {
      category: 'Programming Languages',
      iconName: 'Code2',
      description: 'Core languages for algorithmic problem-solving, systems logic, and scripting.',
      items: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
    },
    {
      category: 'Web Development',
      iconName: 'Globe',
      description: 'Modern frontend interfaces and server-side application architectures.',
      items: ['HTML', 'CSS', 'React.js', 'Node.js'],
    },
    {
      category: 'Database',
      iconName: 'Database',
      description: 'Relational and document data modeling, querying, and persistence.',
      items: ['MongoDB', 'MySQL'],
    },
    {
      category: 'Tools',
      iconName: 'Wrench',
      description: 'Version control, developer environments, and embedded prototyping toolchains.',
      items: ['Git', 'GitHub', 'VS Code', 'Arduino IDE'],
    },
  ],

  projects: [
    {
      id: 'edushare',
      title: 'EduShare',
      subtitle: 'Student Community Resource Sharing Platform',
      description:
        'A collaborative full-stack web platform enabling college students to upload, discover, and organize lecture notes, study guides, and previous question papers by semester and subject.',
      highlights: [
        'Structured repository with tag-based search and subject filtering',
        'Role-aware uploads, peer upvotes, and saved study collections',
        'RESTful API backed by MongoDB and Node.js with responsive React UI',
      ],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'CSS', 'JavaScript'],
      iconName: 'BookOpen',
      image: './images/project-edushare.svg',
      githubUrl: 'https://github.com/yourusername/edushare',
      liveUrl: 'https://edushare-demo.example.com',
      category: 'Full-Stack Web',
    },
    {
      id: 'smart-water-fountain',
      title: 'Smart Water Fountain Cleaner',
      subtitle: 'Automated Water Monitoring & Cleaning System',
      description:
        'An embedded automation system that continuously tracks water turbidity and level parameters to trigger scheduled filtration and surface cleaning cycles with minimal manual intervention.',
      highlights: [
        'Real-time turbidity and water-level sensing via microcontroller logic',
        'Automated relay-controlled cleaning and flush actuation thresholds',
        'Low-power monitoring loop designed for campus and public fountains',
      ],
      technologies: ['C++', 'Arduino IDE', 'IoT Sensors', 'Embedded Systems'],
      iconName: 'Droplets',
      image: './images/project-water-cleaner.svg',
      githubUrl: 'https://github.com/yourusername/smart-water-fountain-cleaner',
      liveUrl: 'https://water-cleaner-demo.example.com',
      category: 'Embedded Automation',
    },
    {
      id: 'iot-environmental-monitoring',
      title: 'IoT-Based Environmental Monitoring System',
      subtitle: 'Real-Time Telemetry & Air Quality Analytics',
      description:
        'A connected sensor network measuring ambient temperature, humidity, and air quality metrics, streaming live telemetry to a web dashboard for threshold alerts and historical trend tracking.',
      highlights: [
        'Multi-sensor data acquisition calibrated in Arduino IDE',
        'Cloud-synced telemetry storage in MySQL / Node.js backend',
        'Interactive dashboard displaying live status and threshold warnings',
      ],
      technologies: ['Arduino IDE', 'C', 'Python', 'Node.js', 'MySQL'],
      iconName: 'Activity',
      image: './images/project-iot-env.svg',
      githubUrl: 'https://github.com/yourusername/iot-environmental-monitoring',
      liveUrl: 'https://iot-env-demo.example.com',
      category: 'IoT & Telemetry',
    },
  ],

  achievements: [
    {
      id: 'ach-1',
      type: 'Certification',
      title: 'Full-Stack Web Development Foundations',
      issuer: 'Coursera / Industry Certification (Editable)',
      date: '2025',
      description:
        'Completed hands-on coursework covering responsive UI architecture, React component patterns, and REST API integration.',
      credentialUrl: 'https://coursera.org',
    },
    {
      id: 'ach-2',
      type: 'Workshop',
      title: 'Embedded Systems & IoT Prototyping Bootcamp',
      issuer: 'Thiagarajar College of Engineering',
      date: '2025',
      description:
        'Built and calibrated sensor-driven hardware prototypes using Arduino microcontrollers, serial telemetry, and actuator control.',
      credentialUrl: '',
    },
    {
      id: 'ach-3',
      type: 'Achievement',
      title: 'Smart Campus Hackathon — Top Finalist',
      issuer: 'Inter-Collegiate Technical Symposium',
      date: '2025',
      description:
        'Recognized for designing an automated sustainability prototype combining real-time water quality telemetry with clean dashboard reporting.',
      credentialUrl: '',
    },
    {
      id: 'ach-4',
      type: 'Activity',
      title: 'CSBS Student Technical Association Member',
      issuer: 'Department of CSBS, TCE',
      date: '2024 – Present',
      description:
        'Active participant in coding contests, peer study circles, and collaborative software engineering workshops.',
      credentialUrl: '',
    },
  ],
};
