import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Edit2, Save, X } from 'lucide-react';

const JobList = ({ jobs, onDeleteJob, onEditJob }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ deadline: '', profit: '' });

  const startEdit = (job) => {
    setEditingId(job.id);
    setEditForm({ deadline: job.deadline, profit: job.profit });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ deadline: '', profit: '' });
  };

  const saveEdit = (id) => {
    onEditJob(id, {
      deadline: parseInt(editForm.deadline, 10),
      profit: parseFloat(editForm.profit)
    });
    setEditingId(null);
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg mt-6">
      <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center justify-between">
        <span>Job Queue</span>
        <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full">{jobs.length} Jobs</span>
      </h2>
      
      {jobs.length === 0 ? (
        <div className="text-center py-8 text-gray-500 text-sm">
          No jobs in the queue. Add some to get started.
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-xs font-medium text-gray-500 mb-2 px-2">
            <div className="col-span-3">ID</div>
            <div className="col-span-3">Deadline</div>
            <div className="col-span-3">Profit</div>
            <div className="col-span-3 text-right">Actions</div>
          </div>
          
          <AnimatePresence>
            {jobs.map((job) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-gray-900 border border-gray-700/50 rounded-lg p-3 grid grid-cols-12 gap-2 items-center text-sm group hover:border-indigo-500/30 transition-colors"
              >
                <div className="col-span-3 font-medium text-indigo-300">{job.id}</div>
                
                {editingId === job.id ? (
                  <>
                    <div className="col-span-3">
                      <input 
                        type="number" 
                        value={editForm.deadline}
                        onChange={(e) => setEditForm({...editForm, deadline: e.target.value})}
                        className="w-full bg-gray-800 border border-indigo-500/50 rounded px-2 py-1 text-xs text-white"
                      />
                    </div>
                    <div className="col-span-3">
                      <input 
                        type="number" 
                        value={editForm.profit}
                        onChange={(e) => setEditForm({...editForm, profit: e.target.value})}
                        className="w-full bg-gray-800 border border-indigo-500/50 rounded px-2 py-1 text-xs text-white"
                      />
                    </div>
                    <div className="col-span-3 flex justify-end space-x-2">
                      <button onClick={() => saveEdit(job.id)} className="text-green-400 hover:text-green-300"><Save className="w-4 h-4" /></button>
                      <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-300"><X className="w-4 h-4" /></button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-span-3 text-gray-300">{job.deadline}</div>
                    <div className="col-span-3 text-green-400 font-medium">${job.profit}</div>
                    <div className="col-span-3 flex justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(job)} className="text-gray-400 hover:text-indigo-400 transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => onDeleteJob(job.id)} className="text-gray-400 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default JobList;
