import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

/*
  Experience Timeline
  -------------------
  Vertical animated timeline with scroll-triggered reveals.
  Each experience card animates in from alternating sides.
  The timeline line grows as the user scrolls.
*/

interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  type: 'work' | 'internship';
}

const experiences: Experience[] = [
  {
    id: 'zensar',
    company: 'Zensar Technologies',
    role: 'AI Intern',
    period: 'Recent',
    location: 'India',
    description: 'Diving deep into the intersection of artificial intelligence and enterprise solutions. Building intelligent systems that transform how businesses operate.',
    highlights: [
      'Developed AI-powered automation solutions',
      'Collaborated with cross-functional teams',
      'Implemented machine learning pipelines',
    ],
    type: 'internship',
  },
  {
    id: 'siemens',
    company: 'Siemens DISW',
    role: 'Software Developer Intern',
    period: 'Previous',
    location: 'India',
    description: 'Contributed to digital industry software solutions at one of the world\'s leading technology companies. Gained exposure to enterprise-scale development practices.',
    highlights: [
      'Built full-stack web applications',
      'Worked on industrial software solutions',
      'Applied agile development methodologies',
    ],
    type: 'internship',
  },
];

function TimelineCard({ experience, index }: { experience: Experience; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex items-center ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } gap-8 mb-16 last:mb-0`}
    >
      {/* Timeline dot */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="timeline-dot"
        />
      </div>

      {/* Card */}
      <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
        <motion.div
          className="glass-card p-6 md:p-8 card-hover-lift"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${
                experience.type === 'work' 
                  ? 'bg-primary/20 text-primary'
                  : 'bg-accent/20 text-accent'
              }`}>
                {experience.type === 'work' ? 'Full-time' : 'Internship'}
              </span>
              <h3 className="text-xl md:text-2xl font-display font-bold text-foreground">
                {experience.role}
              </h3>
              <p className="text-lg gradient-text font-medium">{experience.company}</p>
            </div>
            <Briefcase className="w-6 h-6 text-primary flex-shrink-0" />
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {experience.period}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {experience.location}
            </span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground mb-4">{experience.description}</p>

          {/* Highlights */}
          <ul className="space-y-2">
            {experience.highlights.map((highlight, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-2 text-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {highlight}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-30" />

      <div className="section-container relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Experience <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My path through technology companies, building solutions that make an impact.
          </p>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical timeline line */}
          <motion.div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 origin-top"
            style={{
              background: 'linear-gradient(180deg, hsl(var(--primary) / 0.5), hsl(var(--accent) / 0.5))',
            }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Experience cards */}
          {experiences.map((experience, index) => (
            <TimelineCard key={experience.id} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
