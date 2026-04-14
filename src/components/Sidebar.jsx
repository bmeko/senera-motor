import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <h1>Kinetic Admin</h1>
        <p className="subtitle">Fleet Management</p>
      </div>
      <nav className="nav-links">
        <NavLink to="/admin/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <span className="material-symbols-outlined">dashboard</span>
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/admin/inventory" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <span className="material-symbols-outlined">motorcycle</span>
          <span>Inventory</span>
        </NavLink>
        <NavLink to="/admin/dealers-directory" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <span className="material-symbols-outlined">group</span>
          <span>Dealers</span>
        </NavLink>
        <NavLink to="/admin/analytics" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <span className="material-symbols-outlined">analytics</span>
          <span>Analytics</span>
        </NavLink>
        <NavLink to="/sales" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <span className="material-symbols-outlined">payments</span>
          <span>Sales Demo</span>
        </NavLink>
      </nav>
      <div className="user-profile">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOsJ0BDwNEfb2s1pYO8o5j9JPR6AWBkl7jKyWytsH4MeP5cqubQddnxzB-f0b8zK5pgmvNYrpOIev7ytfEvYg-2H8Y2HSbDxziBH8eX31tMcYNRYtD9SNX8kp4anWTLju03CQN7WBfScG8SOtPfwBCQMshDiUTmMRbof4YKiIu36mssiUOCobfVdokv6uHDVmUa9BTPPOXkXefEooQ5N7lnDR3x7f9RKtJLb5lAMaae9nJr1NqlhqD0cEcifnF7OobYYvulrekXJw" alt="Profile" />
        <div>
          <p className="name">Alex Rivera</p>
          <p className="role">Fleet Administrator</p>
        </div>
      </div>
    </aside>
  );
}
