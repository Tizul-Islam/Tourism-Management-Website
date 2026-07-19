import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthProvider';
import toast from 'react-hot-toast';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub, FaEye, FaEyeSlash } from 'react-icons/fa';
import { LogIn } from 'lucide-react';

const Login = () => {
  const { signInUser, signInWithGoogle, signInWithGithub } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/';
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then(() => {
        toast.success('Login Successful!');
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error('Invalid email or password. Please try again.');
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then(() => {
        toast.success('Google Login Successful!');
        navigate(from, { replace: true });
      })
      .catch((error) => toast.error(error.message));
  };

  const handleGithubLogin = () => {
    signInWithGithub()
      .then(() => {
        toast.success('GitHub Login Successful!');
        navigate(from, { replace: true });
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
            <LogIn className="w-7 h-7 text-white" strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 font-serif text-center">Welcome Back</h2>
          <p className="text-gray-400 text-sm text-center">Sign in to continue your journey</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-gray-400 text-xs font-medium uppercase tracking-wider pl-1">Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="you@example.com" 
              className="w-full h-12 bg-white rounded-xl px-4 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bolt-green transition-all" 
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
                className="w-full h-12 bg-white rounded-xl pl-4 pr-12 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bolt-green transition-all" 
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
            <span className="text-[10px] text-gray-500 pl-1 mt-1">Min 6 chars, 1 uppercase & 1 lowercase.</span>
          </div>

          <button className="w-full h-12 bg-bolt-green hover:bg-[#1f7c50] text-white rounded-xl font-bold tracking-wide shadow-lg shadow-black/20 transition-all mt-2">
            Sign In
          </button>
        </form>

        <div className="flex items-center gap-4 my-8">
          <div className="h-px bg-gray-700 flex-1"></div>
          <span className="text-xs text-gray-500 uppercase font-medium">OR</span>
          <div className="h-px bg-gray-700 flex-1"></div>
        </div>

        <div className="flex gap-4">
          <button onClick={handleGoogleLogin} className="flex-1 h-12 bg-[#2d4036] hover:bg-[#344a3e] rounded-xl flex items-center justify-center gap-3 text-sm font-medium text-gray-300 transition-colors border border-gray-600/30">
            <FcGoogle size={20} /> Google
          </button>
          <button onClick={handleGithubLogin} className="flex-1 h-12 bg-[#2d4036] hover:bg-[#344a3e] rounded-xl flex items-center justify-center gap-3 text-sm font-medium text-gray-300 transition-colors border border-gray-600/30">
            <FaGithub size={20} className="text-white" /> GitHub
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-gray-400">
          Don't have an account? <Link to="/register" className="text-bolt-green font-semibold hover:text-white transition-colors">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
