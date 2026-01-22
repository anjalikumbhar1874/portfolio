import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Eye, Cpu, Video, Monitor } from 'lucide-react';

/*
  Projects Section
  ----------------
  Interactive project cards with modal case study view.
  Each card has a hover effect and opens a detailed modal on click.
*/

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  icon: React.ReactNode;
  gradient: string;
  liveUrl?: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    id: 'urbanlens',
    title: 'UrbanLens',
    subtitle: 'Computer Vision for Smart Cities',
    description: 'AI-powered urban analytics platform that transforms video feeds into actionable insights for city planners.',
    longDescription: 'UrbanLens represents my passion for applying AI to real-world challenges. By leveraging computer vision and machine learning, this platform analyzes urban environments in real-time, providing insights on traffic flow, pedestrian patterns, and infrastructure usage. Built with a focus on privacy-first design and scalable architecture.',
    technologies: ['Python', 'OpenCV', 'FastAPI', 'React', 'TensorFlow', 'MongoDB'],
    features: [
      'Real-time video stream analysis',
      'Traffic pattern recognition',
      'Privacy-preserving anonymization',
      'Interactive dashboard with visualizations',
      'RESTful API for third-party integrations',
    ],
    icon: <Eye className="w-8 h-8" />,
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'focusfy',
    title: 'FocusFy',
    subtitle: 'AI-Powered Productivity Suite',
    description: 'Smart focus and productivity application that adapts to your work patterns using machine learning.',
    longDescription: 'FocusFy was born from my own struggles with maintaining focus in a distraction-filled world. This application uses behavioral analysis to understand your productivity patterns and provides personalized recommendations. Features include smart break scheduling, focus session tracking, and integration with popular productivity tools.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS'],
    features: [
      'Adaptive focus session management',
      'Smart break scheduling algorithm',
      'Productivity analytics dashboard',
      'Cross-device synchronization',
      'Integration with calendar apps',
    ],
    icon: <Cpu className="w-8 h-8" />,
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    id: 'portfolio-3d',
    title: 'This Portfolio',
    subtitle: '3D Interactive Experience',
    description: 'A creative showcase of skills combining React Three Fiber, Framer Motion, and modern web technologies.',
    longDescription: 'The very site you\'re exploring right now! Built as a demonstration of what\'s possible when creativity meets technology. Features smooth scrolling with Lenis, 3D elements with React Three Fiber, complex animations with Framer Motion, and a fully responsive design system with multiple themes.',
    technologies: ['React', 'TypeScript', 'Three.js', 'Framer Motion', 'GSAP', 'Tailwind'],
    features: [
      '3D floating orb animations',
      'Smooth scroll experience',
      'Multi-theme support',
      'Responsive constellation layout',
      'Performance optimized',
    ],
    icon: <Monitor className="w-8 h-8" />,
    gradient: 'from-green-500 to-emerald-600',
  },
];

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="project-card h-full">
        {/* Gradient header */}
        <div className={`relative h-48 bg-gradient-to-br ${project.gradient} p-6 flex items-end`}>
          <div className="absolute top-6 right-6 text-white/80">
            {project.icon}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="relative z-10">
            <h3 className="text-xl font-display font-bold text-white">{project.title}</h3>
            <p className="text-sm text-white/80">{project.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
          
          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-secondary text-secondary-foreground"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* View prompt */}
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              View case study
            </span>
            <motion.div
              className="text-primary"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-lg" />

      {/* Modal content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/50 hover:bg-background transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className={`relative h-56 bg-gradient-to-br ${project.gradient} p-8 flex items-end`}>
          <div className="absolute top-8 right-8 text-white/60">
            {project.icon}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <div className="relative z-10">
            <h2 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h2>
            <p className="text-lg text-white/80">{project.subtitle}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          {/* Description */}
          <p className="text-lg text-foreground leading-relaxed mb-8">
            {project.longDescription}
          </p>

          {/* Technologies */}
          <div className="mb-8">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Key Features
            </h4>
            <ul className="grid md:grid-cols-2 gap-3">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-4 h-4" />
                View Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-secondary transition-colors font-medium"
              >
                <Github className="w-4 h-4" />
                Source Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-32 relative">
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects where I've applied AI and full-stack development 
            to solve interesting problems.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
