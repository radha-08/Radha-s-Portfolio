import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Users } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable, and readable code following industry standards.",
  },
  {
    icon: Rocket,
    title: "High Performance",
    description:
      "Building fast, optimized, and scalable applications with best practices.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working closely with teams to deliver impactful and user-focused products.",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding relative overflow-hidden bg-card/10"
    >
      <div className="container mx-auto">

        {/* ================= Heading ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          
          {/* ================= Paragraph ================= */}
          <p className="text-muted-foreground text-lg leading-relaxed mb-3">
         I'm a Full Stack Developer with 2 years of experience building responsive, scalable, and high-performance <b className="">Web & Mobile applications</b>. Proficient in MERN and MEAN stacks, I specialize in API integration and delivering seamless user experiences with robust functionality. I enjoy crafting elegant interfaces and collaborating with teams to build impactful software solutions.

    </p>
           
        </motion.div>

        {/* ================= Feature Cards ================= */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.25 }}
              whileHover={{ y: -10 }}
              className="group relative flex-1 max-w-sm"
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/40 via-transparent to-primary/40 opacity-0 group-hover:opacity-100 transition duration-500 blur-sm" />

              {/* Card */}
              <div className="relative h-full rounded-3xl p-8 bg-background/70 backdrop-blur-xl 
                              border border-border/50 shadow-lg hover:shadow-2xl 
                              transition-all duration-500 text-center">

                {/* Icon */}
                <div className="relative mb-6 flex justify-center">
                  <div className="absolute w-16 h-16 rounded-full bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
                  <div className="relative w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
