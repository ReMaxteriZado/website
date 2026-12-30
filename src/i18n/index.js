import { createI18n } from 'vue-i18n'

export const supportedLocales = ['es', 'en']
export const defaultLocale = 'es'

const messages = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      knowledge: 'Mis conocimientos',
      experience: 'Experiencia',
      toggleTheme: 'Cambiar tema',
      scrollLeft: 'Desplazar menú a la izquierda',
      scrollRight: 'Desplazar menú a la derecha',
    },
    header: {
      h1: 'Alejandro Espino — Desarrollador Frontend especializado en Vue 3 y JavaScript',
      words: ['FRONTEND', 'DEVELOPER'],
      linkedin: 'Alejandro Espino',
      linkedinAriaLabel: 'Perfil profesional de LinkedIn de Alejandro Espino',
    },
    home: {
      scrollDown: 'Desliza más',
      aboutTitle: 'Sobre mí',
      aboutParagraphs: [
        'Soy Alejandro Espino, desarrollador frontend con sólidos conocimientos en Vue 3, JavaScript, SASS y animaciones web. Estoy especializado en maquetación y desarrollo de interfaces adaptables, así como en la creación de experiencias visuales dinámicas y atractivas. Mi objetivo es seguir creciendo profesionalmente y orientar mi carrera hacia estas áreas.',
        'Me considero una persona responsable, comprometida y proactiva, con una gran motivación por aprender, afrontar nuevos retos y seguir ampliando mis conocimientos.',
      ],
      aboutKnowledge: [
        {
          title: 'Vue 3',
          description:
            'Arquitectura de componentes reactivos con Composition API y código mantenible.',
        },
        {
          title: 'Maquetación',
          description:
            'Diseño adaptable con CSS Grid, Flexbox y SASS orientado al detalle visual.',
        },
        {
          title: 'Animaciones',
          description:
            'Microinteracciones fluidas, transiciones SVG/Canvas y respuesta táctil.',
        },
        {
          title: 'JavaScript',
          description:
            'Desarrollo moderno con ES6+, código limpio y enfoque en rendimiento y escalabilidad.',
        },
      ],
      knowledgeTitle: 'Mis conocimientos',
      knowledgeSubtitle:
        'Tecnologías principales con las que construyo interfaces rápidas, accesibles y con animaciones cuidadas.',
      experienceTitle: 'Experiencia',
      backToTop: 'Volver arriba',
      close: 'Cerrar',
      readMore: 'Leer más',
      email: 'Correo electrónico',
      language: {
        english: 'INGLÉS',
        spanish: 'ESPAÑOL',
      },
    },
    detailView: {
      badgeSuffix: 'Vista detallada',
      closeDetail: 'Cerrar detalle',
      next: 'Siguiente',
      of: 'de',
      year: 'año',
      years: 'años',
      month: 'mes',
      months: 'meses',
      goToItem: 'Ver detalle de',
    },
    experience: {
      listLabel: 'Trayectoria profesional de Alejandro Espino',
      subtitle: 'Trayectoria profesional',
      present: 'Actualidad',
      today: 'Hoy',
      currentBadge: 'Actual',
      seeMore: 'Ver más',
      to: 'a',
      tcatik: {
        role: 'Desarrollador Full Stack',
        description:
          'Trabajé durante dos años en el desarrollo de sitios web y aplicaciones para distintos clientes, utilizando diferentes tecnologías según las necesidades de cada proyecto. Participé en más de diez proyectos de gran escala y muchos otros más pequeños.',
      },
      occam: {
        role: 'Desarrollador Full Stack',
        description:
          'Fui desarrollador principal de varios proyectos, como sitios web, paneles de administración y APIs para aplicaciones móviles. El proyecto más grande en el que trabajé, y del que también fui el único desarrollador, fue un sistema ERP en el que trabajan diariamente más de cien personas.',
      },
      gesein: {
        role: 'Desarrollador Frontend',
        description:
          'Actualmente trabajo a tiempo completo como desarrollador frontend, utilizando tecnologías como Vue 3, JS y SCSS. Utilizo metodologías ágiles y Scrum para desarrollar los distintos proyectos en los que trabajo.',
      },
    },
    skills: {
      vue: 'Tengo experiencia sólida con Vue 3, creando interfaces de usuario dinámicas y basadas en componentes para aplicaciones web modernas. Trabajo con datos reactivos, propiedades computadas, hooks del ciclo de vida y gestión del estado para crear soluciones escalables y mantenibles. Me centro en componentes reutilizables, una separación clara de responsabilidades y una comunicación eficiente entre componentes. También integro APIs, gestiono flujos de datos asíncronos y optimizo el rendimiento. Vue 3 me permite crear interfaces rápidas y fáciles de usar manteniendo un código limpio y una arquitectura estructurada para proyectos a largo plazo.',
      javascript:
        'Tengo más de cinco años de experiencia trabajando con JavaScript, utilizándolo como lenguaje principal para crear aplicaciones web modernas. Me manejo con las funcionalidades de ES6+, la programación asíncrona y las arquitecturas orientadas a eventos. Mi trabajo incluye manipulación del DOM, gestión del estado, integración de APIs y optimización del rendimiento. Me centro en escribir código limpio, legible y escalable que sea fácil de mantener. JavaScript me ha permitido adaptarme rápidamente a nuevos frameworks y herramientas, comprender el comportamiento del navegador y crear soluciones interactivas, eficientes y centradas en el usuario.',
      sass: 'Utilizo SASS para escribir hojas de estilos más estructuradas, escalables y mantenibles. Gracias a variables, mixins, funciones, parciales y anidamiento mantengo los estilos consistentes y fáciles de gestionar en proyectos grandes. SASS me permite implementar sistemas de diseño de forma eficiente y reducir la repetición en las bases de código CSS. Organizo los estilos siguiendo arquitecturas claras, lo que facilita la colaboración con otros desarrolladores. Mi experiencia con SASS ayuda a acelerar el desarrollo, mejorar la legibilidad y mantener los estilos flexibles y fáciles de ampliar a medida que los proyectos crecen y evolucionan.',
      css: 'Tengo amplia experiencia con CSS3, creando interfaces adaptables, atractivas y eficientes. Trabajo con Flexbox, Grid, animaciones, transiciones y "media queries" para que los diseños se adapten a cualquier dispositivo y tamaño de pantalla. Me centro en estrategias de estilos mantenibles, sistemas de diseño coherentes y patrones reutilizables. También optimizo el CSS reduciendo redundancias y evitando complejidad innecesaria. Mi enfoque equilibra estética y usabilidad para crear interfaces pulidas, intuitivas, accesibles y alineadas con los estándares web modernos.',
      html: 'Tengo una amplia experiencia con HTML5, utilizándolo para crear estructuras limpias, semánticas y accesibles para aplicaciones web modernas. Me centro en escribir un marcado bien organizado que mejore el SEO, el rendimiento y la mantenibilidad. Trabajo habitualmente con etiquetas semánticas, formularios, elementos multimedia y buenas prácticas de accesibilidad, como un etiquetado correcto y una estructura lógica del documento. HTML5 es la base de mi trabajo frontend y permite crear aplicaciones robustas, escalables y fáciles de integrar con CSS, JavaScript y frameworks modernos. También presto atención a la compatibilidad entre navegadores y al cumplimiento de los estándares.',
      git: 'Utilizo Git a diario como sistema principal de control de versiones, tanto individualmente como en equipos. Me manejo con estrategias de ramas, fusiones, resolución de conflictos y mantenimiento de un historial de commits limpio. Git me permite colaborar de forma eficiente, hacer seguimiento de los cambios y gestionar varias funcionalidades o correcciones simultáneamente. Sigo buenas prácticas como mensajes de commit significativos y flujos de trabajo organizados. Mi experiencia con Git garantiza estabilidad del código, colaboración fluida y un mantenimiento fiable durante todo el ciclo de vida del proyecto.',
    },
    skillsAlt: {
      vue: 'Logotipo de Vue 3 — Framework Frontend',
      javascript: 'Logotipo de JavaScript ES6+',
      css: 'Logotipo de CSS3 — Maquetación y estilos web',
      html: 'Logotipo de HTML5 — Marcado semántico',
      sass: 'Logotipo de SASS y SCSS',
      git: 'Logotipo de Git — Control de versiones',
    },
    github: {
      sectionTitle: 'Proyectos y código en GitHub',
      eyebrow: 'GitHub • Código fuente',
      heading: 'Código destacado',
      viewRepo: 'Ver repositorio en GitHub',
      repoAriaLabel: 'Ver el código fuente del portfolio de Alejandro Espino en GitHub',
      repoLogoAlt: 'Logotipo de GitHub — Repositorio del portfolio de Alejandro Espino (ReMaxteriZado)',
      toggleCode: 'Mostrar u ocultar código del componente',
      goToComponent: 'Ir al componente',
      descriptions: {
        nonTouchableWords:
          'Componente que muestra las palabras del título y permite pintarlas al pasar el ratón por encima.',
        scrollDown: 'Indicador de desplazamiento que se anima para mostrar que hay más contenido.',
        followCursor:
          'Cursor personalizado que sigue el movimiento del ratón y cambia su apariencia al pasar sobre elementos concretos.',
      },
    },
    footer: {
      linkedinAlt: 'LinkedIn de Alejandro Espino',
      emailAlt: 'Enviar correo electrónico a Alejandro Espino',
      githubAlt: 'Perfil de GitHub de Alejandro Espino (ReMaxteriZado)',
      whatsappAlt: 'Contactar con Alejandro Espino por WhatsApp',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About me',
      knowledge: 'My knowledge',
      experience: 'Experience',
      toggleTheme: 'Toggle theme',
      scrollLeft: 'Scroll menu left',
      scrollRight: 'Scroll menu right',
    },
    header: {
      h1: 'Alejandro Espino — Frontend Developer specialized in Vue 3 & JavaScript',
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
          title: 'Vue 3',
          description:
            'Reactive component architecture with Composition API and maintainable code.',
        },
        {
          title: 'Layout',
          description:
            'Responsive design with CSS Grid, Flexbox and SASS focused on visual detail.',
        },
        {
          title: 'Animations',
          description:
            'Smooth micro-interactions, SVG/Canvas transitions and tactile feedback.',
        },
        {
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
      close: 'Close',
      readMore: 'Read more',
      email: 'Email',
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
      to: 'to',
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
      vue: 'I have solid experience with Vue 3, building dynamic, component-based user interfaces for modern web applications. I work with reactive data, computed properties, lifecycle hooks and state management to create scalable and maintainable solutions. I focus on reusable components, clean separation of concerns and efficient communication between components. I also integrate APIs, handle asynchronous data flows and optimize performance. Vue 3 allows me to deliver fast, user-friendly interfaces while maintaining clean code and a structured architecture suitable for long-term projects.',
      javascript:
        'I have over five years of experience working with JavaScript, using it as the core language for building modern web applications. I am comfortable with ES6+ features, asynchronous programming and event-driven architectures. My work includes DOM manipulation, state management, API integration and performance optimization. I focus on writing clean, readable and scalable code that is easy to maintain over time. JavaScript has allowed me to adapt quickly to new frameworks and tools, understand browser behavior in depth and deliver interactive, efficient and user-focused solutions.',
      sass: 'I use SASS to write more structured, scalable and maintainable stylesheets. By leveraging variables, mixins, functions, partials and nesting, I keep styles consistent and easy to manage across large projects. SASS allows me to implement design systems efficiently and reduce repetition in CSS codebases. I organize styles following clear architectures, making collaboration with other developers smoother. My experience with SASS helps speed up development, improve readability and ensure that styling remains flexible and easy to extend as projects grow and evolve.',
      css: 'I have extensive experience with CSS3, creating responsive, visually appealing and performant user interfaces. I work confidently with Flexbox, Grid, animations, transitions and media queries to ensure layouts adapt seamlessly across devices and screen sizes. I focus on maintainable styling strategies, consistent design systems and reusable patterns. I also optimize CSS for performance by reducing redundancy and avoiding unnecessary complexity. My approach balances aesthetics with usability, ensuring interfaces are visually polished, intuitive, accessible and aligned with modern web standards.',
      html: 'I have strong experience with HTML5, using it to build clean, semantic and accessible structures for modern web applications. I focus on writing well-organized markup that improves SEO, performance and maintainability. I regularly work with semantic tags, forms, multimedia elements and accessibility best practices, such as proper labeling and logical document structure. HTML5 is the foundation of my frontend work, ensuring applications are robust, scalable and easy to integrate with CSS, JavaScript and modern frameworks. I also pay close attention to cross-browser compatibility and standards compliance.',
      git: 'I use Git daily as my primary version control system, both individually and in team environments. I am comfortable with branching strategies, merging, resolving conflicts and maintaining a clean commit history. Git enables me to collaborate efficiently, track changes and manage multiple features or fixes simultaneously. I follow best practices such as meaningful commit messages and organized workflows. My experience with Git ensures code stability, smooth collaboration and reliable project maintenance throughout the entire development lifecycle.',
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
      sectionTitle: 'Projects & Code on GitHub',
      eyebrow: 'GitHub • Source code',
      heading: 'Featured code',
      viewRepo: 'View repository on GitHub',
      repoAriaLabel: 'View Alejandro Espino portfolio source code on GitHub',
      repoLogoAlt: 'GitHub logo — Alejandro Espino (ReMaxteriZado) portfolio repository',
      toggleCode: 'Toggle component source code visibility',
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
  },
}

const initialLocale = supportedLocales.includes(window.location.pathname.split('/')[1])
  ? window.location.pathname.split('/')[1]
  : defaultLocale

document.documentElement.lang = initialLocale

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: defaultLocale,
  messages,
})

export default i18n
