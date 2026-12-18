import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import {
  Zap,
  Coffee,
  Smartphone,
  Layers,
  Globe,
  ShoppingCart,
  PawPrint,
  Pill,
  Crown,
  X,
  ExternalLink,
  CheckCircle2,
  Code2,
  Database,
  BrainCircuit,
  ShieldCheck,
  ImagePlus,
} from 'lucide-react';

import { FaGithub, FaFigma } from 'react-icons/fa';

import cover1 from '../assets/p1.jpeg';
import cover2 from '../assets/p2.jpeg';
import cover3 from '../assets/p3.png';
import cover4 from '../assets/p4.jpg';
import cover5 from '../assets/p5.jpg';
import cover6 from '../assets/p6.png';
import cover7 from '../assets/p7.jpeg';
import cover8 from '../assets/p8.jpeg';
import cover9 from '../assets/p9.jpeg';
import cover10 from '../assets/p10.png';
import cover11 from '../assets/p11.jpeg';
import cover12 from '../assets/p12.jpeg';
import cover13 from '../assets/p13.png';

/* =========================================================
   PROJECT DATA
========================================================= */

export const projectsData = [

  /* =======================================================
     1. MEDICAREX — SECOND YEAR SOFTWARE PROJECT
  ======================================================= */

  {
    id: 1,
    cover: cover1,

    title: 'MediCareX — Smart Online Pharmacy Management System',

    category: 'Software',

    icon: Pill,

    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'React Native',
      'Expo',
      'NestJS',
      'Firebase Authentication',
      'Cloud Firestore',
      'Zustand',
      'Groq API',
      'Pinecone',
      'PayHere',
      'PDFKit',
      'Puppeteer',
    ],

    year: '2026',

    status: 'Completed',

    role: 'Group Project | Team Leader',

    liveDemo: 'https://innovatexuom.vercel.app',

    github: 'https://github.com/gayangidevindi',

    description:
      'A full-stack, multi-user online pharmacy and supply-chain management platform designed to digitally connect customers, pharmacists, suppliers, and administrators through a single integrated cloud-based system.',

    overview:
      'MediCareX is our second-year software project developed as a complete online pharmacy and pharmacy supply-chain management solution. The platform supports multiple user roles including Customers, Pharmacists, Suppliers, and Administrators. It combines online medicine purchasing, prescription processing, inventory management, supplier procurement, payment handling, delivery tracking, analytics, notifications, and AI-assisted decision support within one integrated system. The project includes both web and mobile interfaces and uses a modern full-stack architecture based on React, React Native, NestJS, Firebase Authentication, Cloud Firestore, Groq AI, Pinecone semantic search, and PayHere payment services.',

    fullProjectDetails: [
      'Multi-role system supporting Customers, Pharmacists, Suppliers, and Administrators.',
      'Firebase Authentication and role-based access for secure user management.',
      'Customer product browsing, search, shopping cart, checkout, order tracking, reviews, and prescription uploads.',
      'Pharmacist prescription verification and controlled product approval workflows.',
      'Supplier product catalog management with Admin approval before products become available.',
      'Supplier purchase-order approval and rejection workflows with inventory synchronization.',
      'Two-stage supplier payment process using an initial 50% payment and final 50% settlement.',
      'Supplier delivery tracking with courier selection, tracking numbers, and delivery-status updates.',
      'Admin management for users, suppliers, products, purchase orders, payments, inventory, and notifications.',
      'Sales Analytics and Financial Analytics dashboards for business monitoring.',
      'AI-assisted sales forecasting and supplier analytics using statistical calculations together with Groq-generated recommendations.',
      'Pinecone-powered semantic product search.',
      'PayHere payment integration for customer online payments.',
      'PDF generation for invoices and analytics reports.',
      'Cloud Firestore used for application data and real-time workflows.',
      'React-based web dashboards together with a React Native / Expo mobile application.',
    ],

    contributionTitle: 'My Contribution',

    contribution: [
      {
        title: 'Supplier Dashboard — End-to-End Development',
        description:
          'Developed the supplier-side workflows including dashboard overview, product catalog management, purchase-order handling, invoices and payments, low-stock alerts, delivery tracking, and supplier analytics.',
      },
      {
        title: 'Supplier Product Management',
        description:
          'Implemented product creation, editing, deletion, stock management, expiry information, Admin approval workflow, pending product monitoring, and synchronization between supplier and Admin inventory records.',
      },
      {
        title: 'Purchase Order Workflow',
        description:
          'Implemented supplier purchase-order approval and rejection logic, stock validation, stock synchronization, automatic invoice generation, initial supplier-payment creation, and Admin notifications.',
      },
      {
        title: 'Two-Stage Supplier Payment Workflow',
        description:
          'Worked on the initial 50% and final 50% supplier payment process, including invoices, payment status tracking, payment receipts, delivery unlocking, supplier notifications, and purchase-order completion.',
      },
      {
        title: 'Delivery Management',
        description:
          'Implemented delivery-status progression from Approved to Packed, In Delivery, Delivered, and Completed, including courier selection, tracking numbers, tracking URLs, and shipment notifications.',
      },
      {
        title: 'Supplier AI Analytics',
        description:
          'Developed analytics for supply recommendations, demand forecasting, payment risk, and restock suggestions using historical invoice data, statistical calculations, and business rules. Integrated Groq as an AI Business Advisor to interpret these calculated results and generate business summaries, priority actions, and watch items.',
      },
      {
        title: 'Admin Dashboard',
        description:
          'Worked on Admin dashboard features including system statistics, recent purchase orders, low-stock monitoring, inventory management, supplier-related workflows, and financial information.',
      },
      {
        title: 'Sales & Financial Analytics',
        description:
          'Implemented analytics using customer orders and supplier payments to calculate revenue, supplier cost, dashboard profit, profit margin, monthly trends, top products, supplier spending, and payment analysis.',
      },
      {
        title: 'AI Sales Forecasting',
        description:
          'Worked on inventory forecasting using historical customer-order data to estimate future demand and stock risk, with Groq used to provide understandable inventory recommendations.',
      },
      {
        title: 'Full-Stack Integration',
        description:
          'Integrated React frontend modules with NestJS REST APIs, Firebase Authentication, Cloud Firestore, external AI services, notifications, and PDF-generation services.',
      },
    ],

    keyFeatures: [
      'Customer, Pharmacist, Supplier, and Admin role-based modules',
      'Firebase Authentication and protected application workflows',
      'Prescription upload and pharmacist verification',
      'Product approval and inventory management',
      'Customer ordering, checkout, payment, and delivery tracking',
      'Supplier purchase-order and procurement workflow',
      'Initial 50% and final 50% supplier payment process',
      'Supplier invoice and payment tracking',
      'Low-stock monitoring and notifications',
      'Sales and financial analytics',
      'AI-assisted sales forecasting',
      'Supplier AI analytics and Groq Business Advisor',
      'Pinecone semantic product search',
      'PayHere online payment integration',
      'PDF invoice and analytics report generation',
      'React web application and React Native mobile application',
    ],
  },

  /* =======================================================
     2. UI/UX — MEDICAREX MOBILE APP
  ======================================================= */

  {
    id: 2,
    cover: cover2,

    title: 'MediCareX Mobile App — UI/UX Design',

    category: 'Design',

    icon: Smartphone,

    stack: [
      'Figma',
      'Mobile UI/UX',
      'Interactive Prototype',
      'User Flows',
    ],

    year: '2026',

    status: 'Completed',

    prototype:
      'https://www.figma.com/proto/biQgcNlNtG7w9NcD4u2Mjl/SE-project?node-id=292-197&t=sApPpvaXO8H0BMWy-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=292%3A197&show-proto-sidebar=1',

    description:
      'Interactive mobile application UI/UX prototype designed for the MediCareX second-year software project.',

    overview:
      'This Figma prototype was designed for the mobile side of the MediCareX pharmacy platform. The design focuses on creating a clear and accessible experience for customers interacting with pharmacy services through a mobile device.',

    keyFeatures: [
      'Mobile-first interface design',
      'Interactive Figma prototype',
      'Structured pharmacy user flows',
      'Reusable UI components',
      'Customer-focused navigation',
      'Consistent MediCareX design language',
      'Responsive mobile layouts',
    ],
  },

  /* =======================================================
     3. UI/UX — SUPPLIER DASHBOARD
  ======================================================= */

  {
    id: 3,
    cover: cover3,

    title: 'MediCareX Supplier Dashboard — UI/UX Design',

    category: 'Design',

    icon: Layers,

    stack: [
      'Figma',
      'Dashboard Design',
      'UI/UX',
      'Interactive Prototype',
    ],

    year: '2026',

    status: 'Completed',

    prototype:
      'https://www.figma.com/proto/8NwFWMtgfgRxe9NxC0riQC/Supplier-Dashboard?node-id=2-4&p=f&t=yZf2uInyY1GhCRSn-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A4',

    description:
      'Interactive supplier dashboard prototype designed for the MediCareX second-year software project.',

    overview:
      'This prototype focuses on the supplier experience within MediCareX. It was designed to provide suppliers with a clear interface for monitoring purchase orders, products, deliveries, payments, and other supply-chain activities.',

    keyFeatures: [
      'Supplier dashboard interface',
      'Purchase-order management screens',
      'Product management UI',
      'Delivery-status design',
      'Invoice and payment interfaces',
      'Dashboard navigation structure',
      'Reusable components and layouts',
    ],
  },

  /* =======================================================
     4. RAPID COMPOST MAKER
  ======================================================= */

  {
    id: 4,
    cover: cover4,

    title: 'Rapid Compost Maker',

    category: 'Hardware',

    icon: Zap,

    stack: [
      'ESP32',
      'DHT11',
      'MQ-135',
      'Arduino IDE',
    ],

    year: '2023',

    status: 'Completed',

    description:
      'An IoT-based composting system that monitors temperature, humidity, and gas levels in real time to optimize the composting process.',

    overview:
      'This first-year hardware project demonstrates how IoT technology can be applied to environmental solutions. By combining hardware sensors with real-time monitoring, the system provides users with useful information to improve the composting process and reduce organic waste.',

    keyFeatures: [
      'ESP32-based IoT implementation',
      'Temperature monitoring',
      'Humidity monitoring',
      'Gas-level monitoring',
      'Real-time sensor readings',
      'Environment-focused solution',
    ],
  },

  /* =======================================================
     5. CAFFEETTO
  ======================================================= */

  {
    id: 5,
    cover: cover5,

    title: 'Caffeetto — Coffee Shop Website',

    category: 'Web',

    icon: Coffee,

    stack: [
      'PHP',
      'HTML',
      'CSS',
      'JavaScript',
    ],

    year: '2023',

    status: 'Completed',

    description:
      'A full-stack website for a local coffee shop featuring a dynamic menu, online ordering system, and Admin functionality.',

    overview:
      'This project demonstrates how web technologies can support the digital operations of a small business. Customers can browse available products and interact with the website through an accessible online interface.',

    keyFeatures: [
      'Coffee-shop product/menu browsing',
      'Responsive user interface',
      'Online ordering functionality',
      'JavaScript-based interactions',
      'PHP-based backend functionality',
      'Administrative functionality',
    ],
  },

  /* =======================================================
     6. FLUTTER MOBILE APP
  ======================================================= */

  {
    id: 6,
    cover: cover6,

    title: 'Flutter Mobile App',

    category: 'Mobile',

    icon: Smartphone,

    stack: [
      'Flutter',
      'Dart',
      'Firebase',
    ],

    year: '2023',

    status: 'Completed',

    description:
      'A cross-platform mobile application built with Flutter featuring Firebase integration, authentication, and a clean user interface.',

    overview:
      'This mobile application demonstrates cross-platform mobile development using Flutter and Dart together with Firebase services.',

    keyFeatures: [
      'Cross-platform mobile development',
      'Firebase integration',
      'Authentication',
      'Reusable Flutter widgets',
      'Responsive mobile interface',
    ],
  },

  /* =======================================================
     7. APP UI/UX DESIGN
  ======================================================= */

  {
    id: 7,
    cover: cover7,

    title: 'App UI/UX Design',

    category: 'Design',

    icon: Layers,

    stack: [
      'Figma',
      'Prototyping',
      'User Research',
    ],

    year: '2023',

    status: 'Completed',

    description:
      'A UI/UX design project including wireframes, reusable design components, and an interactive prototype.',

    overview:
      'This project focuses on applying user-centered UI/UX design principles through wireframes, reusable components, layout consistency, and interactive prototyping.',

    keyFeatures: [
      'Wireframe design',
      'Interactive prototyping',
      'Reusable UI components',
      'User-centered design',
      'Visual consistency',
    ],
  },

  /* =======================================================
     8. PET SHOP
  ======================================================= */

  {
    id: 8,
    cover: cover8,

    title: 'PetShop — E-Commerce Platform',

    category: 'Web',

    icon: ShoppingCart,

    stack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
    ],

    year: '2024',

    status: 'Completed',

    description:
      'A full-stack e-commerce platform for pet products with RESTful APIs, shopping-cart management, orders, contact handling, and recurring subscriptions.',

    overview:
      'PetShop is a personal full-stack practice project created to strengthen my experience with React, Node.js, Express, MongoDB, and REST API development. The system contains multiple backend modules and a responsive customer-facing interface.',

    keyFeatures: [
      '23 RESTful API endpoints',
      'User management',
      'Product management',
      'Order management',
      'Contact module',
      'Recurring product subscriptions',
      'React Context API cart management',
      'MongoDB and Mongoose backend',
      'Responsive React interface',
    ],
  },

  /* =======================================================
     9. DIGIX
  ======================================================= */

  {
    id: 9,
    cover: cover9,

    title: 'DigiX — Pet Project',

    category: 'Web',

    icon: PawPrint,

    stack: [
      'JavaScript',
      'HTML',
      'CSS',
    ],

    year: '2024',

    status: 'Completed',

    description:
      'A JavaScript-driven personal project exploring dynamic UI interactions and clean frontend structuring.',

    overview:
      'DigiX was created as a personal practice project to experiment with JavaScript-driven interactions, responsive layouts, and maintainable frontend structures without relying on a large frontend framework.',

    keyFeatures: [
      'Vanilla JavaScript development',
      'Dynamic UI interactions',
      'Responsive layout',
      'Clean frontend structure',
      'Live web deployment',
    ],
  },

  /* =======================================================
     10. PORTFOLIO
  ======================================================= */

  {
    id: 10,
    cover: cover10,

    title: 'Portfolio Website',

    category: 'Web',

    icon: Globe,

    stack: [
      'React',
      'Tailwind CSS',
      'GitHub Pages',
    ],

    year: '2024',

    status: 'Completed',

    description:
      'A personal developer portfolio built using React and Tailwind CSS to showcase projects, technical skills, and professional experience.',

    overview:
      'This portfolio demonstrates component-based frontend development with React and utility-first styling using Tailwind CSS. It provides a central location for showcasing my software-development work and design projects.',

    keyFeatures: [
      'Responsive portfolio design',
      'React component architecture',
      'Tailwind CSS styling',
      'Project filtering',
      'Interactive project details',
      'GitHub integration',
    ],
  },

  /* =======================================================
     11. STUDY HELPER BOT
  ======================================================= */

  {
    id: 11,
    cover: cover11,

    title: 'Study Helper Bot',

    category: 'Web',

    icon: BrainCircuit,

    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vercel AI SDK',
      'Groq',
      'Zod',
    ],

    year: '2026',

    status: 'Completed',

    liveDemo: 'https://study-helper-chat-bot.vercel.app/',

    description:
      'An AI-powered study workspace that turns questions and notes into active learning through a streaming concept tutor, generated quizzes, and AI-graded short-answer practice.',

    overview:
      'Study Helper Bot is a Next.js application built to help learners actively engage with their study material. It offers three modes: an Ask & Explain chat tutor that streams focused explanations, a Quiz Me mode that generates five multiple-choice questions with explanations from pasted notes, and a Short Answer mode that generates an open-ended question and grades the user\'s response with a 0–100 score and feedback. All AI generation is powered by Groq models through the Vercel AI SDK, with Zod schemas validating structured quiz, question, and grading responses.',

    keyFeatures: [
      'Streaming AI tutor for focused concept explanations',
      'Auto-generated 5-question multiple-choice quizzes from notes',
      'AI-graded short-answer practice with 0-100 scoring and feedback',
      'In-session progress tracking for quizzes and accuracy',
      'Markdown-rendered tutor responses',
      'Built with Next.js App Router, React 19, and TypeScript',
      'Structured AI outputs validated with Zod schemas',
    ],
  },

  /* =======================================================
     12. DEVELOP — AI IMAGE GENERATOR
  ======================================================= */

  {
    id: 12,
    cover: cover12,

    title: 'Exposure - AI Image Generator',

    category: 'Web',

    icon: ImagePlus,

    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Pollinations AI',
      'Groq',
      'Stripe',
    ],

    year: '2026',

    status: 'Completed',

    liveDemo: 'https://ai-image-generator-omega-three.vercel.app/',

    description:
      'An AI image generator built with Next.js where users describe an image, pick a style and aspect ratio, and generate it with Pollinations AI, with saved galleries, prompt enhancement, and credit-based payments.',

    overview:
      'Develop is a Next.js 16 application that turns text prompts into images using the Pollinations AI flux model, with a choice of six visual styles and three output sizes. Signed-in users authenticate through Supabase and get a personal gallery where generated images are saved for later regeneration or deletion. A Groq-powered "Enhance" action can expand a rough prompt into a richer one before generation. Each user starts with a credit balance that is spent per generation, and additional credits can be purchased in one-time packs through Stripe Checkout, with balances updated server-side by a verified Stripe webhook.',

    keyFeatures: [
      'Six selectable styles: Realistic, Anime, Oil Painting, Cartoon, Cyberpunk, and Watercolor',
      'Square, portrait, and landscape output sizes',
      'AI prompt enhancement powered by Groq',
      'Personal saved gallery with regeneration and delete/clear actions',
      'Email/password authentication via Supabase',
      'Credit balance and profile usage statistics',
      'One-time credit packs purchased through Stripe Checkout',
      'Server-verified Stripe webhook for reliable credit top-ups',
      'Light and dark theme support',
    ],
 
  },

