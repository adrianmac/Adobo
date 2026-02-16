import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-6">IT Manager</h1>
      <nav>
        <ul className="space-y-2">
          <li>
            <Link to="/" className="block py-2 px-4 rounded hover:bg-gray-700">Dashboard</Link>
          </li>
          <li>
            <Link to="/tickets" className="block py-2 px-4 rounded hover:bg-gray-700">Tickets</Link>
          </li>
          <li>
            <Link to="/assets" className="block py-2 px-4 rounded hover:bg-gray-700">Assets</Link>
          </li>
          <li>
            <Link to="/clients" className="block py-2 px-4 rounded hover:bg-gray-700">Clients</Link>
          </li>
          <li>
            <Link to="/billing" className="block py-2 px-4 rounded hover:bg-gray-700">Billing</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
