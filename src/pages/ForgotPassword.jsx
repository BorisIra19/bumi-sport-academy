import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from "../components/ui/Navigation";

export default function ForgotPassword({ isLoggedIn, onLogout }) {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navigation isLoggedIn={isLoggedIn} onLogout={onLogout} />
      <div className="flex-1 flex items-center justify-center px-4 mt-16">
        <div className="w-full max-w-md bg-gray-800 bg-opacity-50 p-8 rounded-xl backdrop-blur-sm">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Reset Password</h2>
          <p className="text-gray-400 mb-6 text-center">Enter your email and we'll send you a reset link</p>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-2">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="your.email@example.com" />
            </div>
            <button className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold">Send Reset Link</button>
          </div>
          <button onClick={() => navigate('/login')} className="mt-4 w-full text-center text-purple-300 hover:text-purple-200 text-sm">Back to Login</button>
        </div>
      </div>
    </div>
  );
}

