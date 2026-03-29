import { Project, SkillGroup, MetadataItem, FileSystemItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'PROJECT_01',
    title: 'NEURAL_DASH_v2',
    description: 'High-frequency data visualization engine built with React and WebGL for real-time telemetry tracking.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuk_jqQ6tWA3g2ApdTgcqWm4Cj5X5DpfPOwQfnB2jazDtVYBp96aAjbDlJyHgf7Cl4k-BtC7m_5yTRWWlWZMKzLdWEBFbeOYp4r_ce0v-P4veN7F8vSeh1AT_36i3V6MNoFHf2TmH0XC5dy82sckGjnWjJrDk52_auOY8gofS5Oh81Er7RuMJRQ48CTSfYTxt8J5xqXGVMlsScu-Of2UvKhSECquQeARSw1JKEGb5tnmtbxb5IcCNNm0SNi9fcL3dDhF4j1eQjwFw',
    tags: ['React', 'Three.js', 'Fastify'],
    color: 'secondary'
  },
  {
    id: 'PROJECT_02',
    title: 'GEOS_ARCHITECT',
    description: 'Geospatial analysis tool for urban planning leveraging server-side rendered 3D environments.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbbDCFRFTZfa6EvwO6NkEnsfZBUBPMzF8vo5jS0ccRrUcGIlxbDU6pKT9KS16M9lleDf8WDiGoXN_kBt3fe8RQHCMRGG7tINTp1x34t7KVUFOMqnbYmyjU9PhOqV4qClCsYfSCiagFsJjmyNbI8z7h064aJPkrHCee2Bun4CD5jS3tr4uY0pfqOj3BZy_G1GIsnpXDEjk8dzDhQe38rvuD7xuEn9fyszqRb6USvHd-ymhYgHRybJonGHgUp8ruWy6utQu8NtEKp-Q',
    tags: ['Next.js', 'Rust', 'WASM'],
    color: 'primary'
  }
];

export const SKILLS: SkillGroup[] = [
  { category: 'languages', items: ['TypeScript', 'Rust', 'GLSL', 'Python', 'C++'] },
  { category: 'frameworks', items: ['React', 'Next.js', 'Tailwind', 'Three.js', 'Framer Motion'] },
  { category: 'architecture', items: ['Micro-frontends', 'State Machines', 'Serverless', 'Event-Driven'] },
  { category: 'tools', items: ['Vite', 'Docker', 'Figma', 'Kubernetes', 'Git'] }
];

export const SYSTEM_LOGS = [
  { timestamp: '2026-03-29 08:42:11', level: 'INFO', message: 'Kernel initialized successfully.' },
  { timestamp: '2026-03-29 08:42:15', level: 'SUCCESS', message: 'Neural network uplink established.' },
  { timestamp: '2026-03-29 08:43:02', level: 'WARN', message: 'Sub-optimal memory allocation in Project_01.' },
  { timestamp: '2026-03-29 08:44:18', level: 'INFO', message: 'Geospatial data sync complete.' },
  { timestamp: '2026-03-29 08:45:00', level: 'SUCCESS', message: 'Security hash verified: SHA-256.' },
];

export const TECH_STACK_DETAILS = [
  { name: 'Frontend', items: ['React 19', 'TypeScript 5.8', 'Tailwind CSS 4', 'Motion'] },
  { name: 'Backend', items: ['Node.js', 'Express', 'Rust (WASM)', 'Python'] },
  { name: 'Infrastructure', items: ['Docker', 'Google Cloud', 'Vercel', 'GitHub Actions'] },
];

export const FILE_SYSTEM: FileSystemItem[] = [
  { id: 'root', name: 'root', type: 'folder', children: ['projects', 'skills', 'logs', 'bio.txt', 'pitch.txt', 'resume.md'] },
  { id: 'projects', name: 'projects', type: 'folder', parent: 'root', children: ['neural_dash.md', 'geos_architect.md'] },
  { id: 'skills', name: 'skills', type: 'folder', parent: 'root', children: ['languages.json', 'frameworks.json'] },
  { id: 'logs', name: 'logs', type: 'folder', parent: 'root', children: ['system.log', 'auth.log'] },
  { id: 'bio.txt', name: 'bio.txt', type: 'file', parent: 'root', content: 'Senior Frontend Architect specializing in high-performance reactive interfaces...' },
  { id: 'pitch.txt', name: 'pitch.txt', type: 'file', parent: 'root', content: 'I am a Senior Frontend Architect with 8+ years of experience building high-performance, data-intensive web applications. I specialize in bridging the gap between complex backend systems and intuitive, reactive user interfaces.' },
  { id: 'resume.md', name: 'resume.md', type: 'file', parent: 'root', content: '# RESUME - ARCHITECT\n\n## SUMMARY\nSenior Frontend Architect with 8+ years experience...\n\n## EXPERIENCE\n- Neural Systems (2022-Present)\n- Geospatial Dynamics (2019-2022)\n\n## SKILLS\nReact, TypeScript, Rust, WebGL, Node.js' },
  { id: 'neural_dash.md', name: 'neural_dash.md', type: 'file', parent: 'projects', content: 'High-frequency data visualization engine...' },
  { id: 'geos_architect.md', name: 'geos_architect.md', type: 'file', parent: 'projects', content: 'Geospatial analysis tool for urban planning...' },
];

export const METADATA: MetadataItem[] = [
  {
    icon: 'terminal',
    title: 'Kernel Status',
    description: 'v2.4.0-stable build 829. React 18 / Next 14 core engine running at optimal efficiency.',
    color: 'text-tertiary'
  },
  {
    icon: 'map-pin',
    title: 'Geospatial Uplink',
    description: 'Operational from Silicon Valley, CA. Synchronized to UTC-8 Pacific Standard Time.',
    color: 'text-secondary'
  },
  {
    icon: 'shield-check',
    title: 'Security Hash',
    description: 'SHA-256 certified projects. All source code is version controlled and audited.',
    color: 'text-primary'
  }
];
