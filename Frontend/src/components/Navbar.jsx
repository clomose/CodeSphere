import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="glass sticky top-0 z-50 px-8 py-4 border-b border-white/5 bg-opacity-80">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-2xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
          <Link to="/">CodeSphere</Link>
        </div>
        <div className="flex gap-8">
          <Link to="/" className="text-text-secondary hover:text-text-primary font-medium transition-colors">Problems</Link>
          <Link to="/about" className="text-text-secondary hover:text-text-primary font-medium transition-colors">About</Link>
        </div>
        <div>
          <button className="bg-gradient-to-r from-accent-primary to-accent-secondary text-white px-5 py-2 rounded-full font-semibold shadow-lg hover:opacity-90 transition-all transform hover:scale-105">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

