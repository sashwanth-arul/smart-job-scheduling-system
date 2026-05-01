import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, FastForward, CheckCircle2, XCircle } from 'lucide-react';

const SchedulerVisualizer = ({ scheduleData, onRun, onReset }) => {
  const { schedule, simulationSteps, totalProfit } = scheduleData || {};
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSchedule, setCurrentSchedule] = useState([]);
  const [maxSlots, setMaxSlots] = useState(0);
  
  const timerRef = useRef(null);

  useEffect(() => {
    if (simulationSteps && simulationSteps.length > 0 && currentStepIndex === -1) {
      // Just loaded new data
      setMaxSlots(simulationSteps[0].maxDeadline || 0);
      setCurrentSchedule(new Array(simulationSteps[0].maxDeadline || 0).fill(null));
    }
  }, [simulationSteps, currentStepIndex]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= simulationSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1200); // 1.2s delay between steps for visual clarity
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, simulationSteps]);

  useEffect(() => {
    if (currentStepIndex >= 0 && simulationSteps) {
      const step = simulationSteps[currentStepIndex];
      if (step.schedule) {
        setCurrentSchedule(step.schedule);
      }
    }
  }, [currentStepIndex, simulationSteps]);

  const handlePlayPause = () => {
    if (!simulationSteps) {
      onRun();
      setCurrentStepIndex(0);
      setIsPlaying(true);
    } else if (currentStepIndex >= simulationSteps.length - 1) {
      setCurrentStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkip = () => {
    if (simulationSteps) {
      setIsPlaying(false);
      setCurrentStepIndex(simulationSteps.length - 1);
    } else {
      onRun();
      setTimeout(() => {
        setCurrentStepIndex(scheduleData?.simulationSteps?.length - 1 || 0);
      }, 100);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(-1);
    setCurrentSchedule([]);
    setMaxSlots(0);
    onReset();
  };

  const currentStep = simulationSteps ? simulationSteps[currentStepIndex] : null;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-200">Cloud Resource Timeline</h2>
        <div className="flex space-x-2">
          <button
            onClick={handlePlayPause}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm"
          >
            <Play className="w-4 h-4" />
            <span>{isPlaying ? 'Pause' : simulationSteps && currentStepIndex < simulationSteps.length - 1 ? 'Resume' : 'Run Simulation'}</span>
          </button>
          {simulationSteps && (
            <>
              <button
                onClick={handleSkip}
                className="flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-gray-200 px-3 py-2 rounded-lg transition-colors"
                title="Skip to end"
              >
                <FastForward className="w-4 h-4" />
              </button>
              <button
                onClick={handleReset}
                className="flex items-center justify-center bg-gray-700 hover:bg-red-900/50 hover:text-red-400 text-gray-200 px-3 py-2 rounded-lg transition-colors"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {/* Status Window */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mb-6 min-h-[100px] flex items-center justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            {currentStep ? (
              <motion.div
                key={currentStepIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center w-full"
              >
                <div className="flex items-center justify-center space-x-2 mb-2">
                  {currentStep.type === 'SCHEDULE_JOB' && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                  {currentStep.type === 'REJECT_JOB' && <XCircle className="w-5 h-5 text-red-400" />}
                  <span className={`text-sm font-semibold tracking-wide uppercase 
                    ${currentStep.type === 'SCHEDULE_JOB' ? 'text-green-400' : 
                      currentStep.type === 'REJECT_JOB' ? 'text-red-400' : 
                      currentStep.type === 'COMPLETE' ? 'text-indigo-400' : 'text-gray-400'}`}>
                    {currentStep.type.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-gray-300 text-base">{currentStep.message}</p>
                {currentStep.type === 'CONSIDER_JOB' && (
                  <div className="mt-2 text-xs text-yellow-400">
                    Checking slots backwards from {currentStep.jobId}'s deadline...
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="text-gray-500 text-sm flex flex-col items-center">
                <p>Add jobs and click "Run Simulation" to see the Greedy Algorithm in action.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Timeline Visualization */}
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-400 mb-3">Resource Allocation (Time Slots)</h3>
          
          {!simulationSteps && maxSlots === 0 ? (
            <div className="h-32 border border-dashed border-gray-700 rounded-lg flex items-center justify-center">
              <span className="text-gray-600 text-sm">Timeline will appear here</span>
            </div>
          ) : (
            <div className="overflow-x-auto pb-4">
              <div className="flex space-x-2 min-w-max">
                {Array.from({ length: Math.max(maxSlots, currentSchedule.length) }).map((_, i) => {
                  const job = currentSchedule[i];
                  const isConsidering = currentStep?.type === 'CONSIDER_JOB' && 
                                        currentStep.schedule[i] === null && 
                                        i < currentStep.schedule.length; // Simplified visual hint
                  const justScheduled = currentStep?.type === 'SCHEDULE_JOB' && currentStep.slotIndex === i;

                  return (
                    <div key={i} className="flex flex-col items-center">
                      <div className="text-xs text-gray-500 mb-1">t={i}-{i+1}</div>
                      <motion.div 
                        className={`w-24 h-32 rounded-lg border-2 flex flex-col items-center justify-center p-2 relative overflow-hidden transition-colors ${
                          job 
                            ? justScheduled 
                              ? 'bg-green-900/40 border-green-500' 
                              : 'bg-indigo-900/30 border-indigo-500/50'
                            : isConsidering 
                              ? 'bg-yellow-900/20 border-yellow-500/50 border-dashed'
                              : 'bg-gray-900 border-gray-700 border-dashed'
                        }`}
                        animate={{
                          scale: justScheduled ? [1, 1.05, 1] : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {job ? (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center w-full"
                          >
                            <div className="font-bold text-indigo-300 text-lg mb-1">{job.id}</div>
                            <div className="text-xs text-gray-400 mb-1">DL: {job.deadline}</div>
                            <div className="text-sm font-medium text-green-400">${job.profit}</div>
                          </motion.div>
                        ) : (
                          <div className="text-gray-600 text-xs">Empty</div>
                        )}
                        
                        {/* Scanning effect for consideration */}
                        {isConsidering && (
                          <motion.div 
                            className="absolute inset-0 bg-yellow-400/10"
                            animate={{ opacity: [0.1, 0.3, 0.1] }}
                            transition={{ repeat: Infinity, duration: 1 }}
                          />
                        )}
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Total Profit Display */}
        <div className="mt-6 bg-gray-900/50 border border-gray-700 rounded-lg p-4 flex justify-between items-center">
          <span className="text-gray-400 font-medium">Total Accumulated Profit:</span>
          <span className="text-2xl font-bold text-green-400">
            ${currentStep && currentStep.type === 'COMPLETE' ? currentStep.totalProfit : 
              currentSchedule.reduce((sum, job) => sum + (job ? job.profit : 0), 0)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SchedulerVisualizer;
