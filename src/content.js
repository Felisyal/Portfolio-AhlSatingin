// ─────────────────────────────────────────────────────────────
// ALL editable content for the site lives in this file.
// Media paths are relative to the `public/` folder.
// Wrap text in **double asterisks** to make it bold (used for numbers).
// Leave a link as "" to hide its button.
// ─────────────────────────────────────────────────────────────

const content = {
  name: 'Ahl B. Satingin',
  initials: 'AS',
  email: 'ahlsatingin21@gmail.com',
  location: 'Las Piñas City, Metro Manila',

  // Set to false to show the profile photo in full color
  photoGrayscale: false,

  // Social links, used in the hero and the Contact section
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/Felisyal' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/ahl-satingin' },
    { id: 'email', label: 'Email', href: 'mailto:ahlsatingin21@gmail.com' },
  ],

  nav: [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
  ],

  hero: {
    greeting: 'Hey , I\'m Ahl',
    headlineLine1: 'AI Automation &',
    headlineLine2: 'Full-Stack Developer',
    // The short summary under the headline
    subtitle:
      'An aspiring AI Engineer from Las Piñas City, Metro Manila. I\'m an IT student at the Polytechnic University of the Philippines building AI agents, automations, and full-stack web apps that save people real time.',
    // Icon links shown right under the summary (ids from `socials` above)
    socialLinks: ['github', 'linkedin'],
    primaryButton: 'Contact',
    secondaryButton: 'View My Work',
    meta: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate',
    photo: 'assets/images/ahl-profile.jpg',
    photoAlt: 'Portrait of Ahl B. Satingin',
  },

  stack: {
    title: 'My stack',
    subtitle: 'The languages, tools, and platforms I use to build and ship.',
    // `icon` is a key from the icon list in src/components/Stack.jsx
    groups: [
      {
        name: 'Languages & Frontend',
        items: [
          { label: 'Python', icon: 'python' },
          { label: 'JavaScript', icon: 'javascript' },
          { label: 'PHP', icon: 'php' },
          { label: 'HTML', icon: 'html' },
          { label: 'CSS', icon: 'css' },
          { label: 'React', icon: 'react' },
        ],
      },
      {
        name: 'AI & APIs',
        items: [
          { label: 'OpenAI API (GPT)', icon: 'openai' },
          { label: 'Azure AI', icon: 'azure' },
          { label: 'LangGraph', icon: 'langgraph' },
          { label: 'REST APIs', icon: 'api' },
          { label: 'RAG', icon: 'rag' },
          { label: 'Semantic Embeddings', icon: 'embeddings' },
        ],
      },
      {
        name: 'Automation',
        items: [
          { label: 'Make', icon: 'make' },
          { label: 'Zapier', icon: 'zapier' },
          { label: 'AI by Zapier', icon: 'zapier' },
          { label: 'Telegram Bot API', icon: 'telegram' },
          { label: 'Tally', icon: 'tally' },
          { label: 'Calendly', icon: 'calendly' },
          { label: 'Gmail', icon: 'gmail' },
          { label: 'Google Sheets', icon: 'sheets' },
        ],
      },
      {
        name: 'Cloud & Database',
        items: [
          { label: 'Microsoft Azure', icon: 'azure' },
          { label: 'MySQL', icon: 'mysql' },
        ],
      },
      {
        name: 'Tools',
        items: [
          { label: 'VS Code', icon: 'vscode' },
          { label: 'PyCharm', icon: 'pycharm' },
          { label: 'Remotion', icon: 'remotion' },
        ],
      },
    ],
  },

  projects: {
    title: 'Selected work',
    subtitle: 'AI agents, automations, and full-stack builds.',
    items: [
      {
        id: 'sipat-kilatis',
        featured: true,
        title: 'Sipat Kilatis — Offline Scam Detector for Filipino SMS',
        badge: 'AppBuildersPH Hackathon 2026',
        role: 'Data Engineer & Video Producer',
        description: 'An offline model that flags scam and spam SMS in English, Filipino, and Taglish.',
        results: [
          'Reached **0.981 F1** on 173 held-out real Philippine messages.',
          'Caught **106 of 109** scams with only **1 false alarm** in 64 legit messages.',
          'Merged and cleaned **5 SMS datasets** into one deduplicated EN/FIL/Taglish dataset with a leak-free evaluation split.',
          'Produced the **58-second** pitch video in Remotion (React).',
        ],
        tags: ['Python', 'Data Engineering', 'ML', 'Remotion', 'React'],
        video: 'assets/videos/sipat-kilatis.mp4',
        poster: 'assets/images/sipat-kilatis.jpg',
        youtube: '',
        github: '',
        live: '',
        gallery: [],
        details: {
          overview:
            'Sipat Kilatis is an offline scam detector for Filipino SMS, built for the AppBuildersPH Hackathon 2026. It checks messages in English, Filipino, and Taglish right on the phone. On the team I worked as Data Engineer and Video Producer.',
          objectives: [
            'Flag scam and spam SMS written in English, Filipino, and Taglish.',
            'Run fully offline, right on the phone.',
            'Measure accuracy honestly on real Philippine messages with a leak-free evaluation split.',
          ],
          features: [
            'Three checks, one score: keyword rules, a lookalike-URL check, and a RoBERTa-tagalog model (int8, ONNX).',
            'Checks new messages automatically, plus a "Check a message" button for manual checks.',
            'History, Scam guide, and Settings screens.',
          ],
        },
      },
      {
        id: 'real-estate-agent',
        title: 'Real Estate Lead Response & Qualification Agent',
        badge: '',
        role: 'Automation Developer · Make',
        description: 'An AI agent that answers new real estate inquiries and qualifies them automatically.',
        results: [
          'Replies to new Tally inquiries via Gmail in **under 60 seconds** (down from hours).',
          'GPT scores every lead on **4 criteria**: budget, timeline, buying/selling, preferred area.',
          'Connects **5 tools** (Tally, GPT, Gmail, Google Sheets, Calendly); logs **100%** of leads and sends hot leads a booking link.',
        ],
        tags: ['Make', 'OpenAI GPT', 'Gmail', 'Google Sheets', 'Calendly', 'Tally'],
        video: 'assets/videos/real-estate-agent.mp4',
        poster: 'assets/images/real-estate-agent.jpg',
        youtube: '',
        github: '',
        live: '',
        gallery: [],
        details: {
          overview:
            'An AI agent built in Make that replies to new real estate inquiries in under a minute and qualifies every lead automatically.',
          objectives: [
            'Cut the response time for new inquiries from hours to under 60 seconds.',
            'Qualify every lead the same way, every time.',
            'Get hot leads booked without manual follow-up.',
          ],
          features: [
            'A new Tally form submission starts the scenario.',
            'OpenAI (GPT) scores the lead on budget, timeline, buying/selling, and preferred area.',
            'The result is parsed as JSON and logged as a new row in Google Sheets.',
            'Gmail sends the reply, and hot leads get a Calendly booking link.',
          ],
        },
      },
      {
        id: 'internship-sorter',
        title: 'Internship Application Sorter',
        badge: '',
        role: 'Automation Developer · Zapier',
        description: 'A Zapier workflow that reads, classifies, and logs internship applications from Gmail.',
        results: [
          '**12-step** workflow using AI by Zapier to detect and classify every application.',
          'Auto-logs to a Google Sheets tracker with **zero manual data entry**.',
          '**3 conditional paths** route applicants and send instant Telegram alerts.',
        ],
        tags: ['Zapier', 'AI by Zapier', 'Gmail', 'Google Sheets', 'Telegram'],
        video: 'assets/videos/internship-sorter.mp4',
        poster: 'assets/images/internship-sorter.jpg',
        youtube: '',
        github: '',
        live: '',
        gallery: [],
        details: {
          overview:
            'A Zapier workflow that watches Gmail for internship applications, classifies each one with AI, and keeps a Google Sheets tracker up to date without any manual data entry.',
          objectives: [
            'Remove manual data entry from tracking applications.',
            'Classify every application consistently.',
            'Alert the right people on Telegram the moment an application arrives.',
          ],
          features: [
            'A new email in Gmail starts the Zap.',
            'AI by Zapier detects and sorts each internship application.',
            'A new row is created in the Google Sheets tracker.',
            'The workflow splits into 3 conditional paths: one looks up and updates the tracker row, and each path sends a Telegram alert.',
          ],
        },
      },
      {
        id: 'reunited',
        title: 'Reunited — Lost and Found System',
        badge: '',
        role: 'Full-Stack Developer (lead)',
        description: 'A 3-portal lost-and-found platform (Admin, Student, Staff/Faculty) with AI matching.',
        results: [
          'Semantic-embedding matching between lost and found reports at **80% match accuracy**.',
          'RAG-powered chatbot guides users through item retrieval.',
          'Designed the full flow from submission → verification → recovery across **3 portals**.',
        ],
        tags: ['PHP', 'JavaScript', 'HTML/CSS', 'MySQL', 'Embeddings', 'RAG'],
        video: 'assets/videos/reunited.mp4',
        poster: 'assets/images/reunited.jpg',
        youtube: '',
        github: '',
        live: 'https://reunited.ct.ws',
        // Screenshots shown as a clickable gallery
        gallery: [
          {
            src: 'assets/images/gallery/reunited-1.jpg',
            thumb: 'assets/images/gallery/reunited-1-thumb.jpg',
            caption: 'Landing page: choose the Admin, Student, or Staff/Faculty portal.',
          },
          {
            src: 'assets/images/gallery/reunited-2.jpg',
            thumb: 'assets/images/gallery/reunited-2-thumb.jpg',
            caption: 'Browse lost and found items with search and filters.',
          },
          {
            src: 'assets/images/gallery/reunited-3.jpg',
            thumb: 'assets/images/gallery/reunited-3-thumb.jpg',
            caption: 'Admin AI-assisted matching: ranked matches with a similarity breakdown.',
          },
        ],
        details: {
          overview:
            'Reunited is a lost-and-found management system with separate portals for admins, students, and staff/faculty. It uses semantic embeddings to suggest matches between lost and found reports, and a RAG-powered chatbot to guide people through getting their items back. I led the build as Full-Stack Developer.',
          objectives: [
            'Make it easy to report and search for lost items on campus.',
            'Speed up matching between lost and found reports with AI.',
            'Keep a person in the loop: admins review every match before anything is released.',
          ],
          features: [
            'Admin portal: manage items, claims, and users, and generate reports.',
            'Student portal: search found items by category, building, and room, and submit claims.',
            'Staff/Faculty portal: add found items and manage submissions.',
            'AI-assisted matching ranks possible matches with a breakdown for description, category, and location.',
            'RAG-powered chatbot that guides users through item retrieval.',
          ],
        },
      },
      {
        id: 'wordbot',
        title: 'WordBot — Telegram Assignment Bot',
        badge: '',
        role: 'Full-Stack Developer · Python',
        description: 'A Telegram bot that turns assignment prompts into finished, formatted .docx files.',
        results: [
          'LangGraph workflow analyzes requirements and generates answers, tables, diagrams, and references.',
          'Delivers completed documents in **15–30 seconds** per request, right in chat.',
        ],
        tags: ['Python', 'LangGraph', 'LLM APIs', 'Telegram Bot API'],
        video: 'assets/videos/wordbot.mp4',
        poster: 'assets/images/wordbot.jpg',
        youtube: '',
        github: '',
        live: '',
        gallery: [],
        details: {
          overview:
            'WordBot is a Telegram bot that turns assignment prompts into finished, formatted Word documents, delivered right in the chat.',
          objectives: [
            'Turn an assignment into a complete .docx in 15–30 seconds.',
            'Let students guide the answers with their own reference material.',
          ],
          features: [
            'Zero-shot mode: the AI answers from its own knowledge.',
            'Few-shot mode: paste notes or upload a .txt, .pdf, or .docx file for the AI to base its answers on.',
            'A LangGraph workflow analyzes the requirements and generates answers, tables, diagrams, and references.',
            'Progress updates in the chat, then the finished .docx is sent back.',
          ],
        },
      },
    ],
  },

  about: {
    title: 'About',
    paragraph:
      'I\'m an Information Technology student at the Polytechnic University of the Philippines who builds AI agents and automations that take repetitive work off people\'s plates. I like connecting tools — GPT, Make, Zapier, Telegram, Google Sheets — into hands-off pipelines, and building the full-stack apps around them. Recently certified as a Microsoft Azure AI Apps and Agents Developer Associate.',
    education: [
      {
        school: 'Polytechnic University of the Philippines – Parañaque',
        detail: 'BS Information Technology · 2023 – Present (expected Sept 2027)',
        note: 'Coursework: Programming, Data Structures, Systems Analysis, Web Development, Database Management.',
      },
      {
        school: 'Holy Rosary Academy of Las Piñas City',
        detail: 'High School Diploma · June 2023',
        note: '',
      },
    ],
    certifications: [
      {
        name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)',
        detail: 'Earned Sept 2, 2026 · Expires Sept 3, 2027 · Credential ID F8F0E8E33296BAE3',
        // Certificate picture (click to view full size)
        image: {
          src: 'assets/images/gallery/microsoft-certificate.jpg',
          thumb: 'assets/images/gallery/microsoft-certificate-thumb.jpg',
          caption: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate',
        },
      },
      {
        name: 'AWS Certified AI Practitioner',
        detail: 'Issued by Amazon Web Services Training and Certification · Earned Nov 13, 2026 · Expires Nov 13, 2029 ',
        image: {
          src: 'C:\Users\AHL\Desktop\AhlPortfolio\public\assets\images\aws-certified-ai-practitioner.png',
          thumb: 'C:\Users\AHL\Desktop\AhlPortfolio\public\assets\images\gallery\aws-thumb.png',
          caption: 'AWS Certified AI Practitioner'
        }
      }
    ],
    languages: [
      { name: 'English', level: 'Proficient' },
      { name: 'Filipino', level: 'Native' },
      { name: 'Spanish', level: 'Basic' },
    ],
  },

  contact: {
    title: 'Let\'s work together',
    copy: 'Have an automation idea or a project in mind? My inbox is open.',
    emailButton: 'Email me',
    resumeButton: 'Resume',
    resume: 'assets/docs/Ahl_Satingin_Resume.pdf',
    socialLinks: ['github', 'linkedin', 'email'],
  },

  footer: {
    left: '© 2026 Ahl B. Satingin',
    right: 'Built with care in Manila',
  },
}

export default content

// Turns a path relative to `public/` into a URL that works with any base path.
export const asset = (path) => import.meta.env.BASE_URL + path
