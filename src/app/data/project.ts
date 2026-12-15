


export interface Project {
    title : string;
    tagline: string;
    description: string;
    highlights: string[];
    tech: string[];
    type: string;
    links: {label: string; url: string} [];
}

export const PROJECTS: Project[] = [
    {
    title: 'Task Manager',
    tagline: 'Full-stack Angular app with a REST API and database',
    description:
      'Create and organize tasks by priority, status, category and due date. ' +
      'Tasks are stored in a database so they persist between sessions.',
    highlights: [
      'Angular + TypeScript front end',
      'REST API built with Node.js and Express',
      'MariaDB for persistent task storage',
    ],
    tech: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MariaDB', 'SQL'],
    type: 'Personal project',
    links: [
      { label: 'GitHub repo', url: 'https://github.com/chaps37/angular-task-manager' },
    ],
  },

  {
    title: 'Department Store E-Commerce',
    tagline: 'Team project: online store with checkout and invoices',
    description:
      'A team-built e-commerce web application where customers browse products, ' +
      'fill a cart, check out and receive an invoice. Accounts and sign-in are ' +
      'stored in a SQL database.',
    highlights: [
      'Product browsing, shopping cart and checkout',
      'Delivery and invoice generation',
      'User sign-in and account details stored in a SQL database',
    ],
    tech: ['JavaScript', 'PHP', 'MySQL', 'HTML', 'CSS'],
    type: 'University team project',
    links: [
      {
        label: 'Project report (PDF)',
        url: 'https://chaps37.github.io/portfolio-projects-/Departamental%20Store%20Report.pdf',
      },
    ],
  },

  {
     title: 'Tattoo & Piercing Booking System',
     tagline: 'Full-stack appointment booking and management system',
     description:
     'A web-based booking system designed for a tattoo and piercing ' +
     'artist. Clients can browse services, view available dates and ' +
     'time slots, and submit appointment requests. The artist can ' +
     'manage availability and review, approve, reject, or propose ' +
     'alternative appointment times. Currently in development.',
     highlights: [
     'Angular + TypeScript frontend',
     'Spring Boot REST API for backend services',
     'PostgreSQL relational database',
     'Artist-managed appointment availability',
     'Appointment request and approval workflow',
     'Service-specific scheduling and booking rules',
     'Deposit tracking and temporary appointment holds',
    ],
     tech: [
     'Angular',
     'TypeScript',
     'Java',
     'Spring Boot',
     'PostgreSQL'
    ],
    type: 'Personal project (in progress)',
    links: [
        { label: 'GitHub repo', url: '[your repo URL]' },
     ],
    },
]
