import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { getTickets, getAssets } from '../api';

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    getTickets().then(res => setTickets(res.data));
    getAssets().then(res => setAssets(res.data));
  }, []);

  const openTickets = tickets.filter(t => t.status === 'Open').length;
  const assignedAssets = assets.filter(a => a.status === 'Assigned').length;

  return (
    <Layout>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Open Tickets</h3>
          <p className="text-3xl font-bold text-blue-600">{openTickets}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Assets</h3>
          <p className="text-3xl font-bold text-green-600">{assets.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Assigned Assets</h3>
          <p className="text-3xl font-bold text-purple-600">{assignedAssets}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Pending Requests</h3>
          <p className="text-3xl font-bold text-orange-600">
            {tickets.filter(t => t.status === 'Pending').length}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tickets.slice(0, 5).map(ticket => (
                <tr key={ticket.id}>
                  <td className="px-6 py-4 whitespace-nowrap">{ticket.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{ticket.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${ticket.status === 'Open' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {ticket.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
