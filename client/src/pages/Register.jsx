import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthProvider';
import toast from 'react-hot-toast';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaEye, FaEyeSlash } from 'react-icons/fa';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const { createUser, updateUserProfile, logOut, signInWithGoogle, signInWithGithub } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    // const photo = form.photo.value; // Removing photo URL to keep it perfectly aligned with screenshot
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }
    if (!/[A-Z]/.test(password)) {
      toast.error('Password must contain at least one uppercase letter.');
      return;
    }
    if (!/[a-z]/.test(password)) {
      toast.error('Password must contain at least one lowercase letter.');
      return;
    }

    createUser(email, password)
      .then(() => {
        updateUserProfile(name, "")
          .then(() => {
            logOut().then(() => {
              toast.success('Registration Successful! Please login.');
              navigate('/login');
            });
          })
          .catch((error) => toast.error(error.message));
      })
      .catch((error) => toast.error(error.message));
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then(() => {
        toast.success('Google Login Successful!');
        navigate('/');
      })
      .catch((error) => toast.error(error.message));
  };

  const handleGithubLogin = () => {
    signInWithGithub()
      .then(() => {
        toast.success('GitHub Login Successful!');
        navigate('/');
      })
      .catch((error) => toast.error(error.message));
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-80px)] bg-gradient-to-br from-green-50/50 via-white to-orange-50/50 p-4 relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-green-200/40 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-orange-200/30 rounded-full blur-[100px] -z-10"></div>

      <div className="w-full max-w-[440px] bg-bolt-dark rounded-[32px] shadow-2xl p-10 mt-10 mb-20 relative z-10 border border-gray-700/50">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#c58a3f] flex items-center justify-center mb-6 shadow-lg shadow-black/20">
            <UserPlus className="w-7 h-7 text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 font-serif text-center">Create Account</h2>
          <p className="text-gray-400 text-sm text-center">Join the Explore Bangladesh community</p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider pl-1">Full Name</label>
            <input 
              type="text" 
              name="name" 
              placeholder="Your name" 
              className="w-full h-11 bg-white rounded-xl px-4 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bolt-green transition-all" 
              required 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider pl-1">Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="you@example.com" 
              className="w-full h-11 bg-white rounded-xl px-4 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bolt-green transition-all" 
              required 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider pl-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                name="password" 
                placeholder="••••••••" 
                className="w-full h-11 bg-white rounded-xl pl-4 pr-12 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bolt-green transition-all" 
                required 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <span className="text-[10px] text-gray-500 pl-1">Min 6 chars, 1 uppercase & 1 lowercase.</span>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider pl-1">Confirm Password</label>
            <div className="relative">
              <input 
                type={showConfirmPassword ? "text" : "password"} 
                name="confirmPassword" 
                placeholder="••••••••" 
                className="w-full h-11 bg-white rounded-xl pl-4 pr-12 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bolt-green transition-all" 
                required 
              />
              <button 
                type="button" 
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button className="w-full h-12 bg-bolt-green hover:bg-[#1f7c50] text-white rounded-xl font-bold tracking-wide shadow-lg shadow-black/20 transition-all mt-2">
            Create Account
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="h-px bg-gray-700 flex-1"></div>
          <span className="text-xs text-gray-500 uppercase font-medium">OR</span>
          <div className="h-px bg-gray-700 flex-1"></div>
        </div>

        <div className="flex gap-4">
          <button onClick={handleGoogleLogin} className="flex-1 h-11 bg-[#2d4036] hover:bg-[#344a3e] rounded-xl flex items-center justify-center gap-3 text-sm font-medium text-gray-300 transition-colors border border-gray-600/30">
            <FcGoogle size={20} /> Google
          </button>
          <button onClick={handleGithubLogin} className="flex-1 h-11 bg-[#2d4036] hover:bg-[#344a3e] rounded-xl flex items-center justify-center gap-3 text-sm font-medium text-gray-300 transition-colors border border-gray-600/30">
            <FaGithub size={20} className="text-white" /> GitHub
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-gray-400">
          Already have an account? <Link to="/login" className="text-bolt-green font-semibold hover:text-white transition-colors">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
