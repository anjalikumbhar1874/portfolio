import { motion } from 'framer-motion';
import { Lightbulb, Target, Zap, Heart } from 'lucide-react';

/*
  About Me Section
  ----------------
  Philosophy statements with animated statistics.
  Personal story told through values and achievements.
*/

const philosophies = [
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Curiosity-Driven',
    description: 'I believe the best solutions come from asking "why" and "what if." Every problem is an opportunity to learn something new.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Impact-Focused',
    description: 'Technology should serve people. I build with purpose, always considering how my work affects real users and communities.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Continuous Growth',
    description: 'With 900+ coding problems solved, I embrace challenges as stepping stones. Growth happens at the edge of comfort.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Collaborative Spirit',
    description: 'The best innovations emerge from diverse perspectives. I thrive in teams where ideas flow freely and everyone learns.',
  },
];

const stats = [
  { value: '900+', label: 'Problems Solved', sublabel: 'LeetCode, HackerRank' },
  { value: '2+', label: 'Years Coding', sublabel: 'Professional experience' },
  { value: '5+', label: 'Projects Built', sublabel: 'End-to-end delivery' },
  { value: '1', label: 'Hackathon', sublabel: 'Finalist position' },
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="stat-card"
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 + index * 0.1, type: 'spring' }}
        className="stat-number"
      >
        {stat.value}
      </motion.div>
      <div className="text-foreground font-medium">{stat.label}</div>
      <div className="text-xs text-muted-foreground mt-1">{stat.sublabel}</div>
    </motion.div>
  );
}

export function AboutMe() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-radial from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-accent/5 to-transparent pointer-events-none" />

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
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm Anjali Kumbhar, a developer passionate about bridging the gap between 
            artificial intelligence and elegant user experiences.
          </p>
        </motion.div>

        {/* Philosophy grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {philosophies.map((philosophy, index) => (
            <motion.div
              key={philosophy.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 md:p-8 card-hover-lift"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                  {philosophy.icon}
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold mb-2">{philosophy.title}</h3>
                  <p className="text-muted-foreground">{philosophy.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
            By the <span className="gradient-text">Numbers</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Personal note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="glass-card max-w-3xl mx-auto p-8 md:p-12">
            <p className="text-lg md:text-xl text-foreground leading-relaxed italic">
              "The intersection of AI and human-centered design is where I find my flow. 
              Every line of code is an opportunity to create something that genuinely helps people."
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-lg">
                AK
              </div>
              <div className="text-left">
                <p className="font-display font-bold">Anjali Kumbhar</p>
                <p className="text-sm text-muted-foreground">Full-Stack & AI Developer</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
