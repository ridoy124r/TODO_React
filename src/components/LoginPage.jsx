import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    console.log('Login attempt:', { username, password, rememberMe });

  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-400 to-blue-200">
      <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-md">

        <h1 className="text-4xl font-bold text-gray-800 text-center mb-12">
          Login
        </h1>

        <div className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>


          <div className="relative">

            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-12 pr-12 py-4 bg-gray-100 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setShowPassword(!showPassword);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>

          </div>




          <button
            onClick={handleLogin}
            className="w-full py-4 bg-linear-to-r from-orange-300 via-orange-400 to-pink-400 text-white font-semibold text-lg rounded-xl hover:opacity-90 transition-opacity"
          >
            LOG IN
          </button>

        </div>

        <div className="mt-12 text-center text-gray-600">
          Not a member?{' '}
          <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
            Sign up now
          </button>
        </div>


      </div>
    </div>
  );
}

export default LoginForm;