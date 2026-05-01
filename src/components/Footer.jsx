import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-6 text-center mt-12">
      <p className="text-gray-400 text-sm">
        Smart Job Scheduling System &copy; {new Date().getFullYear()}
      </p>
      <p className="text-gray-500 text-xs mt-2">
        Simulating cloud task allocation to maximize profit and meet deadlines.
      </p>
    </footer>
  );
};

export default Footer;
