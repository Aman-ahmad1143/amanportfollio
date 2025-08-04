import { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import profilePhoto from '../assets/profile-photo.jpg';

const Home = () => {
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

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div 
              id="hero-text"
              data-animate
              className={`space-y-6 ${isVisible('hero-text') ? 'fade-in visible' : 'fade-in'}`}
            >
              <h1 className="text-5xl md:text-7xl font-bold">
                Hi, I'm a <span className="gradient-text">Web Developer</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Passionate about creating exceptional digital experiences through clean code and innovative design.
              </p>
              <div className="flex space-x-4">
                <button className="glow-button">
                  View My Work
                </button>
                <button className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground py-3 px-6 rounded-lg transition-all duration-300">
                  Contact Me
                </button>
              </div>
            </div>
            
            <div 
              id="hero-image"
              data-animate
              className={`relative ${isVisible('hero-image') ? 'scale-in visible' : 'scale-in'}`}
            >
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow rounded-full animate-glow opacity-75"></div>
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="relative z-10 w-full h-full object-cover rounded-full border-4 border-primary animate-float"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6">
        <div className="container mx-auto">
          <div 
            id="about-content"
            data-animate
            className={`max-w-4xl mx-auto ${isVisible('about-content') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h2 className="section-title text-center">About Me</h2>
            <div className="glass-card p-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Skilled Web Developer with extensive experience in building responsive, user-centric websites and web
                applications. Proficient in both front-end and back-end development, with expertise in HTML, CSS,
                JavaScript, and modern frameworks. Proven ability to translate ideas into seamless, visually engaging digital
                experiences. Dedicated to writing clean, efficient, and maintainable code while leveraging the latest web
                technologies to deliver scalable and high-performance solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-6">
        <div className="container mx-auto">
          <div 
            id="education-title"
            data-animate
            className={`${isVisible('education-title') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h2 className="section-title text-center">Education</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                institution: "National Textile University",
                degree: "BS Computer Science",
                grade: "CGPA: 3.04",
                id: "edu-1"
              },
              {
                institution: "Tips College, Faisalabad",
                degree: "FSc - Pre Engineering",
                grade: "76%",
                id: "edu-2"
              },
              {
                institution: "Chiniot Islamia School and College",
                degree: "Matric",
                grade: "84.9%",
                id: "edu-3"
              }
            ].map((edu, index) => (
              <div
                key={edu.id}
                id={edu.id}
                data-animate
                className={`glass-card p-6 hover:scale-105 transition-all duration-300 ${
                  isVisible(edu.id) ? 'slide-in-left visible' : 'slide-in-left'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <h3 className="text-xl font-bold text-primary-glow mb-2">{edu.institution}</h3>
                <p className="text-lg font-medium mb-2">{edu.degree}</p>
                <p className="text-primary font-semibold">{edu.grade}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section id="additional" className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div 
            id="additional-title"
            data-animate
            className={`${isVisible('additional-title') ? 'fade-in visible' : 'fade-in'}`}
          >
            <h2 className="section-title text-center">Additional Information</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div 
              id="languages"
              data-animate
              className={`glass-card p-6 ${isVisible('languages') ? 'slide-in-left visible' : 'slide-in-left'}`}
            >
              <h3 className="text-2xl font-bold text-primary-glow mb-4">Languages & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {['HTML', 'CSS', 'Tailwind', 'JavaScript', 'React', 'Node.js', 'MySQL', 'Python'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-primary/20 text-primary-glow rounded-full border border-primary/30 hover:bg-primary/30 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div 
              id="certifications"
              data-animate
              className={`glass-card p-6 ${isVisible('certifications') ? 'slide-in-right visible' : 'slide-in-right'}`}
            >
              <h3 className="text-2xl font-bold text-primary-glow mb-4">Certifications</h3>
              <div className="space-y-3">
                <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                  <h4 className="font-semibold">Frontend Developer</h4>
                  <p className="text-muted-foreground">CodeAlpha - Online Internship Program</p>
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

export default Home;