export default {
  nav: {
    home: 'Home',
    about: 'About me',
    knowledge: 'My knowledge',
    experience: 'Experience',
    github: 'Code',
    toggleTheme: 'Toggle theme',
    scrollLeft: 'Scroll menu left',
    scrollRight: 'Scroll menu right',
  },
  header: {
    h1: 'Alejandro Espino — Frontend Developer specialized in Vue 3 & JavaScript',
    // IMPORTANT: Only use letters defined in src/data/heroGlyphs.js (F,R,O,N,T,E,D,V,L,P)
    words: ['FRONTEND', 'DEVELOPER'],
    linkedin: 'Alejandro Espino',
    linkedinAriaLabel: 'Alejandro Espino LinkedIn profile',
  },
  home: {
    scrollDown: 'Scroll down',
    aboutTitle: 'About me',
    aboutParagraphs: [
      'I am Alejandro Espino, a Frontend Developer with strong knowledge of Vue 3, JavaScript, SASS, and web animations. I specialize in web layout development, responsive design, and creating engaging visual experiences through animations. My goal is to continue developing professionally and build my career in these areas.',
      'I consider myself a responsible, dedicated, and proactive person, with a strong willingness to learn, take on new challenges, and continuously expand my skills and knowledge.',
    ],
    aboutKnowledge: [
      {
        icon: 'cube',
        title: 'Vue 3',
        description:
          'Reactive component architecture with Composition API and maintainable code.',
      },
      {
        icon: 'responsive',
        title: 'Layout',
        description:
          'Responsive design with CSS Grid, Flexbox and SASS focused on visual detail.',
      },
      {
        icon: 'motion',
        title: 'Animations',
        description: 'Smooth micro-interactions, SVG/Canvas transitions and tactile feedback.',
      },
      {
        icon: 'code',
        title: 'JavaScript',
        description:
          'Modern ES6+ development, clean code and a focus on performance and scalability.',
      },
    ],
    knowledgeTitle: 'My knowledge',
    knowledgeSubtitle:
      'Core technologies I use to build fast, accessible interfaces with refined animations.',
    experienceTitle: 'Experience',
    backToTop: 'Back to top',
    readMore: 'Read more',
    language: {
      english: 'ENGLISH',
      spanish: 'SPANISH',
    },
  },
  detailView: {
    badgeSuffix: 'Detailed view',
    closeDetail: 'Close detail',
    next: 'Next',
    of: 'of',
    year: 'year',
    years: 'years',
    month: 'month',
    months: 'months',
    goToItem: 'View details for',
  },
  experience: {
    listLabel: 'Professional experience of Alejandro Espino',
    subtitle: 'Professional career',
    present: 'Present',
    today: 'Present',
    currentBadge: 'Current',
    seeMore: 'See more',
    tcatik: {
      role: 'Full Stack Developer',
      description:
        "I worked for two years developing websites and applications for different clients, using different technologies according to each project's needs. I participated in more than ten large-scale projects and many smaller ones.",
    },
    occam: {
      role: 'Full Stack Developer',
      description:
        'I was the lead developer on multiple projects such as websites, administration panels and APIs for mobile applications. The biggest project I worked on, and for which I was also the sole developer, was an ERP system used daily by more than a hundred people.',
    },
    gesein: {
      role: 'Frontend Developer',
      description:
        'I am currently working full-time as a frontend developer, using technologies such as Vue 3, JS and SCSS. I use Agile and Scrum methodologies to develop the various projects I work on.',
    },
  },
  skills: {
    vue: 'I have solid experience with Vue 3, building dynamic, component-based user interfaces for modern web applications. I work with reactive data, computed properties, lifecycle hooks and state management to create scalable and maintainable solutions.\n\nI focus on reusable components, clean separation of concerns and efficient communication between components. I also integrate APIs, handle asynchronous data flows and optimize performance. Vue 3 allows me to deliver fast, user-friendly interfaces while maintaining clean code and a structured architecture suitable for long-term projects.',
    javascript:
      'I have over five years of experience working with JavaScript, using it as the core language for building modern web applications. I am comfortable with ES6+ features, asynchronous programming and event-driven architectures.\n\nMy work includes DOM manipulation, state management, API integration and performance optimization. I focus on writing clean, readable and scalable code that is easy to maintain over time. JavaScript has allowed me to adapt quickly to new frameworks and tools, understand browser behavior in depth and deliver interactive, efficient and user-focused solutions.',
    sass: 'I use SASS to write more structured, scalable and maintainable stylesheets. By leveraging variables, mixins, functions, partials and nesting, I keep styles consistent and easy to manage across large projects.\n\nSASS allows me to implement design systems efficiently and reduce repetition in CSS codebases. I organize styles following clear architectures, making collaboration with other developers smoother. My experience with SASS helps speed up development, improve readability and ensure that styling remains flexible and easy to extend as projects grow and evolve.',
    css: 'I have extensive experience with CSS3, creating responsive, visually appealing and performant user interfaces. I work confidently with Flexbox, Grid, animations, transitions and media queries to ensure layouts adapt seamlessly across devices and screen sizes\n\nI focus on maintainable styling strategies, consistent design systems and reusable patterns. I also optimize CSS for performance by reducing redundancy and avoiding unnecessary complexity. My approach balances aesthetics with usability, ensuring interfaces are visually polished, intuitive, accessible and aligned with modern web standards.',
    html: 'I have strong experience with HTML5, using it to build clean, semantic and accessible structures for modern web applications. I focus on writing well-organized markup that improves SEO, performance and maintainability.\n\nI regularly work with semantic tags, forms, multimedia elements and accessibility best practices, such as proper labeling and logical document structure. HTML5 is the foundation of my frontend work, ensuring applications are robust, scalable and easy to integrate with CSS, JavaScript and modern frameworks. I also pay close attention to cross-browser compatibility and standards compliance.',
    git: 'I use Git daily as my primary version control system, both individually and in team environments. I am comfortable with branching strategies, merging, resolving conflicts and maintaining a clean commit history.\n\nGit enables me to collaborate efficiently, track changes and manage multiple features or fixes simultaneously. I follow best practices such as meaningful commit messages and organized workflows. My experience with Git ensures code stability, smooth collaboration and reliable project maintenance throughout the entire development lifecycle.',
  },
  skillsAlt: {
    vue: 'Vue 3 logo — Frontend Framework',
    javascript: 'JavaScript ES6+ logo',
    css: 'CSS3 logo — Web styling and layout',
    html: 'HTML5 logo — Semantic markup',
    sass: 'SASS and SCSS logo',
    git: 'Git logo — Version control',
  },
  github: {
    eyebrow: 'GitHub • Source code',
    heading: 'Featured code',
    viewRepo: 'View repository on GitHub',
    repoAriaLabel: 'View Alejandro Espino portfolio source code on GitHub',
    toggleCode: 'Toggle component source code visibility',
    minimizePanel: 'Minimize code panel',
    expandPanel: 'Expand code panel',
    goToComponent: 'Go to the component',
    descriptions: {
      nonTouchableWords:
        'A component that displays the title words and lets users paint them when hovering over them.',
      scrollDown: 'A scroll-down indicator that animates to show users there is more content.',
      followCursor:
        'A custom cursor that follows mouse movement and changes its appearance when hovering over specific elements.',
    },
  },
  footer: {
    linkedinAlt: 'Alejandro Espino on LinkedIn',
    emailAlt: 'Email Alejandro Espino',
    githubAlt: 'Alejandro Espino (ReMaxteriZado) on GitHub',
    whatsappAlt: 'Contact Alejandro Espino on WhatsApp',
  },
}