/* =======================================================
     13. CRAVEAPP — RECIPE DISCOVERY & COOKING ASSISTANT
  ======================================================= */

  {
    id: 13,
    cover: cover13,

    title: 'CraveApp — AI-Powered Recipe & Cooking Assistant',

    category: 'Mobile',

    icon: Smartphone,

    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'React Navigation',
      'React Hook Form',
      'Zod',
      'Firebase',
      'Cloud Firestore',
      'TheMealDB API',
      'AsyncStorage',
      'Expo SecureStore',
      'Node.js',
      'Express',
      'Groq AI',
      'Jest',
    ],

    status: 'Completed',

    role: 'Individual Academic Project',

    github: 'https://github.com/gayangidevindi/CraveApp',

    description:
      'A cross-platform recipe discovery and cooking assistant that helps users explore cuisines, save favourite meals, plan their weekly menu, manage shopping lists, and get AI-assisted cooking guidance.',

    overview:
      'CraveApp is an individual mobile application project developed using React Native, Expo and TypeScript. It integrates TheMealDB REST API for recipe discovery, search, category and cuisine filtering, and ingredient-based exploration. Users can access detailed recipes, check off ingredients, follow interactive cooking instructions, manage favourites, plan meals and prepare shopping lists. The application uses Redux Toolkit and RTK Query for centralised state and API management, local persistence and offline recipe caching, and Firebase and Cloud Firestore for account-related functionality. A Node.js and Express backend integrates Groq AI to provide a conversational cooking assistant without exposing the API key in the mobile client. The app also includes light and dark themes, editable profiles and automated unit tests.',

    keyFeatures: [
      'Email/password registration, login, form validation and session restoration',
      'Recipe discovery and debounced search using TheMealDB REST API',
      'Category and cuisine exploration, random meals and ingredient-based search',
      'Recipe details with ingredients, measurements and interactive cooking instructions',
      'Cooking mode with step navigation and cooking timers',
      'Ingredient checklists, saved favourites and recently viewed recipes',
      'Weekly meal planning and shopping list management',
      'Groq AI cooking chatbot through a Node.js and Express backend',
      'Offline recipe caching, network monitoring and persistent local storage',
      'Editable user profiles, profile photos and persisted light/dark themes',
      'Firebase and Cloud Firestore integration for account-related data',
      'Responsive Android and web experience with reusable UI components',
      'Automated unit tests for authentication, state, storage and API utilities',
    ],
  },

  
];

