import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Circle, Clock, Sparkles } from 'lucide-react';

const initialTasks = [
  {
    id: 1,
    title: 'Design critique recap',
    time: 'Friday, 2:00 PM',
    priority: 'Low',
    completed: false,
  },
  {
    id: 2,
    title: 'Ship portfolio case study',
    time: 'Today, 4:30 PM',
    priority: 'High',
    completed: false,
  },
  {
    id: 3,
    title: 'Database schema checkpoint',
    time: 'Tomorrow, 10:00 AM',
    priority: 'Medium',
    completed: false,
  },
];

const PriorityQueue = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    setTasks(tasks.map((task) => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const getPriorityBadgeStyle = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 text-rose-500 border border-rose-200/80 font-bold';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 border border-amber-200/80 font-bold';
      case 'Low':
      default:
        return 'bg-slate-100 text-slate-600 border border-slate-300/80 font-semibold';
    }
  };

  return (
    <div className="bg-cool-gray rounded-3xl p-6 md:p-7 border border-sky-100 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.05)] transition-all duration-300 hover:shadow-[0_16px_32px_-8px_rgba(15,23,42,0.07)] hover:border-amber-200/40 mb-8">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-teal-600 block mb-0.5">
            MISSION CONTROL
          </span>
          <h3 className="text-xl md:text-2xl font-black text-charcoal tracking-tight">
            Priority queue
          </h3>
        </div>
        <button 
          title="Open full queue"
          className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-charcoal hover:bg-white hover:border-amber-300/50 transition-all duration-200 shadow-sm"
        >
          <ArrowUpRight size={20} strokeWidth={2.2} />
        </button>
      </div>

      {/* Task Queue List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 cursor-pointer group ${
              task.completed 
                ? 'bg-slate-50/70 border-slate-200/60 opacity-60' 
                : 'bg-white border-slate-200/70 hover:border-amber-300/50 hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 hover:translate-x-1'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <button 
                className="text-slate-400 group-hover:text-amber-500 transition-colors flex-shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleTask(task.id);
                }}
              >
                {task.completed ? (
                  <CheckCircle2 size={20} className="text-teal-500 fill-teal-50" />
                ) : (
                  <Circle size={20} />
                )}
              </button>
              <div>
                <h4 className={`text-sm md:text-base font-bold transition-colors ${
                  task.completed ? 'line-through text-slate-400' : 'text-charcoal group-hover:text-sky-800'
                }`}>
                  {task.title}
                </h4>
                <p className="text-xs text-slate-muted font-medium flex items-center gap-1.5 mt-0.5">
                  <Clock size={12} className="text-slate-400" />
                  {task.time}
                </p>
              </div>
            </div>

            <span className={`px-3.5 py-1 rounded-xl text-xs tracking-wide transition-all ${getPriorityBadgeStyle(task.priority)}`}>
              {task.priority}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default PriorityQueue;
