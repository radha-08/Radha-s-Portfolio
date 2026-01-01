import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, X } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showThanks, setShowThanks] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowThanks(true);

    // Automatically close the modal after 4 seconds
    setTimeout(() => {
      setShowThanks(false);
    }, 4000);
  };

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-semibold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Available to join immediately. Open to relocation.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "lakshmiradha.anna@gmail.com",
                href: "mailto:lakshmiradha.anna@gmail.com",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91 9666201921",
                href: "tel:+919666201921",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Hyderabad",
                href: null,
              },
            ].map((contact, index) => (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="card-elevated p-6 text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                  <contact.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-1">{contact.label}</p>
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-foreground hover:text-primary transition-colors duration-300"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <p className="text-foreground">{contact.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card-elevated p-8 md:p-10"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors duration-300"
                  placeholder="Subject"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-all duration-300 glow-gold"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Thank You Modal */}
      <AnimatePresence>
        {showThanks && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="bg-card rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
            >
              <h3 className="text-2xl font-semibold mb-4">
                Thank you for reaching out!
              </h3>
              <p className="text-muted-foreground mb-6">
                I appreciate your message. You can also contact me directly via:
              </p>

              <div className="flex justify-center gap-4 mb-4">
                <a
                  href="https://github.com/radha-08"
                  target="_blank"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90"
                >
                  <Github size={16} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/a-lakshmi-radhapreethi-034173235/"
                  target="_blank"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary text-primary text-sm hover:bg-primary/10"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>

              <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" /> lakshmiradha.anna@gmail.com
                <Phone className="w-4 h-4" /> +91 9666201921
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
