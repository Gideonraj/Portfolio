import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import {
  DEFAULT_PROFILE,
  DEFAULT_HERO,
  DEFAULT_ABOUT,
  DEFAULT_SKILLS,
  DEFAULT_PROJECTS,
  DEFAULT_EXPERIENCE,
  DEFAULT_EDUCATION,
  DEFAULT_CERTIFICATIONS
} from '../data/fallbackData';
import '../portfolio.css';

const NODE_COLORS = ['#2336d4', '#e62d05', '#f7bf24', '#0d8a0d', '#15181e'];
const LINK_DIST = 130;
const MOUSE_RADIUS = 110;

const ART_PATTERNS = [
  'pf-art--stripes-yellow',
  'pf-art--blue-circles',
  'pf-art--stripes-green',
  'pf-art--red-dots'
];

const TIMELINE_NODE_CLASSES = [
  'pf-timeline-node--green',
  'pf-timeline-node--blue',
  'pf-timeline-node--yellow'
];

const STACK_BAR_CLASSES = [
  'pf-stack-bar--yellow',
  'pf-stack-bar--blue',
  'pf-stack-bar--red',
  'pf-stack-bar--green',
  'pf-stack-bar--bar'
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function parseTechList(techStack) {
  if (Array.isArray(techStack)) {
    return techStack.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof techStack === 'string') {
    return techStack
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function getProjectFilename(project, tags) {
  const baseSlug = (project.slug || project.title || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .slice(0, 3)
    .join('-');

  const joined = tags.join(' ').toLowerCase();
  let ext = 'ts';
  if (joined.includes('python') || joined.includes('pandas')) ext = 'py';
  else if (joined.includes('react')) ext = 'jsx';
  else if (joined.includes('php') || joined.includes('laravel')) ext = 'php';
  else if (joined.includes('flutter') || joined.includes('dart')) ext = 'dart';
  else if (joined.includes('javascript') || joined.includes('html')) ext = 'js';
  else if (joined.includes('rust')) ext = 'rs';
  else if (joined.includes('go')) ext = 'go';

  return `${baseSlug || 'project'}.${ext}`;
}

export const Home = () => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [hero, setHero] = useState(DEFAULT_HERO);
  const [about, setAbout] = useState(DEFAULT_ABOUT);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [skills, setSkills] = useState(DEFAULT_SKILLS);
  const [experience, setExperience] = useState(DEFAULT_EXPERIENCE);
  const [education, setEducation] = useState(DEFAULT_EDUCATION);
  const [certifications, setCertifications] = useState(DEFAULT_CERTIFICATIONS);
  const [socialLinks, setSocialLinks] = useState([]);
  const [settings, setSettings] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedSkillCat, setSelectedSkillCat] = useState('All');

  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const terminalOutputRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorLabelRef = useRef(null);

  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLines, setTerminalLines] = useState([
    { id: 'init', text: 'Type help to see the commands.', modifier: '' }
  ]);
  const [msgForm, setMsgForm] = useState({ name: '', email: '', message: '' });
  const [msgSubmitting, setMsgSubmitting] = useState(false);
  const [msgFeedback, setMsgFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      api.getProfile(),
      api.getHero(),
      api.getAbout(),
      api.getProjects(),
      api.getSkills(),
      api.getExperience(),
      api.getEducation(),
      api.getCertifications(),
      api.getSocialLinks(),
      api.getSettings()
    ]).then(([profileRes, heroRes, aboutRes, projectsRes, skillsRes, expRes, eduRes, certRes, socialRes, settingsRes]) => {
      if (!active) return;

      if (profileRes.status === 'fulfilled' && profileRes.value?.success && profileRes.value.data) {
        setProfile((prev) => ({ ...prev, ...profileRes.value.data }));
      }
      if (heroRes.status === 'fulfilled' && heroRes.value?.success && heroRes.value.data) {
        setHero((prev) => ({ ...prev, ...heroRes.value.data }));
      }
      if (aboutRes.status === 'fulfilled' && aboutRes.value?.success && aboutRes.value.data) {
        setAbout((prev) => ({ ...prev, ...aboutRes.value.data }));
      }
      if (
        projectsRes.status === 'fulfilled' &&
        projectsRes.value?.success &&
        Array.isArray(projectsRes.value.data) &&
        projectsRes.value.data.length > 0
      ) {
        const sorted = [...projectsRes.value.data].sort(
          (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)
        );
        setProjects(sorted);
      }
      if (
        skillsRes.status === 'fulfilled' &&
        skillsRes.value?.success &&
        Array.isArray(skillsRes.value.data) &&
        skillsRes.value.data.length > 0
      ) {
        const sorted = [...skillsRes.value.data].sort(
          (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)
        );
        setSkills(sorted);
      }
      if (
        expRes.status === 'fulfilled' &&
        expRes.value?.success &&
        Array.isArray(expRes.value.data) &&
        expRes.value.data.length > 0
      ) {
        const sorted = [...expRes.value.data].sort(
          (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)
        );
        setExperience(sorted);
      }
      if (
        eduRes.status === 'fulfilled' &&
        eduRes.value?.success &&
        Array.isArray(eduRes.value.data) &&
        eduRes.value.data.length > 0
      ) {
        setEducation(eduRes.value.data);
      }
      if (
        certRes.status === 'fulfilled' &&
        certRes.value?.success &&
        Array.isArray(certRes.value.data) &&
        certRes.value.data.length > 0
      ) {
        setCertifications(certRes.value.data);
      }
      if (
        socialRes.status === 'fulfilled' &&
        socialRes.value?.success &&
        Array.isArray(socialRes.value.data)
      ) {
        const activeLinks = socialRes.value.data
          .filter((link) => link && link.url && Number(link.is_active) !== 0)
          .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
        setSocialLinks(activeLinks);
      }
      if (settingsRes.status === 'fulfilled' && settingsRes.value?.success && settingsRes.value.data) {
        setSettings(settingsRes.value.data);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  // Sync document title & meta description with Admin Settings
  useEffect(() => {
    if (settings?.site_name) {
      document.title = settings.site_name;
    }
    if (settings?.meta_description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', settings.meta_description);
    }
  }, [settings]);

  const displayName = profile?.name || settings?.author_name || 'Dakkumalla Gideon Raj';
  const email = profile?.email || settings?.contact_email || 'gideongideon909@gmail.com';
  const githubUrl = profile?.github_url || settings?.github_url || 'https://github.com/Gideonraj';
  const linkedinUrl = profile?.linkedin_url || settings?.linkedin_url || 'https://linkedin.com/in/gideonraj';
  const resumeUrl = profile?.resume_path || settings?.resume_url || '#experience';
  const locationText = profile?.location || about?.location || 'Hyderabad, India';
  const availabilityText =
    hero?.badge_text ||
    about?.opportunity_availability ||
    profile?.availability ||
    'Open to opportunities';

  // Group real skills by category (preserving proficiency)
  const skillGroups = useMemo(() => {
    const map = new Map();
    skills.forEach((skill) => {
      const cat = skill.category || 'General';
      if (!map.has(cat)) map.set(cat, []);
      const list = map.get(cat);
      if (skill.name && !list.some((s) => s.name === skill.name)) {
        list.push({
          name: skill.name,
          proficiency: skill.proficiency
        });
      }
    });
    return Array.from(map.entries()).map(([title, items]) => ({ title, items }));
  }, [skills]);

  const visibleSkillGroups =
    selectedSkillCat === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.title === selectedSkillCat);

  // Build timeline from real experience + top education entry
  const timelineItems = useMemo(() => {
    const items = experience.map((exp) => {
      const dateRange =
        exp.currently_working || exp.end_date === 'Present'
          ? `${exp.start_date}–now`
          : exp.start_date === exp.end_date || !exp.end_date
            ? exp.start_date
            : `${exp.start_date}–${exp.end_date}`;
      return {
        id: `exp-${exp.id || exp.position}`,
        date: dateRange,
        org: [exp.organization, exp.type].filter(Boolean).join(' · '),
        role: exp.position,
        description: exp.description,
        tags: parseTechList(exp.technologies)
      };
    });

    if (education.length > 0) {
      const topEdu = education[0];
      items.push({
        id: `edu-${topEdu.id || topEdu.institution}`,
        date: `${topEdu.start_year}–${topEdu.end_year || 'Present'}`,
        org: topEdu.institution,
        role: `${topEdu.degree} in ${topEdu.field}`,
        description: topEdu.description,
        tags: Array.isArray(topEdu.highlights) ? topEdu.highlights : []
      });
    }

    return items;
  }, [experience, education]);

  const visibleProjects = showAllProjects ? projects : projects.slice(0, 4);

  // Deterministic 26x7 contribution levels
  const contribLevels = useMemo(() => {
    const rand = mulberry32(20260419);
    const levels = [];
    for (let i = 0; i < 26 * 7; i++) {
      const r = rand();
      let level = 0;
      if (r > 0.88) level = 4;
      else if (r > 0.68) level = 3;
      else if (r > 0.44) level = 2;
      else if (r > 0.24) level = 1;
      levels.push(level);
    }
    return levels;
  }, []);

  // Auto-scroll terminal output
  useEffect(() => {
    const el = terminalOutputRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [terminalLines]);

  // Interactive Hero Node Network Canvas
  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = canvasRef.current;
    if (!heroEl || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;
    const pointer = { x: -9999, y: -9999, active: false };

    const createNodes = (w, h) => {
      const count = Math.max(16, Math.round((w * h) / 16000));
      const list = [];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.22 + Math.random() * 0.35;
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: NODE_COLORS[i % NODE_COLORS.length]
        });
      }
      return list;
    };

    const drawFrame = (step) => {
      ctx.clearRect(0, 0, width, height);

      if (step) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];

          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < MOUSE_RADIUS) {
              const force = (1 - dist / MOUSE_RADIUS) * 1.4;
              n.x += (dx / dist) * force;
              n.y += (dy / dist) * force;
            }
          }

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 3) {
            n.x = 3;
            n.vx = Math.abs(n.vx);
          } else if (n.x > width - 3) {
            n.x = width - 3;
            n.vx = -Math.abs(n.vx);
          }

          if (n.y < 3) {
            n.y = 3;
            n.vy = Math.abs(n.vy);
          } else if (n.y > height - 3) {
            n.y = height - 3;
            n.vy = -Math.abs(n.vy);
          }
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.28;
            ctx.strokeStyle = `rgba(21, 24, 30, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startNetwork = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (prefersReducedMotion.matches) {
        drawFrame(false);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resizeCanvas = () => {
      const rect = heroEl.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      drawFrame(false);
    };

    const onPointerMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      resizeCanvas();
      startNetwork();
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);
    if (typeof prefersReducedMotion.addEventListener === 'function') {
      prefersReducedMotion.addEventListener('change', startNetwork);
    }

    resizeCanvas();
    startNetwork();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      if (typeof prefersReducedMotion.removeEventListener === 'function') {
        prefersReducedMotion.removeEventListener('change', startNetwork);
      }
    };
  }, []);

  // Desktop Custom Cursor
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    document.body.classList.add('has-custom-cursor');
    const cursorEl = cursorRef.current;
    const labelEl = cursorLabelRef.current;
    let currentState = 'default';

    const setCursorState = (state, label) => {
      if (!cursorEl || !labelEl) return;
      if (currentState !== state) {
        currentState = state;
        cursorEl.setAttribute('data-state', state);
        labelEl.textContent = label;
      }
    };

    const onPointerMove = (e) => {
      if (!cursorEl) return;
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const target = e.target;
      if (target && target.closest && target.closest('#terminal-input, .pf-msg-input, .pf-msg-textarea')) {
        cursorEl.classList.remove('is-visible');
        return;
      }

      cursorEl.classList.add('is-visible');

      if (target && target.closest) {
        if (target.closest('a, button, .pf-btn, .pf-starburst')) {
          setCursorState('click', 'click');
        } else if (target.closest('pre')) {
          setCursorState('editing', 'editing');
        } else {
          setCursorState('default', 'you');
        }
      }
    };

    const hideCursor = () => {
      if (cursorEl) cursorEl.classList.remove('is-visible');
    };

    document.addEventListener('pointermove', onPointerMove);
    document.documentElement.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      document.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
    };
  }, []);

  const runTerminalCommand = (rawInput) => {
    const raw = rawInput.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    if (cmd === 'clear') {
      setTerminalLines([]);
      return;
    }

    const skillsSummary = skillGroups
      .map((g) => `${g.title}: ${g.items.map((i) => i.name).join(', ')}`)
      .join('\n');

    const projectsSummary = projects
      .map((p) => {
        const tags = parseTechList(p.tech_stack).slice(0, 3).join(', ');
        return `- ${p.title}${tags ? ` (${tags})` : ''}: ${p.description}`;
      })
      .join('\n');

    const commands = {
      help: 'Available commands: help, about, skills, projects, contact, clear',
      about: `${displayName} — ${about.intro || profile.about}`,
      skills: skillsSummary || 'React.js, PHP, Laravel, MySQL, Flutter, Python',
      projects: projectsSummary || 'No projects loaded.',
      contact: `Email: ${email}\nGitHub: ${githubUrl}\nLinkedIn: ${linkedinUrl}`
    };

    const idBase = `${Date.now()}-${Math.random()}`;
    const cmdLine = { id: `${idBase}-c`, text: `$ ${raw}`, modifier: 'pf-terminal-line--cmd' };

    if (Object.prototype.hasOwnProperty.call(commands, cmd)) {
      setTerminalLines((prev) => [
        ...prev,
        cmdLine,
        { id: `${idBase}-r`, text: commands[cmd], modifier: '' }
      ]);
    } else {
      setTerminalLines((prev) => [
        ...prev,
        cmdLine,
        {
          id: `${idBase}-e`,
          text: `Command not found: ${raw}. Type help.`,
          modifier: 'pf-terminal-line--err'
        }
      ]);
    }
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const raw = terminalInput;
    setTerminalInput('');
    runTerminalCommand(raw);
  };

  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    if (!msgForm.name.trim() || !msgForm.email.trim() || !msgForm.message.trim()) {
      setMsgFeedback({ type: 'err', text: 'Please fill in your name, email, and message.' });
      return;
    }
    try {
      setMsgSubmitting(true);
      setMsgFeedback(null);
      await api.submitMessage({
        name: msgForm.name.trim(),
        email: msgForm.email.trim(),
        subject: 'Portfolio Inquiry',
        message: msgForm.message.trim()
      });
      setMsgForm({ name: '', email: '', message: '' });
      setMsgFeedback({ type: 'ok', text: 'Message sent! It is now in the admin inbox.' });
    } catch (err) {
      setMsgFeedback({
        type: 'err',
        text: err?.message || 'Could not send message right now. Try emailing directly below.'
      });
    } finally {
      setMsgSubmitting(false);
    }
  };

  const shortRole = (profile?.role || 'Software Developer').split('|')[0].trim();
  const stackPreview = useMemo(() => {
    const names = skills.map((s) => s.name).filter(Boolean);
    const preferred = names.slice(0, 3);
    return preferred.length === 3 ? preferred : ['React.js', 'PHP', 'Python'];
  }, [skills]);

  const nameLineLength = 11 + displayName.length;
  const roleLineLength = 11 + shortRole.length;
  const stackLineText = `  stack: ["${stackPreview.join('", "')}"],`;

  const primaryCtaHref =
    hero?.primary_cta_link === '#projects' || hero?.primary_cta_url === '#projects'
      ? '#work'
      : hero?.primary_cta_link || hero?.primary_cta_url || '#work';

  const activeSocials =
    socialLinks.length > 0
      ? socialLinks
      : [
        { id: 'gh', platform: 'GitHub', url: githubUrl },
        { id: 'li', platform: 'LinkedIn', url: linkedinUrl }
      ];

  return (
    <div className="pf-root">
      {/* Fixed Top-Right Nav */}
      <nav className="pf-site-nav" aria-label="Primary">
        <a className="pf-nav-tab pf-nav-tab--home" href="#top">
          Home
        </a>
        <a className="pf-nav-tab pf-nav-tab--work" href="#work">
          Work
        </a>
        <a className="pf-nav-tab pf-nav-tab--about" href="#about">
          About
        </a>
        <a className="pf-nav-tab pf-nav-tab--experience" href="#experience">
          Experience
        </a>
        <a className="pf-nav-tab pf-nav-tab--terminal" href="#terminal">
          Terminal
        </a>
        <a className="pf-nav-tab pf-nav-tab--contact" href="#contact">
          Contact
        </a>
        <Link className="pf-nav-tab pf-nav-tab--admin" to="/admin/login" aria-label="Admin Panel">
          &gt;_ Admin
        </Link>
      </nav>

      <main>
        {/* HERO */}
        <section id="top" ref={heroRef} className="pf-hero">
          <canvas ref={canvasRef} className="pf-hero-canvas" aria-hidden="true" />
          <div className="pf-container pf-hero-grid">
            <div>
              <div className="pf-hero-badge">
                <span className="pf-hero-badge-dot" aria-hidden="true" />
                <span>{availabilityText}</span>
              </div>
              <h1 className="pf-hero-title">
                {hero?.headline || 'I build fast, reliable software.'}
              </h1>
              <p className="pf-hero-subtitle">
                {hero?.subheadline ||
                  profile?.tagline ||
                  `${displayName} — developer turning messy systems into calm, quick tools.`}
              </p>
              <div className="pf-hero-actions">
                <a className="pf-btn pf-btn--primary" href={primaryCtaHref}>
                  {hero?.primary_cta_text || 'See my work'}
                </a>
                <a className="pf-btn pf-btn--outline" href="#terminal">
                  Try the terminal
                </a>
              </div>
              <div className="pf-hero-meta">
                <span className="pf-hero-stat">
                  <strong>{projects.length}+</strong> Projects
                </span>
                <span className="pf-hero-stat">
                  <strong>{skills.length}+</strong> Skills
                </span>
                {locationText && (
                  <span className="pf-hero-stat">{locationText}</span>
                )}
              </div>
            </div>

            <div className="pf-window pf-code-window">
              <div className="pf-window-bar">
                <div className="pf-window-dots" aria-hidden="true">
                  <span className="pf-window-dot pf-window-dot--red" />
                  <span className="pf-window-dot pf-window-dot--yellow" />
                  <span className="pf-window-dot pf-window-dot--green" />
                </div>
                <span className="pf-window-title">dev.ts</span>
              </div>
              <pre
                role="img"
                aria-label={`TypeScript snippet defining ${displayName}, a Software developer working with React.js, PHP, and Python, currently shipping and building something useful.`}
              >
                <span className="pf-code-line" style={{ '--n': 13, '--delay': '0.2s', '--dur': '0.55s' }}>
                  <span className="pf-tok-kw">const</span> dev = {'{'}
                </span>
                <span
                  className="pf-code-line"
                  style={{ '--n': nameLineLength, '--delay': '1.1s', '--dur': '0.65s' }}
                >
                  {'  name: '}
                  <span className="pf-tok-str">&quot;{displayName}&quot;</span>,
                </span>
                <span
                  className="pf-code-line"
                  style={{ '--n': roleLineLength, '--delay': '2.0s', '--dur': '0.75s' }}
                >
                  {'  role: '}
                  <span className="pf-tok-str">&quot;{shortRole}&quot;</span>,
                </span>
                <span
                  className="pf-code-line"
                  style={{ '--n': stackLineText.length, '--delay': '2.9s', '--dur': '0.80s' }}
                >
                  {'  stack: ['}
                  <span className="pf-tok-str">&quot;{stackPreview[0]}&quot;</span>,{' '}
                  <span className="pf-tok-str">&quot;{stackPreview[1]}&quot;</span>,{' '}
                  <span className="pf-tok-str">&quot;{stackPreview[2]}&quot;</span>],
                </span>
                <span className="pf-code-line" style={{ '--n': 17, '--delay': '3.8s', '--dur': '0.55s' }}>
                  {'  shipping: '}
                  <span className="pf-tok-bool">true</span>,
                </span>
                <span className="pf-code-line" style={{ '--n': 2, '--delay': '4.7s', '--dur': '0.25s' }}>
                  {'};'}
                </span>
                <span
                  className="pf-code-line pf-code-line--last"
                  style={{ '--n': 30, '--delay': '5.6s', '--dur': '0.78s' }}
                >
                  dev.build(<span className="pf-tok-str">&quot;something useful&quot;</span>);
                </span>
                <span className="pf-code-cursor" aria-hidden="true" />
              </pre>
              <div className="pf-code-status" aria-hidden="true">
                <span>TypeScript · UTF-8</span>
                <span className="pf-code-status-ready">● Ready</span>
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="pf-section">
          <div className="pf-container">
            <h2 className="pf-section-heading">Selected work</h2>

            <div className="pf-work-grid">
              {visibleProjects.map((project, index) => {
                const tags = parseTechList(project.tech_stack);
                const filename = getProjectFilename(project, tags);
                const artClass = ART_PATTERNS[index % ART_PATTERNS.length];
                const projectHref = project.live_url || project.github_url || '#contact';
                const isExternal = projectHref.startsWith('http');

                return (
                  <article key={project.id || project.title} className="pf-window pf-project-card">
                    <div className="pf-window-bar">
                      <div className="pf-window-dots" aria-hidden="true">
                        <span className="pf-window-dot pf-window-dot--red" />
                        <span className="pf-window-dot pf-window-dot--yellow" />
                        <span className="pf-window-dot pf-window-dot--green" />
                      </div>
                      <span className="pf-window-title">{filename}</span>
                    </div>
                    <div className={`pf-project-art ${artClass}`}>
                      <div className="pf-art-terminal" aria-hidden="true">
                        <span className="pf-art-terminal-line">
                          $ run {project.slug || filename}
                        </span>
                        <span className="pf-art-terminal-line">
                          <span className="pf-art-terminal-ok">OK</span>{' '}
                          {project.category || 'Software Project'}
                        </span>
                        <span className="pf-art-terminal-line pf-art-terminal-dim">
                          stack: {tags.slice(0, 3).join(' · ') || 'Full Stack'}
                        </span>
                      </div>
                      <a
                        className="pf-starburst"
                        href={projectHref}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={`View ${project.title} project`}
                      >
                        View
                      </a>
                    </div>
                    <div className="pf-project-body">
                      <h3 className="pf-project-title">{project.title}</h3>
                      <p className="pf-project-desc">{project.description}</p>
                      <div className="pf-chip-row">
                        {tags.map((tag) => (
                          <span key={tag} className="pf-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {projects.length > 4 ? (
              <button
                type="button"
                className="pf-all-projects-bar"
                onClick={() => setShowAllProjects((prev) => !prev)}
              >
                <span>
                  {showAllProjects
                    ? 'Show fewer projects'
                    : `View all projects (${projects.length})`}
                </span>
              </button>
            ) : (
              <a
                className="pf-all-projects-bar"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>View all projects</span>
              </a>
            )}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="pf-section">
          <div className="pf-container">
            <h2 className="pf-section-heading">{about.title || 'About'}</h2>

            <div className="pf-about-grid">
              <div className="pf-commits">
                <div className="pf-commit-entry">
                  <span className="pf-commit-hash">commit a41f9c2 · intro</span>
                  <p>{about.intro || profile.about}</p>
                </div>
                <div className="pf-commit-entry">
                  <span className="pf-commit-hash">commit 7c8e21b · background</span>
                  <p>
                    {about.technical_background ||
                      'I care most about clear code, good tests, and reliable software architecture.'}
                  </p>
                </div>
                {about.software_interests && (
                  <div className="pf-commit-entry">
                    <span className="pf-commit-hash">commit 9b4e10d · focus</span>
                    <p>{about.software_interests}</p>
                  </div>
                )}
                <div className="pf-commit-entry">
                  <span className="pf-commit-hash">commit 3d90f4a · goals</span>
                  <p>
                    {about.career_objectives ||
                      'Currently open to full-time engineering roles, internships, and select freelance projects.'}
                  </p>
                </div>
              </div>

              <div className="pf-window">
                <div className="pf-window-bar">
                  <div className="pf-window-dots" aria-hidden="true">
                    <span className="pf-window-dot pf-window-dot--red" />
                    <span className="pf-window-dot pf-window-dot--yellow" />
                    <span className="pf-window-dot pf-window-dot--green" />
                  </div>
                  <span className="pf-window-title">activity</span>
                </div>
                <div className="pf-activity-body">
                  <div
                    className="pf-contrib-graph"
                    role="img"
                    aria-label="Contribution activity graph showing 1,248 contributions over 26 weeks of sample data"
                  >
                    {contribLevels.map((level, idx) => (
                      <span key={idx} className={`pf-contrib-cell pf-contrib-l${level}`} />
                    ))}
                  </div>
                  <div className="pf-activity-footer">
                    <span>1,248 contributions in the last year (sample data)</span>
                    <span className="pf-activity-legend" aria-hidden="true">
                      Less
                      <i className="pf-contrib-l0" />
                      <i className="pf-contrib-l1" />
                      <i className="pf-contrib-l2" />
                      <i className="pf-contrib-l3" />
                      <i className="pf-contrib-l4" />
                      More
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pf-stack-section" aria-label="Tech stack">
              <div className="pf-stack-header">
                <h3 className="pf-stack-heading">Skills &amp; Tech Stack</h3>
                <div className="pf-stack-filters" role="group" aria-label="Filter skills by category">
                  <button
                    type="button"
                    className={`pf-filter-btn ${selectedSkillCat === 'All' ? 'is-active' : ''}`}
                    onClick={() => setSelectedSkillCat('All')}
                  >
                    All ({skills.length})
                  </button>
                  {skillGroups.map((group) => (
                    <button
                      key={group.title}
                      type="button"
                      className={`pf-filter-btn ${selectedSkillCat === group.title ? 'is-active' : ''
                        }`}
                      onClick={() => setSelectedSkillCat(group.title)}
                    >
                      {group.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pf-stack-grid">
                {visibleSkillGroups.map((group, idx) => (
                  <div
                    key={group.title}
                    className={`pf-stack-card ${selectedSkillCat === 'All' && group.items.length >= 6
                        ? 'pf-stack-card--wide'
                        : ''
                      }`}
                  >
                    <div
                      className={`pf-stack-card-bar ${STACK_BAR_CLASSES[idx % STACK_BAR_CLASSES.length]
                        }`}
                    >
                      <span>{group.title}</span>
                      <span className="pf-stack-count">{group.items.length}</span>
                    </div>
                    <div className="pf-stack-card-body">
                      {group.items.map((item) => (
                        <span key={item.name} className="pf-skill-chip">
                          <span>{item.name}</span>
                          {item.proficiency ? (
                            <span className="pf-skill-pct">{item.proficiency}%</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="pf-section">
          <div className="pf-container">
            <h2 className="pf-section-heading">Experience</h2>

            <div className="pf-exp-grid">
              <div className="pf-timeline">
                {timelineItems.map((item, idx) => (
                  <article key={item.id} className="pf-timeline-item">
                    <span
                      className={`pf-timeline-node ${TIMELINE_NODE_CLASSES[idx % TIMELINE_NODE_CLASSES.length]
                        }`}
                      aria-hidden="true"
                    />
                    <div className="pf-timeline-top">
                      <span className="pf-timeline-date">{item.date}</span>
                      {item.org && <span className="pf-timeline-org">{item.org}</span>}
                    </div>
                    <h3 className="pf-timeline-role">{item.role}</h3>
                    <p className="pf-timeline-desc">{item.description}</p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="pf-chip-row">
                        {item.tags.map((tag) => (
                          <span key={tag} className="pf-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              <aside className="pf-window" aria-label="Certifications and education">
                <div className="pf-window-bar">
                  <div className="pf-window-dots" aria-hidden="true">
                    <span className="pf-window-dot pf-window-dot--red" />
                    <span className="pf-window-dot pf-window-dot--yellow" />
                    <span className="pf-window-dot pf-window-dot--green" />
                  </div>
                  <span className="pf-window-title">credentials.log</span>
                </div>
                <div className="pf-cred-body">
                  {certifications.length > 0 && (
                    <div>
                      <h3 className="pf-cred-group-title">Certifications</h3>
                      <div className="pf-cred-list">
                        {certifications.map((cert) => (
                          <div key={cert.id || cert.title} className="pf-cred-card">
                            <div className="pf-cred-title">{cert.title}</div>
                            <div className="pf-cred-meta">
                              {cert.organization}
                              {cert.issue_date ? ` · ${cert.issue_date}` : ''}
                            </div>
                            {cert.description && (
                              <p className="pf-cred-sub">{cert.description}</p>
                            )}
                            {cert.credential_url && (
                              <a
                                href={cert.credential_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pf-cred-meta"
                                style={{ display: 'inline-block', marginTop: '6px', textDecoration: 'underline' }}
                              >
                                View credential →
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {education.length > 0 && (
                    <div>
                      <h3 className="pf-cred-group-title">Education</h3>
                      <div className="pf-cred-list">
                        {education.map((edu) => (
                          <div key={edu.id || edu.institution} className="pf-cred-card">
                            <div className="pf-cred-title">
                              {edu.degree} — {edu.field}
                            </div>
                            <div className="pf-cred-meta">
                              {edu.institution} · {edu.start_year}–{edu.end_year || 'Present'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* TERMINAL & MESSAGE */}
        <section id="terminal" className="pf-section">
          <div className="pf-container">
            <h2 className="pf-section-heading">Ask the terminal</h2>

            <div className="pf-terminal-grid">
              <div className="pf-window pf-terminal-window">
                <div className="pf-window-bar">
                  <div className="pf-window-dots" aria-hidden="true">
                    <span className="pf-window-dot pf-window-dot--red" />
                    <span className="pf-window-dot pf-window-dot--yellow" />
                    <span className="pf-window-dot pf-window-dot--green" />
                  </div>
                  <span className="pf-window-title">~/portfolio</span>
                </div>
                <div ref={terminalOutputRef} className="pf-terminal-output" aria-live="polite">
                  {terminalLines.map((line) => (
                    <div key={line.id} className={`pf-terminal-line ${line.modifier}`}>
                      {line.text}
                    </div>
                  ))}
                </div>
                <div className="pf-terminal-quick" aria-label="Quick terminal commands">
                  {['help', 'about', 'skills', 'projects', 'contact', 'clear'].map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      className="pf-cmd-pill"
                      onClick={() => runTerminalCommand(cmd)}
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>
                <form className="pf-terminal-form" onSubmit={handleTerminalSubmit} autoComplete="off">
                  <span className="pf-terminal-prompt" aria-hidden="true">
                    $
                  </span>
                  <input
                    id="terminal-input"
                    className="pf-terminal-input"
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="help"
                    aria-label="Terminal command input"
                    spellCheck={false}
                  />
                </form>
              </div>

              <div className="pf-window">
                <div className="pf-window-bar">
                  <div className="pf-window-dots" aria-hidden="true">
                    <span className="pf-window-dot pf-window-dot--red" />
                    <span className="pf-window-dot pf-window-dot--yellow" />
                    <span className="pf-window-dot pf-window-dot--green" />
                  </div>
                  <span className="pf-window-title">message.sh</span>
                </div>
                <form className="pf-msg-form" onSubmit={handleMessageSubmit}>
                  <div className="pf-msg-row">
                    <label className="pf-msg-field">
                      <span className="pf-msg-label">Name</span>
                      <input
                        className="pf-msg-input"
                        type="text"
                        placeholder="Your name"
                        value={msgForm.name}
                        onChange={(e) => setMsgForm((p) => ({ ...p, name: e.target.value }))}
                        required
                      />
                    </label>
                    <label className="pf-msg-field">
                      <span className="pf-msg-label">Email</span>
                      <input
                        className="pf-msg-input"
                        type="email"
                        placeholder="you@example.com"
                        value={msgForm.email}
                        onChange={(e) => setMsgForm((p) => ({ ...p, email: e.target.value }))}
                        required
                      />
                    </label>
                  </div>
                  <label className="pf-msg-field">
                    <span className="pf-msg-label">Message</span>
                    <textarea
                      className="pf-msg-textarea"
                      placeholder="Say hello or share a project idea…"
                      value={msgForm.message}
                      onChange={(e) => setMsgForm((p) => ({ ...p, message: e.target.value }))}
                      required
                    />
                  </label>
                  {msgFeedback && (
                    <div
                      className={`pf-msg-status ${msgFeedback.type === 'ok' ? 'pf-msg-status--ok' : 'pf-msg-status--err'
                        }`}
                    >
                      {msgFeedback.text}
                    </div>
                  )}
                  <button type="submit" className="pf-msg-submit" disabled={msgSubmitting}>
                    {msgSubmitting ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="pf-contact">
          <div className="pf-stripe-band" aria-hidden="true" />
          <div className="pf-container pf-contact-inner">
            <h2 className="pf-contact-heading">Let’s build together</h2>
            <a className="pf-contact-email" href={`mailto:${email}`}>
              {email}
            </a>
            <div className="pf-contact-links">
              {activeSocials.map((link) => (
                <a
                  key={link.id || link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.platform}
                </a>
              ))}
              <a
                href={resumeUrl}
                target={resumeUrl.startsWith('#') ? undefined : '_blank'}
                rel={resumeUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
              >
                {hero?.resume_button_text || 'Résumé'}
              </a>
            </div>
          </div>
          <div className="pf-stripe-band" aria-hidden="true" />
        </section>
      </main>

      <footer className="pf-site-footer">
        <div className="pf-container pf-footer-inner">
          <span>© 2026</span>
          <nav className="pf-footer-nav" aria-label="Footer">
            <a href="#top">Home</a>
            <span aria-hidden="true">•</span>
            <a href="#work">Work</a>
            <span aria-hidden="true">•</span>
            <a href="#about">About</a>
            <span aria-hidden="true">•</span>
            <Link to="/admin/login">Admin</Link>
          </nav>
          <span>{displayName}</span>
        </div>
      </footer>

      {/* Desktop Custom Cursor */}
      <div
        ref={cursorRef}
        className="pf-custom-cursor"
        data-state="default"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path d="M3 2l17 8-7 2-2 7z" />
        </svg>
        <span ref={cursorLabelRef} className="pf-custom-cursor-label">
          you
        </span>
      </div>
    </div>
  );
};
