export const scheduleJobs = (jobs) => {
  // Sort jobs by profit descending
  const sortedJobs = [...jobs].sort((a, b) => b.profit - a.profit);
  
  // Find maximum deadline to determine the number of time slots
  const maxDeadline = jobs.reduce((max, job) => Math.max(max, job.deadline), 0);
  
  // The schedule array, where index i represents the slot [i, i+1]
  const schedule = new Array(maxDeadline).fill(null);
  const simulationSteps = [];
  let totalProfit = 0;

  simulationSteps.push({
    type: 'INIT',
    message: 'Started scheduling. Jobs sorted by profit.',
    jobs: sortedJobs.map(j => ({ ...j })),
    schedule: [...schedule],
    maxDeadline
  });

  for (let i = 0; i < sortedJobs.length; i++) {
    const job = sortedJobs[i];
    let scheduled = false;
    
    simulationSteps.push({
      type: 'CONSIDER_JOB',
      jobId: job.id,
      message: `Considering Job ${job.id} (Profit: $${job.profit}, Deadline: ${job.deadline}). Searching for an available slot from t=${job.deadline} downwards.`,
      schedule: [...schedule]
    });

    // Find a free slot, starting from the last possible slot before the deadline
    // Slot index is 0-based. So a deadline of 2 means it can be scheduled at index 1 (time 1-2) or index 0 (time 0-1)
    for (let j = Math.min(maxDeadline, job.deadline) - 1; j >= 0; j--) {
      if (schedule[j] === null) {
        schedule[j] = job;
        totalProfit += job.profit;
        scheduled = true;
        
        simulationSteps.push({
          type: 'SCHEDULE_JOB',
          jobId: job.id,
          slotIndex: j,
          message: `Successfully scheduled Job ${job.id} at slot ${j} to ${j + 1}.`,
          schedule: [...schedule]
        });
        break;
      }
    }

    if (!scheduled) {
      simulationSteps.push({
        type: 'REJECT_JOB',
        jobId: job.id,
        message: `Failed to schedule Job ${job.id}. No available slots before its deadline.`,
        schedule: [...schedule]
      });
    }
  }

  simulationSteps.push({
    type: 'COMPLETE',
    message: `Scheduling complete. Total Profit: $${totalProfit}.`,
    schedule: [...schedule],
    totalProfit
  });

  return { schedule, simulationSteps, totalProfit };
};
