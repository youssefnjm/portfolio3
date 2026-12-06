import clockasion from '../assets/projects/clockasion.jpeg'
import ideaPulse from '../assets/projects/ideapulse.jpeg'
import darNet from '../assets/projects/darnet.jpeg'
import worldCup from '../assets/projects/world-cup-26.jpeg'
import ticTacToe from '../assets/projects/tic-tac-toe.jpeg'
import inception from '../assets/projects/inception.jpeg'
import born2beroot from '../assets/projects/born2beroot.jpeg'
import minishell from '../assets/projects/minishell.jpeg'

/** category: 'web' (web apps) | 'sys' (systems & DevOps) — drives the filter chips. */
export const PROJECTS = [
  {
    name: 'Clockasion E-Commerce',
    img: clockasion,
    desc: 'A premium brand management ecosystem featuring a high-conversion storefront and a robust task management backend.',
    github: 'https://github.com/youssefnjm/Clockasion',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind', 'Express'],
    type: 'Full-Stack Web App',
    category: 'web',
  },
  {
    name: 'IdeaPulse',
    img: ideaPulse,
    desc: 'A social ecosystem for founders and investors to validate concepts through public pitching, real-time chats, and AI-powered feasibility analysis.',
    github: 'https://github.com/youssefnjm/ideaPulse',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'OpenAI API'],
    type: 'Real-Time Platform',
    category: 'web',
  },
  {
    name: 'DarNet',
    img: darNet,
    desc: 'A streamlined community management SaaS designed to bridge communication gaps between residents and property syndics.',
    github: 'https://github.com/youssefnjm/DarNet',
    tech: ['React', 'NestJS', 'PostgreSQL', 'Docker', 'TypeScript'],
    type: 'Full-Stack Web App',
    category: 'web',
  },
  {
    name: 'World Cup 2026 Hub',
    img: worldCup,
    desc: 'A React-based World Cup 2026 experience powered by dynamic data sources, Context API state management, intelligent featured-match selection, and timezone-aware scheduling.',
    github: 'https://github.com/youssefnjm/world-cup-26-matches',
    tech: ['React', 'Context API', 'CSS Modules', 'Vite'],
    type: 'Sports Dashboard',
    category: 'web',
  },
  {
    name: 'Online Tic Tac Toe',
    img: ticTacToe,
    desc: 'A real-time competitive experience featuring instant state synchronization and a sleek, minimalist interface for seamless head-to-head gameplay.',
    github: 'https://github.com/youssefnjm/Tic-Tac-Toe',
    tech: ['React', 'Socket.io', 'Node.js', 'Express'],
    type: 'Real-Time Game',
    category: 'web',
  },
  {
    name: 'Inception',
    img: inception,
    desc: 'Multi-container infrastructure with Docker Compose: Nginx (TLS v1.2/1.3), WordPress with PHP-FPM, MariaDB with persistent volumes, automated with Bash scripts.',
    github: 'https://github.com/youssefnjm/Inception',
    tech: ['Docker', 'Docker Compose', 'Nginx', 'WordPress', 'MariaDB', 'Bash', 'TLS/SSL'],
    type: 'DevOps / Infrastructure',
    category: 'sys',
  },
  {
    name: 'Born2beroot',
    img: born2beroot,
    desc: 'Hardened Linux server in VM with LVM encrypted partitions, SSH on custom port, UFW firewall, AppArmor, strict sudo rules, and cron monitoring script.',
    github: 'https://github.com/youssefnjm/Born2beroot',
    tech: ['Linux', 'SSH', 'UFW', 'AppArmor', 'LVM', 'Bash', 'Cron'],
    type: 'System Administration',
    category: 'sys',
  },
  {
    name: 'Minishell',
    img: minishell,
    desc: 'Unix shell in C: command parsing, process management, pipes, redirections, signal handling, built-in commands (cd, echo, pwd, export, unset, env, exit).',
    github: 'https://github.com/youssefnjm/Minishell',
    tech: ['C', 'Unix Signals', 'Pipes', 'Redirections', 'Process Management'],
    type: 'Systems Programming',
    category: 'sys',
  },
]

export const PROJECT_FILTERS = [
  { key: 'all', label: 'All work' },
  { key: 'web', label: 'Web apps' },
  { key: 'sys', label: 'Systems & DevOps' },
]
