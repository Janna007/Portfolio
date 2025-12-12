import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Junior MERN Developer",
    company: "Credot LLP",
    location: "Calicut, Kerala",
    period: "Sep 2024 - Jun 2025",
    description: [
      "Built responsive and dynamic applications using React.js, Next.js, Tailwind CSS, Material UI",
      "Developed and maintained cross-platform apps in React Native for iOS and Android",
      "Improved frontend performance using lazy loading, code splitting, and advanced state management",
      "Designed and integrated RESTful and GraphQL APIs using Node.js and Express.js",
      "Implemented efficient state management using Redux Toolkit and Zustand",
      "Deployed applications using NGINX, Apache, Vercel, DigitalOcean Droplets",
    ],
    projects: ["E-Commerce Platform", "Freelance Marketplace", "Multi-Sport Tournament System"],
  },
  {
    title: "Frontend Developer Intern",
    company: "A2Z Alphabet Solutions Pvt.Ltd",
    location: "Trivandrum, Kerala",
    period: "May 2024 - Jul 2024",
    description: [
      "Built responsive user interfaces using React.js, JavaScript (ES6+), and Tailwind CSS",
      "Developed UI components for Web applications with focus on accessibility and clean layouts",
      "Integrated REST APIs into front-end components with proper error handling",
      "Wrote unit tests using Vitest to ensure component reliability",
      "Implemented client-side state management using Redux Toolkit and Zustand",
    ],
    projects: ["Web Applications", "UI Components"],
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Career Path</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-12 md:mb-16 ${
                  index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:ml-auto"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute top-0 w-4 h-4 rounded-full bg-primary border-4 border-background ${
                    index % 2 === 0
                      ? "left-0 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-1/2"
                      : "left-0 -translate-x-1/2 md:left-0 md:-translate-x-1/2"
                  }`}
                />

                <div
                  className={`glass-card-hover p-6 md:p-8 ml-8 md:ml-0 ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  {/* Header */}
                  <div className={`mb-4 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <h3 className="font-heading text-xl font-bold text-foreground">{exp.title}</h3>
                    <div className="flex items-center gap-2 mt-2 text-primary font-medium flex-wrap justify-start md:justify-end">
                      {index % 2 !== 0 && <Briefcase className="w-4 h-4 hidden md:block" />}
                      <span>{exp.company}</span>
                      {index % 2 === 0 && <Briefcase className="w-4 h-4 hidden md:block" />}
                    </div>
                    <div className={`flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        {index % 2 !== 0 && <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />}
                        <span>{item}</span>
                        {index % 2 === 0 && <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0 hidden md:block md:order-first" />}
                      </li>
                    ))}
                  </ul>

                  {/* Projects */}
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    {exp.projects.map((project) => (
                      <span
                        key={project}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
