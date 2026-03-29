import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Cpu, 
  MemoryStick, 
  Settings, 
  Home, 
  Code2, 
  Cpu as Memory, 
  MessageSquare, 
  ListTodo, 
  Lock, 
  MapPin, 
  ShieldCheck, 
  Github, 
  Linkedin, 
  FileText, 
  History,
  FolderOpen,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronRight,
  File,
  Folder,
  Palette,
  X,
  Check,
  Volume2,
  VolumeX,
  Zap,
  Monitor,
  RotateCcw
} from 'lucide-react';
import { PROJECTS, SKILLS, METADATA, SYSTEM_LOGS, TECH_STACK_DETAILS, FILE_SYSTEM } from './constants';
import { audioService } from './services/audioService';

type ViewType = 'home' | 'projects' | 'tech-stack' | 'contact' | 'system-logs' | 'explorer';
type ThemeType = 'cyberpunk' | 'matrix' | 'amber' | 'classic';

interface SentMessage {
  id: string;
  subject: string;
  body: string;
  timestamp: string;
}

const Typewriter = ({ text, speed = 30, onComplete }: { text: string, speed?: number, onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, speed, onComplete]);

  return <span>{displayedText}</span>;
};

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [isBooting, setIsBooting] = useState(true);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [sentMessages, setSentMessages] = useState<SentMessage[]>([]);
  const [cpuUsage, setCpuUsage] = useState(12);
  const [memUsage, setMemUsage] = useState(4.2);
  const [currentPath, setCurrentPath] = useState<string[]>(['root']);
  const [contactForm, setContactForm] = useState({ subject: '', body: '' });
  const [command, setCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [actualHistory, setActualHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestion, setSuggestion] = useState('');
  const [theme, setTheme] = useState<ThemeType>('matrix');
  const [isGlitching, setIsGlitching] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [crtOverlay, setCrtOverlay] = useState(true);
  const [terminalPos, setTerminalPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    audioService.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    // Play boot sound on first interaction
    const handleFirstInteraction = () => {
      audioService.play('boot', 0.2);
      window.removeEventListener('click', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction);
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, []);

  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory, activeView, bootLogs]);

  const triggerGlitch = () => {
    setIsGlitching(true);
    audioService.play('glitch', 0.1);
    setTimeout(() => setIsGlitching(false), 300);
  };

  const changeView = (view: ViewType) => {
    triggerGlitch();
    audioService.play('ui', 0.2);
    setActiveView(view);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    audioService.play('execute', 0.3);
    const cmd = command.trim().toLowerCase();
    setCommandHistory(prev => [...prev, `architect@os:~$ ${command}`]);
    setActualHistory(prev => [command, ...prev]);
    setHistoryIndex(-1);
    setCommand('');
    setSuggestion('');

    switch (cmd) {
      case 'recruiter':
        setCommandHistory(prev => [
          ...prev,
          '--- RECRUITER QUICK START ---',
          'Welcome, talent scout. Use these commands to evaluate this asset:',
          'PITCH      - 30-second value proposition',
          'EXPERIENCE - View professional timeline',
          'SKILLS     - Audit technical stack',
          'PROJECTS   - Review engineering output',
          'ACHIEVEMENTS - Key professional milestones',
          'RESUME     - Secure official documentation',
          'LINKEDIN   - Open professional profile',
          'GITHUB     - View source contributions',
          'HIRE       - Initiate direct communication',
          '-----------------------------'
        ]);
        break;
      case 'pitch':
        setCommandHistory(prev => [
          ...prev,
          '--- THE ELEVATOR PITCH ---',
          'I am a Senior Frontend Architect with 8+ years of experience building',
          'high-performance, data-intensive web applications. I specialize in',
          'bridging the gap between complex backend systems and intuitive,',
          'reactive user interfaces. My goal is to build tools that feel like',
          'extensions of the human mind.',
          '--------------------------'
        ]);
        break;
      case 'achievements':
        setCommandHistory(prev => [
          ...prev,
          '--- KEY ACHIEVEMENTS ---',
          '• Optimized WebGL engine reducing GPU overhead by 35% in Neural_Dash.',
          '• Led migration of legacy monolith to Micro-frontends for 1M+ users.',
          '• Authored internal UI framework used by 50+ developers.',
          '• Reduced TTI (Time to Interactive) by 1.2s across core products.',
          '------------------------'
        ]);
        break;
      case 'linkedin':
        setCommandHistory(prev => [...prev, 'Opening LinkedIn profile...']);
        window.open('https://linkedin.com/in/example', '_blank');
        break;
      case 'github':
        setCommandHistory(prev => [...prev, 'Opening GitHub profile...']);
        window.open('https://github.com/example', '_blank');
        break;
      case 'experience':
        setCommandHistory(prev => [
          ...prev,
          '┌──────────────────────────────────────────────────────────┐',
          '│                PROFESSIONAL EXPERIENCE                   │',
          '├──────────────────────────────────────────────────────────┤',
          '│ 2022 - PRESENT | Senior Frontend Architect               │',
          '│ @ Neural_Systems                                         │',
          '│ > Architecting real-time telemetry dashboards.           │',
          '├──────────────────────────────────────────────────────────┤',
          '│ 2019 - 2022    | Lead UI Engineer                        │',
          '│ @ Geospatial_Dynamics                                    │',
          '│ > Developed 3D urban planning simulation tools.          │',
          '├──────────────────────────────────────────────────────────┤',
          '│ 2017 - 2019    | Full Stack Developer                    │',
          '│ @ Cyber_Solutions                                        │',
          '│ > Built secure fintech API integrations.                 │',
          '└──────────────────────────────────────────────────────────┘'
        ]);
        break;
      case 'help':
        setCommandHistory(prev => [
          ...prev, 
          '--- SYSTEM HELP ---',
          'RECRUITER  - Quick start guide for talent scouts',
          'PITCH      - 30-second elevator pitch',
          'ACHIEVEMENTS - Key professional milestones',
          'WHOAMI     - Display personal profile',
          'PROJECTS   - View engineering portfolio',
          'SKILLS     - List technical capabilities',
          'EXPERIENCE - View professional history',
          'EDUCATION  - View academic background',
          'RESUME     - Download official CV',
          'LINKEDIN   - Open professional profile',
          'GITHUB     - View source contributions',
          'HIRE       - Open recruitment channel',
          'LOGS       - Access system activity logs',
          'SETTINGS   - Open system configuration',
          'CONTACT    - Open secure communication channel',
          'LS         - List files in current directory',
          'CD [dir]   - Change directory (use ".." to go back)',
          'CAT [f]    - Read file content',
          'THEME [t]  - Switch theme (cyberpunk|matrix|amber|classic)',
          'CLEAR      - Wipe terminal history',
          '-------------------'
        ]);
        break;
      case 'skills':
        setCommandHistory(prev => [
          ...prev,
          '--- TECHNICAL CAPABILITIES ---',
          'LANGUAGES:   [ TypeScript, Rust, Go, Python, C++ ]',
          'FRONTEND:    [ React, Next.js, WebGL, Three.js, Tailwind ]',
          'BACKEND:     [ Node.js, GraphQL, PostgreSQL, Redis ]',
          'INFRA:       [ Docker, K8s, AWS, Terraform, CI/CD ]',
          '------------------------------'
        ]);
        changeView('tech-stack');
        break;
      case 'education':
        setCommandHistory(prev => [
          ...prev,
          '--- ACADEMIC BACKGROUND ---',
          'B.S. Computer Science @ Stanford University',
          'M.S. Software Engineering @ MIT (Specialization in Distributed Systems)',
          '---------------------------'
        ]);
        break;
      case 'resume':
        setCommandHistory(prev => [
          ...prev,
          'Downloading resume.pdf...',
          'Link: https://example.com/resume.pdf (Mock Link)'
        ]);
        break;
      case 'hire':
        changeView('contact');
        setCommandHistory(prev => [...prev, 'Opening recruitment channel... Please fill out the form.']);
        break;
      case 'clear':
        setCommandHistory([]);
        break;
      case 'whoami':
        changeView('home');
        break;
      case 'ls':
        const currentFolderId = currentPath[currentPath.length - 1];
        const currentItem = FILE_SYSTEM.find(f => f.id === currentFolderId);
        const children = FILE_SYSTEM.filter(f => currentItem?.children?.includes(f.id));
        setCommandHistory(prev => [...prev, children.map(c => c.name).join('  ')]);
        break;
      case 'projects':
        setCommandHistory(prev => [
          ...prev,
          '--- RECENT PROJECTS ---',
          '1. Neural_Dash: Real-time WebGL telemetry dashboard.',
          '2. Geos_Architect: 3D urban planning simulation tool.',
          '3. Secure_Vault: End-to-end encrypted asset manager.',
          'Type "cd projects" and "ls" to explore files.',
          '-----------------------'
        ]);
        changeView('projects');
        break;
      case 'contact':
        changeView('contact');
        break;
      case 'logs':
        changeView('system-logs');
        break;
      case 'settings':
        setIsSettingsOpen(true);
        audioService.play('ui', 0.3);
        setCommandHistory(prev => [...prev, 'Opening system configuration...']);
        break;
      default:
        if (cmd.startsWith('theme ')) {
          const newTheme = cmd.split(' ')[1] as ThemeType;
          if (['cyberpunk', 'matrix', 'amber', 'classic'].includes(newTheme)) {
            setTheme(newTheme);
            triggerGlitch();
            audioService.play('execute', 0.3);
            setCommandHistory(prev => [...prev, `Theme changed to ${newTheme}`]);
          } else {
            audioService.play('error', 0.3);
            setCommandHistory(prev => [...prev, `Invalid theme: ${newTheme}`]);
          }
        } else if (cmd.startsWith('cd ')) {
          const target = cmd.split(' ')[1];
          if (target === '..') {
            goBack();
            audioService.play('ui', 0.2);
          } else {
            const currentFolderId = currentPath[currentPath.length - 1];
            const currentItem = FILE_SYSTEM.find(f => f.id === currentFolderId);
            const children = FILE_SYSTEM.filter(f => currentItem?.children?.includes(f.id));
            const folder = children.find(c => c.name === target && c.type === 'folder');
            if (folder) {
              navigateToFolder(folder.id);
              changeView('explorer');
              audioService.play('ui', 0.2);
            } else {
              audioService.play('error', 0.3);
              setCommandHistory(prev => [...prev, `cd: no such directory: ${target}`]);
            }
          }
        } else if (cmd.startsWith('cat ')) {
          const target = cmd.split(' ')[1];
          const currentFolderId = currentPath[currentPath.length - 1];
          const currentItem = FILE_SYSTEM.find(f => f.id === currentFolderId);
          const children = FILE_SYSTEM.filter(f => currentItem?.children?.includes(f.id));
          const file = children.find(c => c.name === target && c.type === 'file');
          if (file) {
            setCurrentPath(prev => [...prev, file.id]);
            changeView('explorer');
            audioService.play('ui', 0.2);
          } else {
            audioService.play('error', 0.3);
            setCommandHistory(prev => [...prev, `cat: no such file: ${target}`]);
          }
        } else {
          audioService.play('error', 0.3);
          setCommandHistory(prev => [...prev, `command not found: ${cmd}`]);
        }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestion) {
        setCommand(suggestion);
        setSuggestion('');
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < actualHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCommand(actualHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCommand(actualHistory[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCommand('');
      }
    }
  };

  useEffect(() => {
    const commands = [
      'help', 'clear', 'whoami', 'ls', 'projects', 'contact', 'logs', 'theme', 'cd', 'cat',
      'skills', 'experience', 'education', 'resume', 'hire', 'recruiter', 
      'pitch', 'achievements', 'linkedin', 'github', 'pitch.txt'
    ];
    const currentFolderId = currentPath[currentPath.length - 1];
    const currentItem = FILE_SYSTEM.find(f => f.id === currentFolderId);
    const childrenNames = FILE_SYSTEM.filter(f => currentItem?.children?.includes(f.id)).map(c => c.name);
    
    if (command.trim()) {
      const parts = command.toLowerCase().split(' ');
      const base = parts[0];
      const arg = parts[1];

      if (parts.length === 1) {
        const match = commands.find(c => c.startsWith(base));
        if (match && match !== base) {
          setSuggestion(match);
        } else {
          setSuggestion('');
        }
      } else if (parts.length === 2 && (base === 'cd' || base === 'cat')) {
        const match = childrenNames.find(c => c.startsWith(arg));
        if (match) {
          setSuggestion(`${base} ${match}`);
        } else {
          setSuggestion('');
        }
      } else {
        setSuggestion('');
      }
    } else {
      setSuggestion('');
    }
  }, [command, currentPath]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.terminal-header')) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - terminalPos.x,
        y: e.clientY - terminalPos.y
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setTerminalPos({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        });
      }
    };
    const handleMouseUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  const getThemeColors = () => {
    switch (theme) {
      case 'matrix': return { 
        primary: 'text-green-500', 
        secondary: 'text-green-400', 
        border: 'border-green-900/30', 
        bg: 'bg-[#050505]',
        header: 'bg-[#0a0a0a]',
        accent: 'bg-green-500',
        glow: 'shadow-[0_0_40px_rgba(34,197,94,0.1)]'
      };
      case 'amber': return { 
        primary: 'text-amber-500', 
        secondary: 'text-amber-400', 
        border: 'border-amber-900/30', 
        bg: 'bg-[#0d0800]',
        header: 'bg-[#1a1000]',
        accent: 'bg-amber-500',
        glow: 'shadow-[0_0_40px_rgba(245,158,11,0.05)]'
      };
      case 'classic': return { 
        primary: 'text-white', 
        secondary: 'text-gray-300', 
        border: 'border-gray-700/50', 
        bg: 'bg-[#0a0a0a]',
        header: 'bg-[#1a1a1a]',
        accent: 'bg-white',
        glow: 'shadow-[0_0_40px_rgba(255,255,255,0.05)]'
      };
      default: return { 
        primary: 'text-primary', 
        secondary: 'text-secondary', 
        border: 'border-outline-variant/15', 
        bg: 'bg-surface-container-low',
        header: 'bg-surface-container-highest',
        accent: 'bg-secondary',
        glow: 'shadow-[0_0_40px_rgba(83,221,252,0.05)]'
      };
    }
  };

  const themeColors = getThemeColors();

  useEffect(() => {
    // Load sent messages from local storage
    const saved = localStorage.getItem('architect_os_messages');
    if (saved) setSentMessages(JSON.parse(saved));

    const logs = [
      'ARCHITECT_OS v1.0.0 initializing...',
      'Checking kernel integrity...',
      'Uplink established with Silicon Valley node...',
      'Loading neural assets...',
      'System ready. Access granted.',
      'HINT: TYPE "HELP" TO EXPLORE COMMANDS.'
    ];

    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < logs.length) {
        setBootLogs(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsBooting(false);
          setIsLoaded(true);
          setCommandHistory(prev => [
            ...prev,
            'Welcome to ARCHITECT_OS v1.0.0',
            'Type "help" to see available commands.',
            'RECRUITERS: Type "recruiter" for a quick start guide.',
            '--------------------------------------'
          ]);
        }, 800);
      }
    }, 400);

    // Dynamic stats simulation
    const statsInterval = setInterval(() => {
      setCpuUsage(prev => Math.min(100, Math.max(5, prev + (Math.random() - 0.5) * 5)));
      setMemUsage(prev => Math.min(16, Math.max(2, prev + (Math.random() - 0.5) * 0.1)));
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(statsInterval);
    };
  }, []);

  const handleSend = () => {
    if (!contactForm.subject || !contactForm.body) return;
    
    setIsSending(true);
    setTimeout(() => {
      const newMessage: SentMessage = {
        id: Math.random().toString(36).substr(2, 9),
        subject: contactForm.subject,
        body: contactForm.body,
        timestamp: new Date().toLocaleString()
      };
      
      const updated = [newMessage, ...sentMessages];
      setSentMessages(updated);
      localStorage.setItem('architect_os_messages', JSON.stringify(updated));
      
      setIsSending(false);
      setSendSuccess(true);
      setContactForm({ subject: '', body: '' });
      setTimeout(() => setSendSuccess(false), 3000);
    }, 2000);
  };

  const navigateToFolder = (folderId: string) => {
    setCurrentPath(prev => [...prev, folderId]);
  };

  const goBack = () => {
    if (currentPath.length > 1) {
      setCurrentPath(prev => prev.slice(0, -1));
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <section>
              <div className="flex items-center gap-3 text-secondary mb-4">
                <span className="text-primary-dim opacity-50">architect@os:~$</span>
                <span className="text-secondary">whoami</span>
              </div>
              <div className="pl-6 border-l border-secondary/20 py-2">
                <h1 className="text-3xl lg:text-4xl font-black text-on-surface mb-4 leading-tight tracking-tighter">
                  I weave complex <span className="text-primary-dim">algorithms</span> into <span className="text-secondary">elegant</span> digital experiences.
                </h1>
                <p className="text-on-surface-variant max-w-2xl leading-relaxed text-sm lg:text-base font-body">
                  Senior Frontend Architect specializing in high-performance reactive interfaces and creative engineering. Focused on the intersection of human-centric design and scalable system architecture. Currently pushing the boundaries of WebGL and modern CSS in the Silicon Valley ecosystem.
                </p>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 text-secondary mb-4">
                <span className="text-primary-dim opacity-50">architect@os:~$</span>
                <span className="text-secondary">skills --list --format=json</span>
              </div>
              <div className="pl-6 bg-surface-container-highest/30 rounded-lg p-6 font-headline text-sm border border-outline-variant/10">
                <div className="text-tertiary">{"{"}</div>
                <div className="pl-6">
                  {SKILLS.map((skill, idx) => (
                    <div key={skill.category}>
                      <span className="text-primary">"{skill.category}"</span>: [
                      {skill.items.map((item, i) => (
                        <span key={item}>
                          <span className="text-secondary">"{item}"</span>
                          {i < skill.items.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                      ]{idx < SKILLS.length - 1 ? ',' : ''}
                    </div>
                  ))}
                </div>
                <div className="text-tertiary">{"}"}</div>
              </div>
            </section>
          </motion.div>
        );
      case 'projects':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-secondary mb-4">
              <span className="text-primary-dim opacity-50">architect@os:~$</span>
              <span className="text-secondary">projects --latest</span>
            </div>
            <div className="pl-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative group/card rounded-xl overflow-hidden bg-surface-container border border-outline-variant/20 hover:border-secondary/40 transition-all duration-500"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10"></div>
                    <img 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" 
                      src={project.image} 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 z-20">
                      <span className={`px-2 py-1 ${project.color === 'secondary' ? 'bg-secondary' : 'bg-primary'} text-background text-[10px] font-bold rounded`}>
                        {project.id}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-on-surface">{project.title}</h3>
                    <p className="text-xs text-on-surface-variant font-body leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[9px] font-label px-2 py-0.5 bg-surface-container-highest border border-outline-variant/30 text-primary rounded uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      case 'tech-stack':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-secondary mb-4">
              <span className="text-primary-dim opacity-50">architect@os:~$</span>
              <span className="text-secondary">tech-stack --detailed</span>
            </div>
            <div className="pl-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {TECH_STACK_DETAILS.map((stack, idx) => (
                <motion.div 
                  key={stack.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface-container-highest/30 p-6 rounded-xl border border-outline-variant/10"
                >
                  <h3 className="text-primary font-bold mb-4 uppercase tracking-widest text-sm">{stack.name}</h3>
                  <ul className="space-y-2">
                    {stack.items.map(item => (
                      <li key={item} className="text-xs text-on-surface-variant flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-secondary"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-secondary mb-6">
              <span className="text-primary-dim opacity-50">architect@os:~$</span>
              <span className="text-secondary">contact --open</span>
            </div>
            <div className="pl-6 max-xl">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-on-surface-variant text-sm whitespace-nowrap">INITIATE_MESSAGE &gt;</span>
                  <input 
                    className="w-full bg-transparent border-none border-b border-outline-variant focus:ring-0 focus:border-secondary text-secondary placeholder:text-outline-variant/50 text-sm font-headline" 
                    placeholder="SUBJECT_LINE" 
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                  />
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-on-surface-variant text-sm pt-2 whitespace-nowrap">PAYLOAD_BODY &gt;</span>
                  <textarea 
                    className="w-full bg-transparent border-none border-b border-outline-variant focus:ring-0 focus:border-secondary text-secondary placeholder:text-outline-variant/50 text-sm font-headline resize-none" 
                    placeholder="YOUR_MESSAGE_HERE" 
                    rows={3}
                    value={contactForm.body}
                    onChange={(e) => setContactForm(prev => ({ ...prev, body: e.target.value }))}
                  ></textarea>
                </div>
                <div className="pt-4 flex items-center justify-between">
                  <p className="text-[10px] text-outline-variant tracking-widest uppercase">Encryption: AES-256 Enabled</p>
                  <button 
                    onClick={handleSend}
                    disabled={isSending || !contactForm.subject || !contactForm.body}
                    className={`bg-linear-to-r from-primary to-secondary text-background px-6 py-2 rounded font-headline font-bold text-xs uppercase tracking-widest hover:scale-105 active:opacity-80 transition-all flex items-center gap-2 ${isSending || !contactForm.subject || !contactForm.body ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSending ? (
                      <div className="w-3 h-3 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <Send className="w-3 h-3" />
                    )}
                    {isSending ? 'TRANSFERRING...' : 'Execute Transfer'}
                  </button>
                </div>
                {sendSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-secondary text-xs font-headline"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    MESSAGE_SENT_SUCCESSFULLY_TO_LOCAL_STORAGE
                  </motion.div>
                )}
              </div>
            </div>

            {sentMessages.length > 0 && (
              <div className="mt-12 space-y-4">
                <div className="flex items-center gap-3 text-secondary mb-4">
                  <span className="text-primary-dim opacity-50">architect@os:~$</span>
                  <span className="text-secondary">ls /var/spool/mail</span>
                </div>
                <div className="pl-6 space-y-4">
                  {sentMessages.map((msg) => (
                    <div key={msg.id} className="bg-surface-container-highest/20 p-4 rounded border border-outline-variant/20">
                      <div className="flex justify-between text-[10px] text-outline-variant uppercase mb-2">
                        <span>Subject: {msg.subject}</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="text-xs text-on-surface-variant">{msg.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        );
      case 'system-logs':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 text-secondary mb-4">
              <span className="text-primary-dim opacity-50">architect@os:~$</span>
              <span className="text-secondary">tail -f /var/log/system.log</span>
            </div>
            <div className="pl-6 space-y-2 font-mono text-[10px] lg:text-xs">
              {SYSTEM_LOGS.map((log, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-4 p-2 bg-surface-container-highest/20 rounded border-l-2 border-outline-variant/30"
                >
                  <span className="text-outline-variant whitespace-nowrap">[{log.timestamp}]</span>
                  <span className={`${
                    log.level === 'SUCCESS' ? 'text-secondary' : 
                    log.level === 'WARN' ? 'text-yellow-500' : 'text-primary'
                  } font-bold`}>{log.level}</span>
                  <span className="text-on-surface-variant">{log.message}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      case 'explorer':
        const currentFolderId = currentPath[currentPath.length - 1];
        const currentItem = FILE_SYSTEM.find(f => f.id === currentFolderId);
        const children = FILE_SYSTEM.filter(f => currentItem?.children?.includes(f.id));

        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-secondary mb-4">
              <span className="text-primary-dim opacity-50">architect@os:~$</span>
              <span className="text-secondary">cd /{currentPath.join('/')} && ls -la</span>
            </div>
            <div className="pl-6 space-y-4">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-4">
                <button onClick={goBack} className="hover:text-secondary flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 rotate-180" />
                  ..
                </button>
                <span>/ {currentPath.join(' / ')}</span>
              </div>
              
              {currentItem?.type === 'folder' ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {children.map((item, idx) => (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setCurrentPath(prev => [...prev, item.id])}
                      className="flex flex-col items-center gap-2 p-4 bg-surface-container-highest/20 rounded-lg border border-outline-variant/10 hover:border-secondary/40 transition-all group"
                    >
                      {item.type === 'folder' ? (
                        <Folder className="w-8 h-8 text-primary group-hover:text-secondary transition-colors" />
                      ) : (
                        <File className="w-8 h-8 text-on-surface-variant group-hover:text-secondary transition-colors" />
                      )}
                      <span className="text-[10px] font-headline uppercase tracking-widest">{item.name}</span>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 p-6 bg-surface-container-highest/30 rounded-lg border border-outline-variant/10"
                >
                  <div className="flex items-center gap-2 mb-4 text-primary opacity-70">
                    <File className="w-4 h-4" />
                    <span className="text-[10px] font-headline uppercase tracking-widest">{currentItem?.name}</span>
                  </div>
                  <p className="text-xs font-mono text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                    {currentItem?.content}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body selection:bg-primary/30 selection:text-secondary">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full border-b border-outline-variant/15 bg-background/80 backdrop-blur-xl flex justify-between items-center px-6 h-16 z-50 shadow-[0_0_20px_rgba(186,158,255,0.08)]">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-secondary" />
          <span className="font-headline uppercase tracking-widest text-sm text-primary font-bold">ARCHITECT_OS_v1.0</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: 'home', label: 'ROOT' },
            { id: 'explorer', label: 'SRC' },
            { id: 'tech-stack', label: 'BIN' },
            { id: 'system-logs', label: 'LOG' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={`font-headline uppercase tracking-widest text-sm transition-all duration-300 cursor-pointer ${
                activeView === item.id 
                  ? 'text-secondary border-b-2 border-secondary' 
                  : 'text-on-surface/60 hover:bg-surface-container-highest hover:text-tertiary px-2 py-1 rounded'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4 px-3 py-1 bg-surface-container-low rounded-lg border border-outline-variant/10 text-[10px] font-headline tracking-tighter">
            <span className="text-secondary/60">CPU: <span className="text-secondary">{cpuUsage.toFixed(1)}%</span></span>
            <span className="text-primary/60">MEM: <span className="text-primary">{memUsage.toFixed(1)}GB</span></span>
          </div>
                  <Settings 
                    className="w-5 h-5 text-secondary hover:text-tertiary transition-colors cursor-pointer" 
                    onClick={() => {
                      setIsSettingsOpen(true);
                      audioService.play('ui', 0.3);
                    }}
                  />
                </div>
              </header>

      <main className="pt-24 pb-32 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:col-span-3 h-[calc(100vh-8rem)] sticky top-24 flex-col bg-surface-container-low rounded-r-2xl border-r border-outline-variant/10 shadow-2xl shadow-black/50 overflow-hidden">
          <div className="p-6 border-b border-outline-variant/10 flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center border border-primary/20">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-headline font-black text-primary text-sm tracking-tight">DEV_LEAD_01</p>
                <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">System Architect</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 py-6">
            {[
              { id: 'home', icon: Home, label: '~/home' },
              { id: 'explorer', icon: FolderOpen, label: '~/explorer' },
              { id: 'projects', icon: Code2, label: '~/projects' },
              { id: 'tech-stack', icon: Memory, label: '~/tech-stack' },
              { id: 'contact', icon: MessageSquare, label: '~/contact' },
              { id: 'system-logs', icon: ListTodo, label: '~/system-logs' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as ViewType)}
                className={`w-full flex items-center gap-4 px-6 py-3 font-headline text-base transition-all duration-300 hover:bg-surface-container-highest hover:pl-8 ${
                  activeView === item.id ? 'bg-linear-to-r from-primary-dim/20 to-transparent text-primary font-bold border-l-4 border-secondary' : 'text-on-surface/70'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-6 bg-surface-container-lowest/50 mt-auto">
            <p className="font-label text-[10px] text-outline-variant tracking-widest uppercase mb-2">Network Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
              <span className="text-secondary text-xs font-headline">UPLINK_STABLE</span>
            </div>
          </div>
        </aside>

        {/* Console Content */}
        <section className="lg:col-span-9 flex flex-col gap-8 relative">
          <motion.div 
            style={{ 
              x: terminalPos.x, 
              y: terminalPos.y,
              cursor: isDragging ? 'grabbing' : 'auto'
            }}
            onMouseDown={handleMouseDown}
            className={`bg-surface-container-low rounded-xl ${themeColors.glow} border border-outline-variant/15 overflow-hidden flex flex-col min-h-[618px] ${crtOverlay ? 'crt-overlay' : ''} ${isGlitching ? 'glitch-text' : ''} ${themeColors.bg} ${themeColors.border}`}
            data-text="SYSTEM_GLITCH_DETECTED"
          >
            {/* Terminal Header */}
            <div className={`terminal-header h-10 ${themeColors.header} px-4 flex items-center justify-between border-b ${themeColors.border} relative z-20 cursor-grab active:cursor-grabbing`}>
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/40"></div>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Status: Open for Opportunities</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-2 text-[10px] font-mono opacity-40">
                  <Cpu size={12} />
                  <span>CPU: {cpuUsage.toFixed(1)}%</span>
                  <Memory size={12} className="ml-2" />
                  <span>MEM: {memUsage.toFixed(1)}GB</span>
                </div>
                <div className={`text-xs font-mono ${themeColors.primary} opacity-70 flex items-center gap-2`}>
                  <Terminal size={14} />
                  <span className="hidden sm:inline">ARCHITECT_OS v1.0</span>
                </div>
              </div>
            </div>

            {/* Terminal Body */}
            <div 
              ref={terminalRef} 
              className={`p-8 font-headline space-y-12 flex-1 overflow-y-auto relative z-10 chromatic-aberration`}
              onClick={() => inputRef.current?.focus()}
            >
              {isBooting ? (
                <div className="space-y-2 font-mono text-xs lg:text-sm">
                  {bootLogs.map((log, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={themeColors.secondary}
                    >
                      <span className={`${themeColors.primary} opacity-50 mr-2`}>&gt;</span>
                      <Typewriter text={log} speed={20} />
                    </motion.div>
                  ))}
                  <motion.span 
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className={`inline-block w-2 h-4 ${theme === 'cyberpunk' ? 'bg-secondary' : theme === 'matrix' ? 'bg-green-500' : theme === 'amber' ? 'bg-amber-500' : 'bg-white'} ml-1`}
                  />
                </div>
              ) : (
                <>
                  {commandHistory.map((line, i) => (
                    <div key={i} className="text-on-surface-variant text-sm font-mono whitespace-pre-wrap">
                      {line}
                    </div>
                  ))}
                  {renderView()}
                </>
              )}
              
              {!isBooting && (
                <div className="space-y-4">
                  <form onSubmit={handleCommand} className="flex items-center gap-3 pt-8 relative">
                    <span className={`${themeColors.primary} opacity-50`}>architect@os:~$</span>
                    <div className="flex-1 flex items-center relative">
                      {suggestion && (
                        <span className="absolute left-0 text-on-surface-variant opacity-30 pointer-events-none text-sm font-mono">
                          {suggestion}
                        </span>
                      )}
                      <input
                        ref={inputRef}
                        type="text"
                        value={command}
                        onChange={(e) => {
                          setCommand(e.target.value);
                          audioService.play('keypress', 0.1);
                        }}
                        onKeyDown={handleKeyDown}
                        className={`w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 ${themeColors.secondary} p-0 text-sm font-mono relative z-10 caret-transparent appearance-none`}
                        autoFocus
                        autoComplete="off"
                        spellCheck="false"
                      />
                      <motion.div 
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className={`absolute w-2 h-4 ${themeColors.accent} pointer-events-none z-0`}
                        style={{ 
                          left: `${command.length * 8.4}px`,
                          display: inputRef.current === document.activeElement ? 'block' : 'none'
                        }}
                      />
                    </div>
                  </form>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/10 text-[9px] font-headline text-on-surface-variant uppercase tracking-widest opacity-50">
                    <div className="flex items-center gap-1">
                      <span className="px-1 bg-surface-container-highest rounded border border-outline-variant/20 text-secondary">TAB</span>
                      <span>Complete</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="px-1 bg-surface-container-highest rounded border border-outline-variant/20 text-secondary">↑↓</span>
                      <span>History</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="px-1 bg-surface-container-highest rounded border border-outline-variant/20 text-secondary">ENTER</span>
                      <span>Execute</span>
                    </div>
                    <div className="ml-auto">
                      TYPE 'HELP' FOR COMMANDS
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Bento Metadata Grids */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {METADATA.map((item) => {
              const Icon = item.icon === 'terminal' ? Terminal : item.icon === 'map-pin' ? MapPin : ShieldCheck;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ scale: 1.02 }}
                  className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 flex flex-col gap-4"
                >
                  <Icon className={`w-6 h-6 ${item.color}`} />
                  <div>
                    <h4 className="font-headline font-bold text-on-surface text-sm uppercase tracking-wide">{item.title}</h4>
                    <p className="text-xs text-on-surface-variant mt-2 font-body">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full z-50 bg-background py-4 border-t border-outline-variant/15">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 w-full">
          <p className="font-headline text-[10px] tracking-widest opacity-50 text-tertiary">
            © 2026 ARCHITECT_OS // STACK_OVERFLOW_PROTOCOL_ENABLED
          </p>
          <div className="flex gap-8 mt-2 md:mt-0">
            {[
              { icon: Github, label: 'Github' },
              { icon: Linkedin, label: 'Linkedin' },
              { icon: FileText, label: 'Docs' },
            ].map((item) => (
              <a 
                key={item.label}
                href="#" 
                className="font-headline text-[10px] tracking-widest text-on-surface hover:text-secondary transition-colors uppercase flex items-center gap-1"
              >
                <item.icon className="w-3 h-3" />
                {item.label}
              </a>
            ))}
          </div>
          <div className="hidden md:block font-headline text-[10px] tracking-widest text-secondary font-bold">
            SYSTEM_ID: 8F72_A101
          </div>
        </div>
      </footer>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-[60] flex justify-around items-center h-20 px-4 pb-safe bg-background/90 backdrop-blur-2xl rounded-t-xl border-t border-outline-variant/20">
        {[
          { id: 'home', icon: FolderOpen, label: 'ROOT' },
          { id: 'explorer', icon: Code2, label: 'SRC' },
          { id: 'tech-stack', icon: Terminal, label: 'BIN' },
          { id: 'system-logs', icon: History, label: 'LOG' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id as ViewType)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              activeView === item.id ? 'text-secondary bg-surface-container-highest rounded-lg px-4 py-1 scale-110' : 'text-on-surface/40 hover:text-tertiary'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-headline font-medium text-[10px] uppercase">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-surface-container-low border border-outline-variant/20 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-highest">
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-secondary" />
                  <h2 className="font-headline font-black text-primary uppercase tracking-widest">System Config</h2>
                </div>
                <button 
                  onClick={() => {
                    setIsSettingsOpen(false);
                    audioService.play('ui', 0.2);
                  }}
                  className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-on-surface/60" />
                </button>
              </div>

              <div className="p-6 space-y-8">
                {/* Theme Selection */}
                <section>
                  <label className="block font-headline text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Visual Protocol</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['cyberpunk', 'matrix', 'amber', 'classic'] as ThemeType[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setTheme(t);
                          triggerGlitch();
                        }}
                        className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                          theme === t 
                            ? 'bg-secondary/10 border-secondary text-secondary' 
                            : 'bg-surface-container-highest border-outline-variant/10 text-on-surface/60 hover:border-secondary/50'
                        }`}
                      >
                        <span className="font-headline text-xs uppercase tracking-wider">{t}</span>
                        {theme === t && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </section>

                {/* System Toggles */}
                <section className="space-y-4">
                  <label className="block font-headline text-[10px] text-on-surface-variant uppercase tracking-widest mb-4">Hardware Overrides</label>
                  
                  <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-xl border border-outline-variant/10">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-4 h-4 text-primary" />
                      <span className="font-headline text-xs uppercase tracking-wider text-on-surface/80">CRT Scanlines</span>
                    </div>
                    <button 
                      onClick={() => setCrtOverlay(!crtOverlay)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${crtOverlay ? 'bg-secondary' : 'bg-outline-variant/30'}`}
                    >
                      <motion.div 
                        animate={{ x: crtOverlay ? 22 : 2 }}
                        className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-xl border border-outline-variant/10">
                    <div className="flex items-center gap-3">
                      <Zap className="w-4 h-4 text-tertiary" />
                      <span className="font-headline text-xs uppercase tracking-wider text-on-surface/80">Glitch FX</span>
                    </div>
                    <button 
                      onClick={() => setIsGlitching(!isGlitching)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${isGlitching ? 'bg-tertiary' : 'bg-outline-variant/30'}`}
                    >
                      <motion.div 
                        animate={{ x: isGlitching ? 22 : 2 }}
                        className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-xl border border-outline-variant/10">
                    <div className="flex items-center gap-3">
                      {soundEnabled ? <Volume2 className="w-4 h-4 text-secondary" /> : <VolumeX className="w-4 h-4 text-on-surface/40" />}
                      <span className="font-headline text-xs uppercase tracking-wider text-on-surface/80">Audio Feedback</span>
                    </div>
                    <button 
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      className={`w-10 h-5 rounded-full transition-colors relative ${soundEnabled ? 'bg-secondary' : 'bg-outline-variant/30'}`}
                    >
                      <motion.div 
                        animate={{ x: soundEnabled ? 22 : 2 }}
                        className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>
                </section>

                {/* Reset Button */}
                <button
                  onClick={() => {
                    setCommandHistory(['System reset initiated...', 'Reloading core modules...', 'Welcome back, Architect.']);
                    setIsSettingsOpen(false);
                    triggerGlitch();
                  }}
                  className="w-full p-4 bg-error-container/10 border border-error/20 rounded-xl flex items-center justify-center gap-3 hover:bg-error-container/20 transition-colors group"
                >
                  <RotateCcw className="w-4 h-4 text-error group-hover:rotate-180 transition-transform duration-500" />
                  <span className="font-headline text-xs uppercase tracking-widest text-error font-bold">Purge System Memory</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
