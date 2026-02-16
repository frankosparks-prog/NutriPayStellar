import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder, className = '', ...props }) => {
  return (
    <div className={`relative mb-6 ${className}`}>
      <label className="block text-cyan-300 text-sm font-bold mb-2 tracking-wider uppercase">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-gray-900/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors duration-300 placeholder-gray-500"
          {...props}
        />
        <div className="absolute inset-0 rounded-lg pointer-events-none border border-transparent peer-focus:border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]"></div>
      </div>
    </div>
  );
};

export default Input;
