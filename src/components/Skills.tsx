import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code,
  Server,
  Database,
  Wrench,
  CheckCircle,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Angular", "Bootstrap"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "Python", "Next.js"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "SQL"],
  },
  {
    title: "Tools & Concepts",
    icon: Wrench,
    skills: [
      "GitHub",
      "RESTful APIs",
      "JWT Authentication",
      "Cross-Browser Compatibility",
    ],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding bg-card/50 relative overflow-hidden"
    >
      <div className="container mx-auto">

        {/* ================= Heading ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Technologies, frameworks, and tools I use to build scalable and
            high-quality applications
          </p>
        </motion.div>

        {/* ================= Skill Cards ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: categoryIndex * 0.15 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Glow Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 via-transparent to-primary/40 opacity-0 group-hover:opacity-100 blur-sm transition duration-500" />

                {/* Card */}
                <div className="relative h-full rounded-2xl p-6 bg-background/70 backdrop-blur-xl 
                                border border-border/50 shadow-lg hover:shadow-2xl 
                                transition-all duration-500">

                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-primary">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          duration: 0.4,
                          delay:
                            categoryIndex * 0.15 + skillIndex * 0.05,
                        }}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full 
                                   bg-secondary/70 text-sm text-foreground 
                                   border border-border/40 
                                   hover:bg-primary/10 hover:text-primary 
                                   transition-all duration-300 cursor-default"
                      >
                        <CheckCircle className="w-3.5 h-3.5 text-primary/70" />
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
