import React from 'react';

const Select = ({ label, options, value, onChange, className = '', ...props }) => {
  return (
    <div className={`relative mb-6 ${className}`}>
      <label className="block text-cyan-300 text-sm font-bold mb-2 tracking-wider uppercase">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          className="w-full bg-gray-900/50 text-white border border-gray-700 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors duration-300"
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
        <div className="absolute inset-0 rounded-lg pointer-events-none border border-transparent peer-focus:border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]"></div>
      </div>
    </div>
  );
};

export default Select;
