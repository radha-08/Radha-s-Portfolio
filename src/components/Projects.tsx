import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  ExternalLink,
  Calendar,
  Users,
  ShoppingBag,
  Github,
  Linkedin,
  X,
  Mail,
} from "lucide-react";

const projects = [
  {
    title: "Beauty Appointment Booking App",
    tech: "MERN Stack",
    icon: Calendar,
    year: "2024",
    role: "Full Stack Developer",
    status: "Completed",
    description:
      "Scalable appointment booking platform with real-time communication and online payments.",
    highlights: ["Real-time Chat", "Payments", "Maps API"],
    features: [
      "REST APIs for appointment booking & staff management",
      "JWT authentication with protected routes",
      "Mobile-friendly React UI",
      "Socket.io real-time chat",
      "Google Maps API for salon tracking",
      "Razorpay payment integration",
      "Email & SMS notifications",
    ],
    github: "https://github.com/radha-08",
    linkedin: "https://www.linkedin.com/in/a-lakshmi-radhapreethi-034173235/",
  },
  {
    title: "School Management System",
    tech: "MERN Stack",
    icon: Users,
    year: "2023",
    role: "Frontend & API Developer",
    status: "Completed",
    description:
      "Role-based school ERP for managing academics, communication, and tracking.",
    highlights: ["Role-based Access", "Tracking", "Dashboards"],
    features: [
      "JWT-secured role-based routing",
      "Attendance & result management APIs",
      "Teacher–Student messaging system",
      "Admin dashboard with analytics",
      "Google APIs for transport tracking",
      "Email alerts & reports",
    ],
    github: "https://github.com/radha-08",
    linkedin: "https://www.linkedin.com/in/a-lakshmi-radhapreethi-034173235/",
  },
  {
    title: "Ayurvedic Products Website",
    tech: "MEAN Stack",
    icon: ShoppingBag,
    year: "2023",
    role: "Frontend Developer",
    status: "Completed",
    description:
      "E-commerce website with secure checkout and analytics integrations.",
    highlights: ["E-commerce", "Payments", "Analytics"],
    features: [
      "Angular-based dynamic UI",
      "Optimized performance & SEO",
      "Razorpay secure payments",
      "Google Analytics & Tag Manager",
      "Order & shipping tracking APIs",
    ],
    github: "https://github.com/radha-08",
    linkedin: "https://www.linkedin.com/in/a-lakshmi-radhapreethi-034173235/",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section-padding bg-card/50" ref={ref}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real-world applications built with modern tech stacks
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => setActiveProject(project)}
              className="cursor-pointer card-elevated border border-transparent hover:border-primary/30 transition-all duration-500"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <project.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {project.tech}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                {/* Extra card data */}
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-1 rounded bg-muted">{project.year}</span>
                  <span className="px-2 py-1 rounded bg-muted">{project.role}</span>
                  <span className="px-2 py-1 rounded bg-primary/10 text-primary">
                    {project.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
 
      {/* Note for future updates */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6, delay: 0.3 }}
  className="mt-12 text-center space-y-3"
>
  <p className="text-sm text-muted-foreground">
    Note: Some projects are ongoing and will include additional CRM and e-commerce
    features. For updates and communication, connect via the links below:
  </p>

  <div className="flex justify-center gap-4 flex-wrap">
    <a
      href="https://github.com/radha-08"
      target="_blank"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 text-white text-sm hover:bg-gray-700 transition-colors"
    >
      <Github size={16} /> GitHub
    </a>
    <a
      href="https://www.linkedin.com/in/a-lakshmi-radhapreethi-034173235/"
      target="_blank"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm hover:bg-blue-600 transition-colors"
    >
      <Linkedin size={16} /> LinkedIn
    </a>
    <a
      href="mailto:lakshmiradha.anna@gmail.com"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-500 transition-colors"
    >
      <Mail size={16} /> Email
    </a>
  </div>
</motion.div>


        {/* Modal */}
        <AnimatePresence>
          {activeProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.85, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.85, y: 50 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-gradient-to-br from-card via-card to-primary/5 p-6 shadow-2xl"
              >
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-primary"
                >
                  <X />
                </button>

                <h3 className="text-2xl font-semibold mb-1">{activeProject.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{activeProject.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {activeProject.highlights.map((item, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {activeProject.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-2 h-2 rounded-full bg-foreground/60 mt-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="flex gap-4 flex-wrap">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90"
                  >
                    <Github size={16} /> GitHub Access
                  </a>
                  <a
                    href={activeProject.linkedin}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary text-sm hover:bg-primary/10"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
