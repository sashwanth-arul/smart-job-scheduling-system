import React, { useState } from 'react';
import { Plus, Shuffle, Edit2, Check } from 'lucide-react';

const JobInputForm = ({ onAddJob, onGenerateRandom }) => {
  const [jobId, setJobId] = useState('');
  const [deadline, setDeadline] = useState('');
  const [profit, setProfit] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobId || !deadline || !profit) return;
    
    onAddJob({
      id: jobId,
      deadline: parseInt(deadline, 10),
      profit: parseFloat(profit),
    });

    setJobId('');
    setDeadline('');
    setProfit('');
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center">
        <Plus className="w-5 h-5 mr-2 text-indigo-400" />
        Add New Job
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Job ID (e.g., J1)</label>
          <input
            type="text"
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            placeholder="J1"
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Deadline (Slots)</label>
            <input
              type="number"
              min="1"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="1"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Profit ($)</label>
            <input
              type="number"
              min="1"
              value={profit}
              onChange={(e) => setProfit(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="100"
              required
            />
          </div>
        </div>

        <div className="pt-2 flex flex-col space-y-3">
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Job</span>
          </button>
          
          <button
            type="button"
            onClick={onGenerateRandom}
            className="w-full bg-gray-700 hover:bg-gray-600 text-gray-200 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2 border border-gray-600"
          >
            <Shuffle className="w-4 h-4" />
            <span>Generate Random Jobs</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobInputForm;
