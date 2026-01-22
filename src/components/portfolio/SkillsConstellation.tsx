import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/*
  Skills Constellation
  --------------------
  Interactive floating skill nodes arranged in a constellation pattern.
  Each node reveals more detail on hover and animates into view on scroll.
  
  Design: Nodes are positioned in a semi-random pattern with connecting lines
  that create a neural network / constellation visual effect.
*/

interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'ai' | 'database' | 'tools';
  level: number; // 1-5
  x: number; // percentage position
  y: number;
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'frontend', level: 5, x: 15, y: 25 },
  { name: 'TypeScript', category: 'frontend', level: 4, x: 35, y: 15 },
  { name: 'Tailwind CSS', category: 'frontend', level: 5, x: 25, y: 45 },
  { name: 'Next.js', category: 'frontend', level: 4, x: 10, y: 60 },
  
  // Backend
  { name: 'Node.js', category: 'backend', level: 5, x: 55, y: 20 },
  { name: 'Express', category: 'backend', level: 4, x: 70, y: 35 },
  { name: 'FastAPI', category: 'backend', level: 4, x: 60, y: 55 },
  { name: 'Python', category: 'backend', level: 4, x: 45, y: 40 },
  
  // AI/ML
  { name: 'OpenCV', category: 'ai', level: 4, x: 80, y: 20 },
  { name: 'TensorFlow', category: 'ai', level: 3, x: 85, y: 45 },
  { name: 'LangChain', category: 'ai', level: 3, x: 75, y: 60 },
  
  // Database
  { name: 'MongoDB', category: 'database', level: 5, x: 40, y: 70 },
  { name: 'PostgreSQL', category: 'database', level: 4, x: 20, y: 75 },
  
  // Tools
  { name: 'Git', category: 'tools', level: 5, x: 55, y: 80 },
  { name: 'Docker', category: 'tools', level: 3, x: 70, y: 75 },
  { name: 'JWT', category: 'tools', level: 4, x: 85, y: 70 },
];

const categoryColors: Record<string, string> = {
  frontend: 'from-cyan-400 to-blue-500',
  backend: 'from-green-400 to-emerald-500',
  ai: 'from-purple-400 to-violet-500',
  database: 'from-orange-400 to-amber-500',
  tools: 'from-pink-400 to-rose-500',
};

const categoryLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'AI & ML',
  database: 'Database',
  tools: 'Tools',
};

function SkillNode({ skill, index }: { skill: Skill; index: number }) {
  const size = 60 + skill.level * 12;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="absolute group cursor-pointer"
      style={{
        left: `${skill.x}%`,
        top: `${skill.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Glow effect */}
      <div
        className={`absolute inset-0 rounded-full bg-gradient-to-br ${categoryColors[skill.category]} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300`}
        style={{ width: size * 1.5, height: size * 1.5, margin: -size * 0.25 }}
      />
      
      {/* Node circle */}
      <motion.div
        className={`relative flex items-center justify-center rounded-full bg-gradient-to-br ${categoryColors[skill.category]} p-[2px]`}
        style={{ width: size, height: size }}
        whileHover={{ scale: 1.15 }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
          <span className="text-xs md:text-sm font-medium text-foreground text-center px-2">
            {skill.name}
          </span>
        </div>
      </motion.div>

      {/* Tooltip on hover */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
        <div className="glass-card px-4 py-2 rounded-lg whitespace-nowrap">
          <p className="text-sm font-medium">{skill.name}</p>
          <p className="text-xs text-muted-foreground">{categoryLabels[skill.category]}</p>
          <div className="flex gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < skill.level ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsConstellation() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Section header */}
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Skills <span className="gradient-text">Constellation</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A universe of technologies I work with daily. Hover over each star to explore.
          </p>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {Object.entries(categoryLabels).map(([key, label]) => (
            <div key={key} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${categoryColors[key]}`} />
              <span className="text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Constellation container */}
      <div ref={ref} className="relative h-[600px] md:h-[700px] max-w-6xl mx-auto px-4">
        {/* Connecting lines (SVG background) */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
          {skills.map((skill, i) => {
            // Connect to 2-3 nearby skills
            const connections = skills
              .filter((_, j) => j !== i && Math.abs(skill.x - skills[j].x) < 30 && Math.abs(skill.y - skills[j].y) < 30)
              .slice(0, 2);
            
            return connections.map((target, ci) => (
              <motion.line
                key={`${i}-${ci}`}
                x1={`${skill.x}%`}
                y1={`${skill.y}%`}
                x2={`${target.x}%`}
                y2={`${target.y}%`}
                stroke="url(#lineGradient)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 1.5, delay: i * 0.05 }}
              />
            ));
          })}
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
          </defs>
        </svg>

        {/* Skill nodes */}
        {skills.map((skill, index) => (
          <SkillNode key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </section>
  );
}
