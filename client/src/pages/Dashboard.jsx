import { useState, useEffect } from "react";
import { getDashboardStats } from "../services/api";
import StatCard from "../components/StatCard";
import RequestCard from "../components/RequestCard";

/**
 * Dashboard Page
 *
 * Displays an overview for NGO coordinators.
 * Fetches dashboard stats on mount and shows:
 * - High-level statistics (Total Requests, Volunteers, High Priority)
 * - Activity feed of latest requests
 */
const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    // Refresh every minute
    const intervalId = setInterval(fetchStats, 60000);
    return () => clearInterval(intervalId);
  }, []);

  if (loading && !stats) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex justify-center items-center">
        <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-200">
          <p>{error}</p>
          <button onClick={fetchStats} className="mt-4 text-sm font-semibold hover:underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800">NGO Dashboard</h1>
            <p className="text-slate-500 mt-1">Real-time overview of support activities.</p>
          </div>
          <button
            onClick={fetchStats}
            className="flex items-center gap-2 text-sm text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            Refresh
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard
            label="Total Requests"
            value={stats.totalPatients}
            color="teal"
            icon={
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            }
          />
          <StatCard
            label="High Priority Cases"
            value={stats.highPriorityCount}
            color="red"
            icon={
               <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
               </svg>
            }
          />
           <StatCard
            label="Registered Volunteers"
            value={stats.totalVolunteers}
            color="emerald"
            icon={
               <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
               </svg>
            }
          />
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4">Latest Requests</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
             {stats.latestRequests && stats.latestRequests.length > 0 ? (
               <div className="divide-y divide-slate-100">
                  {stats.latestRequests.map((req) => (
                    <div key={req._id} className="p-2">
                       <RequestCard request={req} />
                    </div>
                  ))}
               </div>
             ) : (
                <div className="p-8 text-center text-slate-500">
                  No support requests yet.
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
