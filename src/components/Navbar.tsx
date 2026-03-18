import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="flex justify-between items-center py-6 px-8 md:px-16 border-b border-white/5 bg-bg-dark">
      <div className="text-xl font-bold tracking-tight">
        <span className="text-white">DEV.</span>
        <span className="text-brand-blue">PORTFOLIO</span>
      </div>
      <div className="flex space-x-8">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `text-sm font-medium pb-1 border-b-2 transition-colors ${
                isActive
                  ? 'border-brand-blue text-white'
                  : 'border-transparent text-text-secondary hover:text-white'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