/* =========================================================
   PROJECT DETAILS COMPONENT
========================================================= */

const tabIcons = {
  Overview: Layers,
  'Key Features': CheckCircle2,
  'My Contribution': Crown,
  Technologies: Code2,
  Architecture: Database,
  Challenges: ShieldCheck,
};

const featureIcons = [Zap, CheckCircle2, ShieldCheck, Layers, Database, BrainCircuit];

function groupTechnologies(stack = []) {
  const groups = {
    Frontend: [],
    Backend: [],
    Database: [],
    AI: [],
    Design: [],
    Integrations: [],
  };
  const frontend = /react|vite|tailwind|flutter|dart|next\.js|expo|typescript|javascript|html|css|redux|navigation|hook form/i;
  const backend = /nestjs|node\.js|express|php|rest|api|arduino|esp32/i;
  const database = /firebase|firestore|mongo|mongoose|supabase|asyncstorage|securestore|pinecone/i;
  const ai = /groq|ai|pollinations|forecast|zod/i;
  const design = /figma|ui\/ux|prototype|wireframe/i;

  stack.forEach((tech) => {
    if (design.test(tech)) groups.Design.push(tech);
    else if (ai.test(tech)) groups.AI.push(tech);
    else if (database.test(tech)) groups.Database.push(tech);
    else if (backend.test(tech)) groups.Backend.push(tech);
    else if (frontend.test(tech)) groups.Frontend.push(tech);
    else groups.Integrations.push(tech);
  });

  return Object.entries(groups).filter(([, items]) => items.length);
}

