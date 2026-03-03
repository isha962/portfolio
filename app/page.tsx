"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, Copy, Check, Sparkles } from "lucide-react";
import { Hero } from "@/components/ui/animated-hero";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import DisplayCards from "@/components/ui/display-cards";
import AnoAI from "@/components/ui/animated-shader-background";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [copied, setCopied] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ik2688@nyu.edu");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const projectsData = [
    {
      title: "Criminal Identification System",
      description: "MTCNN + FaceNet achieving 98% accuracy for real-time facial recognition",
      date: "GitHub Repo",
      href: "https://github.com/isha962",
      icon: <Sparkles className="size-4 text-blue-300" />,
    },
    {
      title: "BioLLM Data Pipeline",
      description: "Dataproc PySpark ETL processing 500K+ biomedical abstracts with Airflow",
      date: "GitHub Repo",
      href: "https://github.com/isha962",
      icon: <Sparkles className="size-4 text-blue-300" />,
    },
    {
      title: "Women Safety App",
      description: "One-tap SOS alerts with live GPS tracking and evidence capture for Android",
      date: "GitHub Repo",
      href: "https://github.com/isha962",
      icon: <Sparkles className="size-4 text-blue-300" />,
    },
  ];

  const projectCards = projectsData.map((project, index) => ({
    icon: project.icon,
    title: project.title,
    description: project.description,
    date: project.date,
    href: project.href,
    target: "_blank" as const,
    className:
      index === 0
        ? "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0"
        : index === 1
        ? "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0"
        : "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
  }));

  return (
    <main className="relative w-full overflow-hidden bg-black">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <AnoAI />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section id="top" className="min-h-screen flex items-center justify-center">
          <Hero
            name="Isha Kookanapalli Math"
            tagline="Computer Engineering graduate student at NYU with a passion for building innovative solutions that bridge technology and real-world applications."
            rotatingTitles={[
              "Full-Stack Developer",
              "ML Engineer",
              "Data Scientist",
              "Cloud Architect",
            ]}
            onResumeClick={() => scrollToSection(resumeRef)}
            onProjectsClick={() => scrollToSection(projectsRef)}
            email="ik2688@nyu.edu"
            phone="+1 (917) 417-3430"
          />
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center justify-center py-20">
          <div className="max-w-4xl mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">About Me</h2>

              <div className="space-y-6 text-white/80 text-lg leading-relaxed">
                <p>
                  I am a Computer Engineering graduate student at NYU Tandon School of Engineering with a strong passion for software development, AI/ML, and data analysis. With experience in full-stack development, machine learning, and data visualization, I thrive at building innovative solutions that bridge technology and real-world applications.
                </p>

                <p>
                  I bring a problem-solving mindset, strong technical skills, and a keen eye for detail to every project. With expertise in full-stack development, machine learning, and data analysis, I excel at building efficient, user-centric solutions. I thrive in collaborative environments, quickly adapt to new technologies, and am always eager to learn and contribute.
                </p>

                <p>
                  My goal is to leverage data-driven insights and scalable software to drive impactful results. Currently seeking summer internship opportunities in software engineering, particularly in data-driven roles.
                </p>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Core Skills</h3>
                  <div className="space-y-2 text-white/70">
                    <p>• <span className="font-medium">Programming:</span> Python, SQL, Java, Kotlin, C/C++</p>
                    <p>• <span className="font-medium">Data Engineering:</span> ETL Pipelines, Airflow, BigQuery, Redshift</p>
                    <p>• <span className="font-medium">Cloud:</span> GCP, AWS</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Expertise</h3>
                  <div className="space-y-2 text-white/70">
                    <p>• <span className="font-medium">ML/AI:</span> TensorFlow, PyTorch, Keras</p>
                    <p>• <span className="font-medium">Tools:</span> Docker, Kubernetes, Pandas, NumPy</p>
                    <p>• <span className="font-medium">Analytics:</span> Power BI, Looker Studio</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Resume Section */}
        <section id="resume" ref={resumeRef} className="min-h-screen flex items-center justify-center py-20">
          <div className="w-full">
            <ContainerScroll titleComponent={<h2 className="text-4xl md:text-5xl font-bold text-white">Resume</h2>}>
              <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-8 overflow-y-auto">
                <div className="max-w-3xl mx-auto space-y-8">
                  {/* Education */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">Education</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-blue-500 pl-4">
                        <h4 className="text-xl font-semibold text-white">MS in Computer Engineering</h4>
                        <p className="text-blue-400">NYU Tandon School Of Engineering</p>
                        <p className="text-white/70">Sept 2024 - May 2026 | New York, USA</p>
                        <p className="text-white/60 text-sm mt-2">Relevant Coursework: Machine Learning, Deep Learning, Data Structures & Algorithms, Big Data</p>
                      </div>
                      <div className="border-l-4 border-blue-500 pl-4">
                        <h4 className="text-xl font-semibold text-white">BE in Computer Science</h4>
                        <p className="text-blue-400">JSS Institute Of Technical Education</p>
                        <p className="text-white/70">Jan 2020 - May 2024 | Bengaluru, India</p>
                      </div>
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">Experience</h3>
                    <div className="space-y-6">
                      <div className="border-l-4 border-green-500 pl-4">
                        <h4 className="text-xl font-semibold text-white">Software Engineering Intern</h4>
                        <p className="text-green-400">Assure AI</p>
                        <p className="text-white/70">June 2025 – August 2025 | Boston, MA, USA</p>
                        <ul className="text-white/70 text-sm mt-2 space-y-1">
                          <li>• Architected Neo4j analytics pipelines improving query performance by 28%</li>
                          <li>• Created optimized Cypher queries reducing average search time by 30%</li>
                          <li>• Reduced failed pipeline runs by 15% through standardized validation</li>
                        </ul>
                      </div>

                      <div className="border-l-4 border-green-500 pl-4">
                        <h4 className="text-xl font-semibold text-white">Software Engineer Intern</h4>
                        <p className="text-green-400">Donyati</p>
                        <p className="text-white/70">May 2024 – Aug 2024 | Bengaluru, India</p>
                        <ul className="text-white/70 text-sm mt-2 space-y-1">
                          <li>• Developed scalable backend services using Google Cloud Functions</li>
                          <li>• Revamped backend services increasing throughput by 20%</li>
                          <li>• Implemented monitoring for ETL jobs cutting troubleshooting time by 25%</li>
                        </ul>
                      </div>

                      <div className="border-l-4 border-green-500 pl-4">
                        <h4 className="text-xl font-semibold text-white">AI/ML Intern</h4>
                        <p className="text-green-400">Tequed Labs</p>
                        <p className="text-white/70">Aug 2023 – Sept 2023 | Bengaluru, India</p>
                        <ul className="text-white/70 text-sm mt-2 space-y-1">
                          <li>• Created image identification system achieving 95% accuracy</li>
                          <li>• Streamlined data exploration reducing analysis time by 30%</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Download Button */}
                  <div className="flex gap-4 pt-4">
                    <Button asChild className="gap-2">
                      <a href="/resume.pdf" download>
                        Download PDF
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </ContainerScroll>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" ref={projectsRef} className="min-h-screen flex items-center justify-center py-20">
          <div className="w-full max-w-6xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-20"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white text-center">Featured Projects</h2>

              <div className="flex justify-center pt-8">
                <DisplayCards cards={projectCards} />
              </div>

              <div className="text-center pt-32">
                <p className="text-white/70 mb-4">Explore more projects on GitHub</p>
                <Button asChild>
                  <a href="https://github.com/isha962" target="_blank" rel="noreferrer" className="gap-2">
                    <Github className="w-4 h-4" />
                    Visit GitHub Profile
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
          <div className="max-w-2xl mx-auto px-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white text-center">Get In Touch</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Email</p>
                      <p className="text-white font-medium">ik2688@nyu.edu</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopyEmail}
                      className="ml-auto"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                      <Phone className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Phone</p>
                      <a href="tel:+19174173430" className="text-white font-medium hover:text-blue-400">
                        +1 (917) 417-3430
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Location</p>
                      <p className="text-white font-medium">New York, USA</p>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button asChild variant="outline" size="lg" className="gap-2">
                      <a href="https://linkedin.com/in/isha-kookanapalli-math-aa4494257" target="_blank" rel="noreferrer">
                        <Linkedin className="w-5 h-5" />
                        LinkedIn
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="gap-2">
                      <a href="https://github.com/isha962" target="_blank" rel="noreferrer">
                        <Github className="w-5 h-5" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="bg-slate-900/50 rounded-lg p-8 border border-white/10">
                  <form className="space-y-4">
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Name</label>
                      <input
                        type="text"
                        className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-white text-sm font-medium mb-2">Message</label>
                      <textarea
                        className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:border-blue-500 resize-none"
                        placeholder="Your message"
                        rows={4}
                      />
                    </div>
                    <Button className="w-full">Send Message</Button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8">
          <div className="max-w-6xl mx-auto px-4 text-center text-white/50">
            <p>© 2026 Isha Kookanapalli Math. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
