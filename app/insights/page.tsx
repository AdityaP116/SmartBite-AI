"use client";

import { useRouter } from "next/navigation";
import { useHistory } from "@/hooks/useHistory";
import { ChevronLeft, TrendingUp, TrendingDown, Clock, Lightbulb, PieChart } from "lucide-react";

export default function Insights() {
  const router = useRouter();
  const { history, stats } = useHistory();

  const total = stats.healthy + stats.unhealthy;
  const healthyPercent = total > 0 ? Math.round((stats.healthy / total) * 100) : 0;

  return (
    <div className="flex flex-col flex-1 p-6 space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => router.back()}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 active:scale-90 transition-transform"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-xl font-bold">Your Eating Insights</h1>
          <p className="text-sm text-slate-500">Track your progress and patterns</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-3xl bg-success/10 border border-success/20 flex flex-col space-y-1">
          <div className="flex items-center space-x-2 text-success font-bold text-sm">
            <TrendingUp size={16} />
            <span>Healthy</span>
          </div>
          <div className="text-3xl font-black text-success">{stats.healthy}</div>
          <div className="text-xs text-slate-500">Choices made</div>
        </div>
        <div className="p-4 rounded-3xl bg-danger/10 border border-danger/20 flex flex-col space-y-1">
          <div className="flex items-center space-x-2 text-danger font-bold text-sm">
            <TrendingDown size={16} />
            <span>Unhealthy</span>
          </div>
          <div className="text-3xl font-black text-danger">{stats.unhealthy}</div>
          <div className="text-xs text-slate-500">Choices made</div>
        </div>
      </div>

      {/* Dynamic Insight Card */}
      <div className="p-6 rounded-3xl glass shadow-sm border border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-center space-x-2 text-primary">
          <Lightbulb size={24} />
          <h2 className="font-bold text-lg">Smart Insight</h2>
        </div>
        {total === 0 ? (
          <p className="text-slate-500">Start making choices to see your patterns.</p>
        ) : (
          <div className="space-y-4">
            <p className="text-slate-600 dark:text-slate-400">
              {stats.unhealthy > stats.healthy 
                ? "You tend to choose unhealthy food in the evening. Try planning lighter meals during that time."
                : "You're on a great streak! Keep choosing nutrient-rich foods to maintain your energy levels."}
            </p>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden flex">
              <div 
                className="bg-success h-full transition-all duration-1000" 
                style={{ width: `${healthyPercent}%` }}
              ></div>
              <div 
                className="bg-danger h-full transition-all duration-1000" 
                style={{ width: `${100 - healthyPercent}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
               <span>{healthyPercent}% Healthy</span>
               <span>{100 - healthyPercent}% Unhealthy</span>
            </div>
          </div>
        )}
      </div>

      {/* Recent Decisions List */}
      <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-1">
           <h2 className="text-lg font-black uppercase tracking-tight text-slate-400">Recent Decisions</h2>
           <Clock size={16} className="text-slate-300" />
        </div>
        
        {history.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300 py-12">
            <PieChart size={64} strokeWidth={1} className="opacity-20 mb-4" />
            <p>No decision history yet</p>
          </div>
        ) : (
          <div className="space-y-3 overflow-y-auto pr-2 pb-6">
            {history.map((item) => (
              <div 
                key={item.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm"
              >
                <div className="flex items-center space-x-3 text-left">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.isHealthy ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className={`text-xs ${item.isHealthy ? 'text-success' : 'text-danger'} font-medium`}>
                      {item.isHealthy ? "Healthy" : item.accepted ? "Switched to Healthy" : "Ignored Warning"}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-400">
                  {new Date(item.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
