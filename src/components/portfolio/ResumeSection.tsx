import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Eye, X, FileText, GraduationCap, Award, Briefcase } from 'lucide-react';

/*
  Resume Section
  --------------
  Clean resume preview with download option.
  Shows a summary view with expandable modal for full details.
*/

const resumeData = {
  education: [
    {
      degree: 'Bachelor of Engineering',
      field: 'Computer Science',
      institution: 'Pune University',
      year: 'Current',
    },
  ],
  certifications: [
    'AWS Cloud Practitioner',
    'Python for Data Science',
    'Full-Stack Web Development',
  ],
  achievements: [
    'Hackathon Finalist - Built innovative AI solution',
    '900+ coding problems solved across platforms',
    'Open source contributor',
  ],
};

export function ResumeSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDownload = () => {
    // Create a simple text resume for download
    const resumeText = `
ANJALI KRUSHNAT KUMBHAR
Full-Stack Developer & AI Enthusiast

EXPERIENCE
-----------
AI Intern | Zensar Technologies
- Developed AI-powered automation solutions
- Collaborated with cross-functional teams

Software Developer Intern | Siemens DISW
- Built full-stack web applications
- Worked on industrial software solutions

SKILLS
------
Frontend: React, TypeScript, Next.js, Tailwind CSS
Backend: Node.js, Express, FastAPI, Python
AI/ML: OpenCV, TensorFlow, LangChain
Database: MongoDB, PostgreSQL
Tools: Git, Docker, JWT

PROJECTS
--------
UrbanLens - AI-powered urban analytics platform
FocusFy - Smart productivity application

ACHIEVEMENTS
------------
- Hackathon Finalist
- 900+ coding problems solved
- Open source contributor

CONTACT
-------
Email: anjali.kumbhar@email.com
GitHub: github.com/anjalikumbhar
LinkedIn: linkedin.com/in/anjalikumbhar
    `.trim();

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Anjali_Kumbhar_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-20" />

      <div className="section-container relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A snapshot of my professional journey and qualifications.
          </p>
        </motion.div>

        {/* Resume preview cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg">Education</h3>
            </div>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="mb-3 last:mb-0">
                <p className="font-medium">{edu.degree}</p>
                <p className="text-sm text-muted-foreground">{edu.field}</p>
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg">Certifications</h3>
            </div>
            <ul className="space-y-2">
              {resumeData.certifications.map((cert, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {cert}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-glow-tertiary/10 text-glow-tertiary">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg">Achievements</h3>
            </div>
            <ul className="space-y-2">
              {resumeData.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-glow-tertiary mt-1.5 flex-shrink-0" />
                  {achievement}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-primary/50 font-medium transition-all hover:bg-primary/5"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye className="w-4 h-4" />
            View Full Resume
          </motion.button>

          <motion.button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium btn-glow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download className="w-4 h-4" />
            Download Resume
          </motion.button>
        </motion.div>
      </div>

      {/* Resume Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-lg" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-background/50 hover:bg-background transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Resume content */}
              <div className="space-y-8">
                {/* Header */}
                <div className="text-center pb-6 border-b border-border">
                  <h2 className="text-3xl font-display font-bold gradient-text mb-2">
                    Anjali Krushnat Kumbhar
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Full-Stack Developer & AI Enthusiast
                  </p>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="flex items-center gap-2 text-xl font-display font-bold mb-4">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Experience
                  </h3>
                  <div className="space-y-4">
                    <div className="pl-4 border-l-2 border-primary/30">
                      <h4 className="font-bold">AI Intern</h4>
                      <p className="text-primary font-medium">Zensar Technologies</p>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        <li>• Developed AI-powered automation solutions</li>
                        <li>• Collaborated with cross-functional teams</li>
                        <li>• Implemented machine learning pipelines</li>
                      </ul>
                    </div>
                    <div className="pl-4 border-l-2 border-primary/30">
                      <h4 className="font-bold">Software Developer Intern</h4>
                      <p className="text-primary font-medium">Siemens DISW</p>
                      <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                        <li>• Built full-stack web applications</li>
                        <li>• Worked on industrial software solutions</li>
                        <li>• Applied agile development methodologies</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-xl font-display font-bold mb-4">Technical Skills</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Frontend</h4>
                      <div className="flex flex-wrap gap-1">
                        {['React', 'TypeScript', 'Tailwind'].map((s) => (
                          <span key={s} className="px-2 py-1 text-xs rounded bg-secondary">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Backend</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Node.js', 'Express', 'FastAPI'].map((s) => (
                          <span key={s} className="px-2 py-1 text-xs rounded bg-secondary">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">AI/ML</h4>
                      <div className="flex flex-wrap gap-1">
                        {['OpenCV', 'TensorFlow'].map((s) => (
                          <span key={s} className="px-2 py-1 text-xs rounded bg-secondary">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Database</h4>
                      <div className="flex flex-wrap gap-1">
                        {['MongoDB', 'PostgreSQL'].map((s) => (
                          <span key={s} className="px-2 py-1 text-xs rounded bg-secondary">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Download button */}
                <div className="pt-6 border-t border-border text-center">
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium mx-auto hover:opacity-90 transition-opacity"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
