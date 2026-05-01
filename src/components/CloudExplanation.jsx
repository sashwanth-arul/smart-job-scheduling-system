import React from 'react';
import { Info } from 'lucide-react';

const CloudExplanation = () => {
  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 mb-6 backdrop-blur-sm">
      <div className="flex items-start space-x-3">
        <div className="bg-cyan-500/20 p-2 rounded-full flex-shrink-0 mt-1">
          <Info className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h3 className="text-lg font-medium text-gray-200 mb-2">Cloud Concept Integration</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            This system simulates cloud task scheduling where limited resources (represented as CPU time slots) 
            must be allocated efficiently to maximize profit and meet deadlines. By using a 
            <strong className="text-indigo-400 mx-1">Greedy Algorithm</strong>, 
            the scheduler prioritizes jobs with the highest profit margins, ensuring the cloud provider 
            maximizes revenue while fulfilling service level agreements (deadlines).
          </p>
        </div>
      </div>
    </div>
  );
};

export default CloudExplanation;
