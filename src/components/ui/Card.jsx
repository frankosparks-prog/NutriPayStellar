import React from 'react';

const Card = ({ children, className = '', title }) => {
  return (
    <div className={`relative bg-gray-900/60 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 shadow-2xl overflow-hidden ${className}`}>
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {title && (
        <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-800 pb-2 flex items-center">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            {title}
          </span>
        </h3>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Card;
