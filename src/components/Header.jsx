import React from 'react';
import { Cloud, Server } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-gray-800 border-b border-gray-700 py-4 px-6 flex items-center justify-between shadow-md">
      <div className="flex items-center space-x-3">
        <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-500/30">
          <Cloud className="w-6 h-6 text-indigo-400" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          Smart Job Scheduling
        </h1>
      </div>
      <div className="flex items-center space-x-4 text-sm text-gray-400">
        <div className="flex items-center space-x-1">
          <Server className="w-4 h-4" />
          <span>Cloud Compute Sim</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