function TabBar({ tabs, activeTab, onChange }) {
  return (
    <nav aria-label="Project sections" className="overflow-x-auto border-b border-[#2a2a3a] bg-[#0a0a0f]/95 px-3 md:px-6">
      <div className="flex min-w-max gap-1">
        {tabs.map((tab) => {
          const Icon = tabIcons[tab] || Layers;
          const active = tab === activeTab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onChange(tab)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex items-center gap-2 px-3 py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 md:px-4 ${
                active ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon size={16} />
              {tab}
              {active && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-orange-500" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Pagination({ page, pageCount, onPageChange, label = 'Page' }) {
  if (pageCount <= 1) return null;
  return (
    <div className="flex items-center gap-2" aria-label={`${label} pagination`}>
      {Array.from({ length: pageCount }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onPageChange(index)}
          aria-label={`${label} ${index + 1}`}
          aria-current={page === index ? 'page' : undefined}
          className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
            page === index ? 'w-6 bg-orange-500' : 'w-2.5 bg-[#3a3a48] hover:bg-slate-500'
          }`}
        />
      ))}
    </div>
  );
}

function ModernProjectDetails({ project, projects, onClose, onSelectProject }) {
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const [activeTab, setActiveTab] = useState('Overview');
  const [page, setPage] = useState(0);
  const [selectedContribution, setSelectedContribution] = useState(0);
  const [selectedChallenge, setSelectedChallenge] = useState(0);

  const tabs = useMemo(() => {
    const available = ['Overview'];
    if (project.keyFeatures?.length || project.fullProjectDetails?.length) available.push('Key Features');
    if (project.contribution?.length) available.push('My Contribution');
    if (project.stack?.length) available.push('Technologies');
    if (project.id === 1) available.push('Architecture', 'Challenges');
    return available;
  }, [project]);

  useEffect(() => {
    setActiveTab('Overview');
    setPage(0);
    setSelectedContribution(0);
    setSelectedChallenge(0);
  }, [project.id]);

  useEffect(() => {
    setPage(0);
  }, [activeTab]);

  useEffect(() => {
    closeRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const projectIndex = projects.findIndex((item) => item.id === project.id);
  const navigateProject = (offset) => {
    const nextIndex = (projectIndex + offset + projects.length) % projects.length;
    onSelectProject(projects[nextIndex]);
  };

  const features = useMemo(() => {
    const combined = [];
    [
      ...(project.fullProjectDetails || []),
      ...(project.keyFeatures || []),
    ].forEach((item) => {
      if (!combined.includes(item)) combined.push(item);
    });
    return combined;
  }, [project]);

  const featurePageSize = 6;
  const featurePageCount = Math.ceil(features.length / featurePageSize);
  const visibleFeatures = features.slice(page * featurePageSize, (page + 1) * featurePageSize);

  const challenges = [
    'Maintained consistency across purchaseOrders, products, adminProducts, payments, invoices, and notifications.',
    'Implemented the two-stage supplier payment workflow: initial 50%, delivery unlock, final 50%, and completion.',
    'Synchronized supplier inventory with Admin inventory and approval workflows.',
    'Combined historical data, statistical rules, and Groq explanations for practical analytics.',
    'Secured NestJS APIs with Firebase authentication tokens and protected role workflows.',
    'Managed real-time Firestore workflows for notifications, pending products, and stock where applicable.',
    'Integrated frontend, backend, Firestore, AI APIs, payments, PDF generation, and deployment environments.',
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex h-[100dvh] items-center justify-center bg-black/85 p-2 backdrop-blur-md sm:p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
        className="flex h-[94vh] w-full max-w-[96rem] flex-col overflow-hidden rounded-2xl border border-[#2a2a3a] bg-[#0a0a0f] shadow-2xl shadow-black/60"
      >
        <header className="flex items-center justify-between gap-4 border-b border-[#2a2a3a] bg-[#0d0d14]/95 px-4 py-3 md:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{project.title}</p>
            <p className="text-xs text-slate-500">{project.category} · {project.year || 'Year not specified'}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[#2a2a3a] text-slate-400 hover:border-orange-500/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500" aria-label="Close project details">
            <X size={19} />
          </button>
        </header>

        <TabBar tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        <main className="project-section-enter min-h-0 flex-1 overflow-y-auto" key={activeTab}>
          {activeTab === 'Overview' && (
            <div className="grid gap-4 p-4 md:grid-cols-[minmax(0,1.45fr)_minmax(18rem,.55fr)] md:p-6">
              <section className="grid min-h-[21rem] content-between overflow-hidden rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-4 md:p-6">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">Project showcase</p>
                  <h1 className="max-w-4xl text-2xl font-bold leading-tight text-white md:text-4xl">{project.title}</h1>
                  <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-400 md:text-base">{project.overview || project.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"><ExternalLink size={16} />Live Demo</a>}
                  {project.prototype && <a href={project.prototype} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#0d0d14] px-4 py-2.5 text-sm font-semibold text-slate-300 hover:border-orange-500/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"><FaFigma />Prototype</a>}
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-[#2a2a3a] bg-[#0d0d14] px-4 py-2.5 text-sm font-semibold text-slate-300 hover:border-orange-500/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"><FaGithub />GitHub</a>}
                </div>
              </section>

              {project.cover && (
                <section className="flex min-h-[21rem] items-center justify-center rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-3 md:p-5">
                  <img src={project.cover} alt={`${project.title} project preview`} className="max-h-[32rem] w-full object-contain" />
                </section>
              )}

              <section className="grid gap-3 rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-4 sm:grid-cols-2 md:p-5">
                {[['Category', project.category], ['Year', project.year || 'Not specified'], ['Status', project.status || 'Completed'], ['Role', project.role || 'Individual Project']].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-[#2a2a3a] bg-[#0d0d14] p-3">
                    <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-200">{value}</p>
                  </div>
                ))}
              </section>
              <section className="rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-4 md:p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Technology preview</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack?.slice(0, 8).map((tech) => <span key={tech} className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-300">{tech}</span>)}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'Key Features' && (
            <div className="flex h-full flex-col p-4 md:p-6">
              <div className="grid flex-1 content-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {visibleFeatures.map((feature, index) => {
                  const Icon = featureIcons[(page * featurePageSize + index) % featureIcons.length];
                  return (
                    <article key={feature} className="rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-5 transition hover:-translate-y-1 hover:border-orange-500/40">
                      <Icon size={22} className="mb-4 text-orange-400" />
                      <p className="text-sm leading-6 text-slate-300">{feature}</p>
                    </article>
                  );
                })}
              </div>
              <div className="flex justify-center pt-5"><Pagination page={page} pageCount={featurePageCount} onPageChange={setPage} label="Feature page" /></div>
            </div>
          )}

          {activeTab === 'My Contribution' && (
            <div className="grid h-full gap-4 p-4 md:grid-cols-[minmax(18rem,.55fr)_minmax(0,1.45fr)] md:p-6">
              <div className="max-h-full overflow-y-auto pr-1">
                {project.contribution.map((item, index) => (
                  <button key={item.title} type="button" onClick={() => setSelectedContribution(index)} className={`mb-3 w-full rounded-xl border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${selectedContribution === index ? 'border-orange-500/60 bg-orange-500/10' : 'border-[#2a2a3a] bg-[#16161f] hover:border-slate-600'}`}>
                    <p className="font-semibold text-white">{item.title}</p>
                  </button>
                ))}
              </div>
              {project.contribution[selectedContribution] && (
                <section className="rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-5 md:p-8">
                  <Crown className="mb-5 text-orange-400" size={28} />
                  <h2 className="text-2xl font-bold text-white">{project.contribution[selectedContribution].title}</h2>
                  <p className="mt-5 text-base leading-8 text-slate-300">{project.contribution[selectedContribution].description}</p>
                </section>
              )}
            </div>
          )}

          {activeTab === 'Technologies' && (
            <div className="grid content-start gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3 md:p-6">
              {groupTechnologies(project.stack).map(([group, items]) => (
                <section key={group} className="rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-5">
                  <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-orange-400">{group}</h2>
                  <div className="flex flex-wrap gap-2">{items.map((tech) => <span key={tech} className="rounded-lg border border-[#343445] bg-[#0d0d14] px-3 py-2 text-sm text-slate-300">{tech}</span>)}</div>
                </section>
              ))}
            </div>
          )}

          {activeTab === 'Architecture' && project.id === 1 && (
            <div className="p-4 md:p-6">
              <p className="mb-5 max-w-3xl text-sm leading-7 text-slate-400">The project uses authenticated NestJS REST APIs and direct Firestore access depending on the module.</p>
              <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
                {[
                  ['Clients', 'React, Vite, React Native & Expo'],
                  ['Services', 'NestJS REST APIs'],
                  ['Data', 'Firebase Authentication & Cloud Firestore'],
                  ['Integrations', 'Groq, Pinecone & PayHere'],
                ].map(([title, text], index) => (
                  <React.Fragment key={title}>
                    <section className="flex min-h-36 flex-col justify-center rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-5">
                      <h2 className="font-semibold text-white">{title}</h2>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
                    </section>
                    {index < 3 && <div className="hidden items-center text-xl text-orange-500 lg:flex">→</div>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Challenges' && project.id === 1 && (
            <div className="grid h-full gap-4 p-4 md:grid-cols-[minmax(18rem,.55fr)_minmax(0,1.45fr)] md:p-6">
              <div className="max-h-full overflow-y-auto pr-1">
                {challenges.map((challenge, index) => (
                  <button key={challenge} type="button" onClick={() => setSelectedChallenge(index)} className={`mb-3 w-full rounded-xl border p-4 text-left text-sm leading-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${selectedChallenge === index ? 'border-orange-500/60 bg-orange-500/10 text-white' : 'border-[#2a2a3a] bg-[#16161f] text-slate-300 hover:border-slate-600'}`}>
                    Challenge {index + 1}
                  </button>
                ))}
              </div>
              <section className="rounded-2xl border border-[#2a2a3a] bg-[#16161f] p-5 md:p-8">
                <ShieldCheck className="mb-5 text-orange-400" size={28} />
                <h2 className="text-xl font-bold text-white">Challenge {selectedChallenge + 1}</h2>
                <p className="mt-5 text-base leading-8 text-slate-300">{challenges[selectedChallenge]}</p>
              </section>
            </div>
          )}
        </main>

        <footer className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-t border-[#2a2a3a] bg-[#0d0d14]/95 px-3 py-3 md:px-6">
          <button type="button" onClick={() => navigateProject(-1)} className="justify-self-start rounded-lg border border-[#2a2a3a] px-3 py-2 text-sm font-semibold text-slate-300 hover:border-orange-500/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">← Previous</button>
          <p className="text-xs font-semibold text-slate-500">{projectIndex + 1} / {projects.length}</p>
          <button type="button" onClick={() => navigateProject(1)} className="justify-self-end rounded-lg border border-[#2a2a3a] px-3 py-2 text-sm font-semibold text-slate-300 hover:border-orange-500/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">Next →</button>
        </footer>
      </div>
    </div>,
    document.body
  );
}

export default function ProjectDetails({
  project,
  onClose,
  onSelectProject,
}) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
  }, [onClose]);

  if (!project) return null;

  return (
    <ModernProjectDetails
      project={project}
      projects={projectsData}
      onClose={onClose}
      onSelectProject={onSelectProject}
    />
  );
}
