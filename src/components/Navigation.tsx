import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold gradient-text">
            Portfolio
          </Link>
          
          <div className="flex space-x-8">
            <Link
              to="/"
              className={`text-lg font-medium transition-all duration-300 hover:text-primary-glow ${
                location.pathname === '/' ? 'text-primary border-b-2 border-primary' : 'text-foreground'
              }`}
            >
              Home
            </Link>
            <Link
              to="/skills"
              className={`text-lg font-medium transition-all duration-300 hover:text-primary-glow ${
                location.pathname === '/skills' ? 'text-primary border-b-2 border-primary' : 'text-foreground'
              }`}
            >
              Skills & Projects
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;