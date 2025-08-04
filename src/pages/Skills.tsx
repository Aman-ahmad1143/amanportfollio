import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Skills = () => {
  const [visibleSections, setVisibleSections] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => [...prev, entry.target.id]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const isVisible = (sectionId: string) => visibleSections.includes(sectionId);

  const skills = [
    "Technical Proficiency",
    "Problem Solving", 
    "Collaboration",
    "Time Management",
    "Website Testing",
    "Programming & Development"
  ];

  const projects = [
    "Pet Services Website",
    "To Do List",
    "A Noble Price Distribution Website (Front-end)",
    "A Web Page for a Stationary Shop",
    "Dashboard for a Solar Company"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <div 
            id="hero"
            data-animate
            className={`${isVisible('hero') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
              Skills & Projects
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Showcasing my expertise and the projects that demonstrate my capabilities in web development.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6">
        <div className="container mx-auto">
          <div 
            id="skills-title"
            data-animate
            className={`${isVisible('skills-title') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h2 className="section-title text-center">Core Skills</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skills.map((skill, index) => (
              <div
                key={skill}
                id={`skill-${index}`}
                data-animate
                className={`glass-card p-6 text-center hover:scale-105 transition-all duration-300 group ${
                  isVisible(`skill-${index}`) ? 'scale-in visible' : 'scale-in'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-full mx-auto mb-4 flex items-center justify-center group-hover:animate-glow">
                  <div className="w-8 h-8 bg-primary-foreground rounded-full"></div>
                </div>
                <h3 className="text-lg font-semibold text-primary-glow">{skill}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-6">
        <div className="container mx-auto">
          <div 
            id="projects-title"
            data-animate
            className={`${isVisible('projects-title') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h2 className="section-title text-center">Featured Projects</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div
                key={project}
                id={`project-${index}`}
                data-animate
                className={`glass-card p-8 hover:scale-105 transition-all duration-300 group cursor-pointer ${
                  isVisible(`project-${index}`) ? 
                    (index % 2 === 0 ? 'slide-in-left visible' : 'slide-in-right visible') : 
                    (index % 2 === 0 ? 'slide-in-left' : 'slide-in-right')
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-glow rounded-lg flex items-center justify-center group-hover:animate-glow flex-shrink-0">
                    <span className="text-primary-foreground font-bold text-lg">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary-glow mb-2 group-hover:text-primary-glow transition-colors">
                      {project}
                    </h3>
                    <p className="text-muted-foreground">
                      {getProjectDescription(project)}
                    </p>
                    <div className="mt-4">
                      <button className="text-primary hover:text-primary-glow transition-colors font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Showcase */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div 
            id="showcase"
            data-animate
            className={`glass-card p-8 max-w-4xl mx-auto ${isVisible('showcase') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h3 className="text-3xl font-bold gradient-text text-center mb-8">
              Why Choose My Development Skills?
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-glow"></div>
                  <span className="text-lg">Responsive Design Expertise</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-glow"></div>
                  <span className="text-lg">Modern Framework Proficiency</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-glow"></div>
                  <span className="text-lg">Performance Optimization</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-glow"></div>
                  <span className="text-lg">Clean, Maintainable Code</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-glow"></div>
                  <span className="text-lg">Cross-browser Compatibility</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full animate-glow"></div>
                  <span className="text-lg">Agile Development Approach</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

// Helper function to get project descriptions
const getProjectDescription = (project: string): string => {
  const descriptions: { [key: string]: string } = {
    "Pet Services Website": "A comprehensive platform for pet care services with booking and management features.",
    "To Do List": "A dynamic task management application with local storage and intuitive user interface.",
    "A Noble Price Distribution Website (Front-end)": "An elegant frontend for displaying Nobel Prize winners and their achievements.",
    "A Web Page for a Stationary Shop": "A responsive e-commerce interface for a local stationary business.",
    "Dashboard for a Solar Company": "An administrative dashboard for monitoring solar energy systems and analytics."
  };
  return descriptions[project] || "A professional web development project showcasing modern design and functionality.";
};

export default Skills;