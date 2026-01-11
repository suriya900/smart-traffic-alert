
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { UserReport, ReportType } from '../types';

interface Props {
  reports: UserReport[];
  onApprove: (id: string) => void;
  onDelete: (id: string) => void;
}

const AdminDashboard: React.FC<Props> = ({ reports, onApprove, onDelete }) => {
  const chartData = useMemo(() => {
    const counts = reports.reduce((acc, report) => {
      acc[report.type] = (acc[report.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [reports]);

  const colors = ['#f43f5e', '#f97316', '#eab308', '#3b82f6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Reports Management */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-tasks text-blue-400"></i> Pending Approvals
          </h2>
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {reports.filter(r => r.status === 'pending').length === 0 ? (
              <p className="text-slate-400 italic">No pending reports.</p>
            ) : (
              reports.filter(r => r.status === 'pending').map(report => (
                <div key={report.id} className="bg-slate-900 p-4 rounded-lg border border-slate-700 flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold uppercase text-blue-400">{report.type}</span>
                    <p className="text-sm mt-1">{report.description}</p>
                    <p className="text-[10px] text-slate-500 mt-2">By: {report.reporter} • @ {report.location.name}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => onApprove(report.id)}
                      className="p-2 bg-green-600 hover:bg-green-700 rounded text-xs"
                    >
                      Approve
                    </button>
                    <button 
                      onClick={() => onDelete(report.id)}
                      className="p-2 bg-red-600 hover:bg-red-700 rounded text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Analytics */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-chart-pie text-purple-400"></i> Traffic Analytics
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="count">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
