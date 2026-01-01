import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const experiences = [
  {
    type: "work",
    title: "Full Stack Developer",
    company: "CustQ Software",
    period: "Mar 2024 – Present",
    points: [
      "Developed high-performing full-stack web apps using React, Node.js, and MongoDB",
      "Integrated APIs and optimized databases for speed and reliability",
      "Designed responsive, engaging user interfaces for all devices",
      "Collaborated with teams to deliver scalable, maintainable solutions",
    ],
  },
  {
    type: "work",
    title: "Web Developer Intern",
    company: "Spider-Tech",
    period: "Aug 2023 - Dec 2023",
    points: [
      "Built and maintained responsive web apps using JavaScript, Bootstrap, and Python",
      "Optimized SQL databases for fast and efficient data handling",
      "Collaborated on debugging, version control (Git), and UI/UX improvements",
    ],
  },
];

const education = [
  {
    degree: "B.Tech - Computer Science and Engineering",
    institution: "LITAM, Guntur",
    year: "May-2023",
    gpa: "CGPA: 7.53",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "SVKP Jr. College, Sattenapalli",
    year: "Apr-2019",
    gpa: "GPA: 9.63",
  },
  // {
  //   degree: "SSC",
  //   institution: "SRBK, Sattenapalli",
  //   year: "2017",
  //   gpa: "GPA: 9",
  // },
];

const certifications = [
  "MEAN Full Stack Developer Certification - DRF",
  "AI Intern Certification - Code-Soft (ML, Neural Networks, NLP)",
];

const TimelineCard = ({ children }) => (
  <div className="relative pl-10">
    <span className="absolute left-0 top-2 w-3 h-3 rounded-full bg-primary" />
    <div className="border-l-2 border-primary absolute left-1 top-5 h-full" />
    {children}
  </div>
);

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-card/20" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Professional experience, education, and achievements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-6 h-6 text-primary" />
              <h3 className="font-heading text-2xl font-semibold">Experience</h3>
            </div>
            <div className="space-y-8 relative">
              {experiences.map((exp, index) => (
                <TimelineCard key={exp.title + exp.company}>
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    whileHover={{ scale: 1.03, y: -3, boxShadow: "0 15px 35px rgba(0,0,0,0.15)" }}
                    className="card-elevated p-6 rounded-xl bg-gradient-to-br from-card/50 via-card/30 to-card/70 border border-white/10 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2 gap-2">
                      <h4 className="font-heading text-lg font-semibold">{exp.title}</h4>
                      <span className="text-primary text-sm font-medium">{exp.period}</span>
                    </div>
                    <p className="text-muted-foreground mb-4 font-medium">{exp.company}</p>
                    <ul className="space-y-2 pl-4">
                      {exp.points.map((point, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-2 h-2 rounded-full bg-primary mt-1 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </TimelineCard>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-12">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h3 className="font-heading text-2xl font-semibold">Education</h3>
              </div>
              <div className="space-y-4 relative">
                {education.map((edu, index) => (
                  <TimelineCard key={edu.degree}>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      whileHover={{ scale: 1.02, boxShadow: "0 12px 28px rgba(0,0,0,0.1)" }}
                      className="card-elevated p-5 rounded-xl bg-gradient-to-br from-card/50 via-card/30 to-card/70 border border-white/10 transition-all duration-300"
                    >
                      <h4 className="font-semibold mb-1">{edu.degree}</h4>
                      <p className="text-muted-foreground text-sm mb-1">{edu.institution}</p>
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-primary">{edu.year}</span>
                        <span className="text-muted-foreground">{edu.gpa}</span>
                      </div>
                    </motion.div>
                  </TimelineCard>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Award className="w-6 h-6 text-primary" />
                <h3 className="font-heading text-2xl font-semibold">Certifications</h3>
              </div>
              <div className="space-y-3 relative">
                {certifications.map((cert, index) => (
                  <TimelineCard key={cert}>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.02, boxShadow: "0 12px 28px rgba(0,0,0,0.12)" }}
                      className="card-elevated p-4 flex items-center gap-3 rounded-xl bg-gradient-to-br from-card/50 via-card/30 to-card/70 border border-white/10 transition-all duration-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <p className="text-sm font-medium">{cert}</p>
                    </motion.div>
                  </TimelineCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
