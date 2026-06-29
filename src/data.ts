export type NavItem = {
  label: string
  href: string
}

export type Cta = {
  label: string
  href: string
  variant: 'primary' | 'secondary'
}

export type Project = {
  title: string
  summary: string
  image: string
  alt: string
  tags: string[]
}

export type SkillMetric = {
  label: string
  value: number
  loadLabel: string
  detail: string
}

export type TimelineItem = {
  year: string
  title: string
  detail: string
  depth: string
}

export type GalleryItem = {
  src: string
  alt: string
  caption: string
}

export type SocialLink = {
  label: string
  href: string
  icon: 'mail' | 'linkedin' | 'instagram' | 'github'
}

export const portfolioData = {
  meta: {
    title: 'Imam Akbari Majid | Portfolio',
    description:
      'A modern personal portfolio for a Mechatronics Engineering student focused on IoT, robotics, and automation.',
  },
  nav: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
  hero: {
    heading: 'Imam Akbari Majid',
    tagline: 'Mechatronics Engineering Student | IoT & Automation Enthusiast',
    supportingText:
      'Designing intelligent systems that connect embedded hardware, automation logic, and human-centered interfaces.',
    ctas: [
      { label: 'Explore Projects', href: '#projects', variant: 'primary' },
      { label: 'Get In Touch', href: '#contact', variant: 'secondary' },
    ] satisfies Cta[],
    stats: [
      { label: 'Focus Areas', value: 'IoT, Robotics, Automation' },
      { label: 'Current Journey', value: 'Building from peak to deep' },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Who Am I?',
    image: '/gambar1.jpeg',
    alt: 'Imam Akbari Majid profile portrait',
    bio: "Hi, I'm Imam Akbari Majid. I am a Mechatronics Engineering student originally from Bukittinggi. Coming from a modest background has fueled my determination to maximize every opportunity, especially in automation, robotics, and programming. I actively participate in competitions and organizations to hone my technical and leadership skills.",
    status:
      'Universitas Negeri Yogyakarta (UNY) | Mechatronics Engineering — Accepted via SNBT 2024.',
    highlights: [
      'Driven by practical automation problems and real-world system thinking.',
      'Actively combining technical growth with leadership and collaboration.',
      'Committed to building purposeful solutions through engineering.',
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Systems in Motion',
    description:
      'Selected work across assistive technology and intelligent agriculture, built around sensing, connectivity, and automation.',
    items: [
      {
        title: 'NFC Interactive Learning',
        summary:
          'Assistive EdTech for children with Down Syndrome utilizing NFC technology and audio-visual guidance.',
        image: '/gambar2.jpeg',
        alt: 'NFC Interactive Learning project preview',
        tags: ['NFC', 'Assistive Tech', 'EdTech', 'Audio-Visual UX'],
      },
      {
        title: 'AgroSentrix',
        summary:
          'Smart agriculture IoT monitoring system including soil pH, temperature, humidity, GPS tracking, and integrated pest detection.',
        image: '/gambar3.png',
        alt: 'AgroSentrix smart agriculture dashboard and hardware preview',
        tags: ['IoT', 'Smart Farming', 'Sensors', 'Automation'],
      },
    ] satisfies Project[],
  },
  skills: {
    eyebrow: 'Telemetry',
    title: 'HMI Skillset Dashboard',
    description:
      'Live-style engineering indicators for the systems I build most often, measured through hands-on execution rather than static labels.',
    items: [
      {
        label: 'Embedded & Control',
        value: 86,
        loadLabel: 'Duty Cycle',
        detail: 'Microcontrollers, sensor reading, and control-loop implementation.',
      },
      {
        label: 'IoT Integration',
        value: 82,
        loadLabel: 'Signal Integrity',
        detail: 'Connected devices, telemetry flows, and dashboard-ready data structures.',
      },
      {
        label: 'Automation Logic',
        value: 79,
        loadLabel: 'CPU Load',
        detail: 'Process logic, event-driven thinking, and reliability in repeatable systems.',
      },
      {
        label: 'UI / Experience',
        value: 74,
        loadLabel: 'Human Response',
        detail: 'Readable interfaces for technical products and meaningful interaction design.',
      },
    ] satisfies SkillMetric[],
  },
  timeline: {
    eyebrow: 'Awards Timeline',
    title: 'The Descent',
    description:
      'From the summit of recognition into deeper exploration, each milestone marks another layer of growth.',
    items: [
      {
        year: '2026',
        title: 'Outstanding Student in Reasoning',
        detail: 'Mahasiswa Berprestasi Bidang Penalaran - University Level 2026.',
        depth: 'Summit Layer',
      },
      {
        year: '2026',
        title: '4th Place - UNITY #14',
        detail: 'Juara Harapan II - UNY National IT Competition (UNITY) #14, 2026.',
        depth: 'Continental Shelf',
      },
      {
        year: '2026',
        title: '2nd Place Most Innovative Idea',
        detail: 'Skim Karsa Cipta UNY.',
        depth: 'Midnight Zone',
      },
      {
        year: '2025',
        title: '3rd Place - UNITY #13',
        detail: 'UNY National IT Competition (UNITY) #13, 2025.',
        depth: 'Abyssal Reach',
      },
    ] satisfies TimelineItem[],
    endpoint: {
      title: 'The exploration continues...',
      subtitle: 'Deeper depths in progress.',
    },
  },
  gallery: {
    eyebrow: 'Gallery',
    title: 'Snapshots from the Journey',
    description:
      'A visual trail of experimentation, building, competing, and learning across engineering spaces.',
    items: [
      {
        src: '/gambar4.jpeg',
        alt: 'Gallery image 1',
        caption: 'Learning by building in motion.',
      },
      {
        src: '/gambar5.jpeg',
        alt: 'Gallery image 2',
        caption: 'Competition moments and collaborative problem solving.',
      },
      {
        src: '/gambar6.jpeg',
        alt: 'Gallery image 3',
        caption: 'Hands-on systems, field notes, and iteration.',
      },
      {
        src: '/gambar7.jpeg',
        alt: 'Gallery image 4',
        caption: 'Engineering stories captured between milestones.',
      },
    ] satisfies GalleryItem[],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s Build Something Meaningful',
    description:
      'Open to conversations around smart systems, connected products, robotics, and automation-focused collaboration.',
    email: 'akbariimam8@gmail.com',
    socials: [
      {
        label: 'Email',
        href: 'mailto:akbariimam8@gmail.com',
        icon: 'mail',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/imam-akbari-majid-29a5b2270/',
        icon: 'linkedin',
      },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/imam_maajiid/',
        icon: 'instagram',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/senryudamn',
        icon: 'github',
      },
    ] satisfies SocialLink[],
  },
  soundscape: {
    windUrl: '/audio/night-wind-placeholder.wav',
    abyssUrl: '/audio/deep-sea-placeholder.wav',
  },
} as const
