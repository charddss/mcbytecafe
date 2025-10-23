import React from 'react';

const LoginScreen = ({ onSignUp, onLoginSuccess }) => {
  const handleLogin = () => {
    // Simulate successful login
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-[#f4ebe6] flex flex-col items-center justify-center p-6">
      {/* Logo */}
      <img src="/logo.png" alt="Mcbyte's Cafe" className="w-24 h-24 mb-6" />

      {/* Title */}
      <h1 className="text-xl font-bold mb-6">Log in</h1>

      {/* Input Fields */}
      <div className="flex flex-col gap-4 mb-4">
        <input
          type="email"
          placeholder="Email"
          className="w-60 px-4 py-2 rounded-full bg-[#f4a825] text-black placeholder-black focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-60 px-4 py-2 rounded-full bg-[#f4a825] text-black placeholder-black focus:outline-none"
        />
      </div>

      {/* Sign-up Link */}
      <p className="mb-4 text-sm">
        Don’t have an account?{' '}
        <button onClick={onSignUp} className="text-blue-700 underline">
          Sign Up
        </button>
      </p>

      {/* Login Button */}
      <button
        onClick={handleLogin}
        className="bg-[#f4a825] text-black px-6 py-2 rounded-full hover:bg-[#e39500] font-semibold transition"
      >
        Login
      </button>
    </div>
  );
};

export default LoginScreen;
