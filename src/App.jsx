import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CloudExplanation from './components/CloudExplanation';
import JobInputForm from './components/JobInputForm';
import JobList from './components/JobList';
import SchedulerVisualizer from './components/SchedulerVisualizer';
import { scheduleJobs } from './utils/scheduler';

function App() {
  const [jobs, setJobs] = useState([
    { id: 'J1', deadline: 2, profit: 100 },
    { id: 'J2', deadline: 1, profit: 19 },
    { id: 'J3', deadline: 2, profit: 27 },
    { id: 'J4', deadline: 1, profit: 25 },
    { id: 'J5', deadline: 3, profit: 15 },
  ]);
  
  const [scheduleData, setScheduleData] = useState(null);

  const handleAddJob = (job) => {
    // Check if ID already exists, append a random number if so
    const newJob = { ...job };
    if (jobs.some(j => j.id === newJob.id)) {
      newJob.id = `${newJob.id}-${Math.floor(Math.random() * 100)}`;
    }
    setJobs([...jobs, newJob]);
    setScheduleData(null); // Reset visualization when data changes
  };

  const handleDeleteJob = (id) => {
    setJobs(jobs.filter(j => j.id !== id));
    setScheduleData(null);
  };

  const handleEditJob = (id, updatedFields) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, ...updatedFields } : j));
    setScheduleData(null);
  };

  const handleGenerateRandom = () => {
    const count = Math.floor(Math.random() * 4) + 4; // 4 to 7 jobs
    const newJobs = [];
    for (let i = 1; i <= count; i++) {
      newJobs.push({
        id: `R${Math.floor(Math.random() * 1000)}`,
        deadline: Math.floor(Math.random() * 5) + 1, // 1 to 5
        profit: Math.floor(Math.random() * 150) + 10, // 10 to 160
      });
    }
    setJobs(newJobs);
    setScheduleData(null);
  };

  const handleRunSimulation = () => {
    if (jobs.length === 0) return;
    const result = scheduleJobs(jobs);
    setScheduleData(result);
  };

  const handleResetSimulation = () => {
    setScheduleData(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-slate-200 font-sans flex flex-col selection:bg-indigo-500/30">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8">
        <CloudExplanation />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input & List */}
          <div className="lg:col-span-4 flex flex-col">
            <JobInputForm 
              onAddJob={handleAddJob} 
              onGenerateRandom={handleGenerateRandom} 
            />
            <JobList 
              jobs={jobs} 
              onDeleteJob={handleDeleteJob} 
              onEditJob={handleEditJob} 
            />
          </div>
          
          {/* Right Column: Visualization */}
          <div className="lg:col-span-8">
            <SchedulerVisualizer 
              scheduleData={scheduleData} 
              onRun={handleRunSimulation}
              onReset={handleResetSimulation}
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
