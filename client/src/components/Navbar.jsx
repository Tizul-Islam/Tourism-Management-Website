import React, { useContext, useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthProvider';
import toast from 'react-hot-toast';
import { Mountain, Sun, Moon, LogOut } from 'lucide-react';
import { Tooltip } from 'react-tooltip';

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const location = useLocation();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLogOut = () => {
    logOut()
      .then(() => toast.success('Logged out successfully!'))
      .catch((error) => toast.error(error.message));
  };

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = (
    <>
      <li><NavLink to="/" onClick={handleNavClick} className={({isActive}) => isActive ? "text-white font-medium" : "text-gray-400 hover:text-white transition-colors text-sm font-medium"}>Home</NavLink></li>
      <li><NavLink to="/all-spots" onClick={handleNavClick} className={({isActive}) => isActive ? "text-white font-medium" : "text-gray-400 hover:text-white transition-colors text-sm font-medium"}>All Tourist Spots</NavLink></li>
      {user && (
        <>
          <li><NavLink to="/add-spot" onClick={handleNavClick} className={({isActive}) => isActive ? "text-white font-medium" : "text-gray-400 hover:text-white transition-colors text-sm font-medium"}>Add Tourist Spot</NavLink></li>
          <li><NavLink to="/my-list" onClick={handleNavClick} className={({isActive}) => isActive ? "text-white font-medium" : "text-gray-400 hover:text-white transition-colors text-sm font-medium"}>My List</NavLink></li>
        </>
      )}
    </>
  );

  return (
    <div className="bg-bolt-dark py-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" onClick={handleNavClick} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#c58a3f] flex items-center justify-center shadow-lg">
              <Mountain className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-none font-serif">Explore Bangladesh</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 font-bold">Discover The Beauty</span>
            </div>
          </Link>
          
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center">
            <ul className="flex gap-8 items-center">
              {navLinks}
            </ul>
          </div>
          
          {/* Right Section */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
              className="text-gray-400 hover:text-white transition-colors"
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <div 
                  className="w-9 h-9 rounded-full bg-bolt-green overflow-hidden border-2 border-transparent hover:border-white transition-all cursor-pointer"
                  data-tooltip-id="user-tooltip"
                  data-tooltip-content={user.displayName || 'User'}
                  data-tooltip-place="bottom"
                >
                  <img src={user.photoURL || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&h=256&auto=format&fit=facearea&facepad=2"} alt="avatar" className="w-full h-full object-cover" />
                </div>
                <Tooltip id="user-tooltip" style={{ backgroundColor: '#293C35', borderRadius: '8px' }} />
                
                <button onClick={handleLogOut} className="text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1 text-sm font-medium">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-bolt-green hover:bg-[#1f7c50] text-white px-5 py-2 rounded-full text-sm font-bold shadow-md transition-colors">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <div className="dropdown dropdown-end lg:hidden">
              <div tabIndex={0} role="button" className="text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow-xl bg-bolt-dark text-white rounded-2xl w-52 border border-gray-700 gap-4">
                {navLinks}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
