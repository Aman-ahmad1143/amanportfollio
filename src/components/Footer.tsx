const Footer = () => {
  return (
    <footer className="glass-card border-t border-border/20 py-8 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="fade-in">
            <h3 className="text-xl font-bold gradient-text mb-4">Portfolio</h3>
            <p className="text-muted-foreground">
              Skilled Web Developer dedicated to creating exceptional digital experiences.
            </p>
          </div>
          
          <div className="fade-in">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-muted-foreground hover:text-primary-glow transition-colors">
                About Me
              </a>
              <a href="#education" className="block text-muted-foreground hover:text-primary-glow transition-colors">
                Education
              </a>
              <a href="#skills" className="block text-muted-foreground hover:text-primary-glow transition-colors">
                Skills
              </a>
            </div>
          </div>
          
          <div className="fade-in">
            <h4 className="text-lg font-semibold mb-4">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'JavaScript', 'Python', 'MySQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm bg-primary/20 text-primary-glow rounded-full border border-primary/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/20 mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 Portfolio. Built with React & Vite. Designed for excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;