import React from 'react';

const RegisterScreen = ({ onLogin, onRegisterSuccess }) => {
  const handleRegister = () => {
    // Simulate successful registration
    onRegisterSuccess();
  };

  return (
    <div className="min-h-screen bg-[#f4ebe6] flex flex-col items-center justify-center px-6 py-10">
      {/* Logo */}
      <img src="/logo.png" alt="Mcbyte's Cafe" className="w-24 h-24 mb-6" />

      {/* Input Fields */}
      <div className="flex flex-col gap-4 mb-4">
        <input
          type="email"
          placeholder="Email"
          className="w-64 px-4 py-2 rounded-full bg-[#f4a825] text-black placeholder-black focus:outline-none"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-64 px-4 py-2 rounded-full bg-[#f4a825] text-black placeholder-black focus:outline-none"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-64 px-4 py-2 rounded-full bg-[#f4a825] text-black placeholder-black focus:outline-none"
        />
      </div>

      {/* Login Link */}
      <p className="text-sm mb-4">
        Already have an account?{' '}
        <button onClick={onLogin} className="text-blue-700 underline">
          Log in
        </button>
      </p>

      {/* Sign Up Button */}
      <button
        onClick={handleRegister}
        className="bg-[#f4a825] text-black px-8 py-2 rounded-full font-semibold hover:bg-[#e39500] transition"
      >
        Sign Up
      </button>
    </div>
  );
};

export default RegisterScreen;
