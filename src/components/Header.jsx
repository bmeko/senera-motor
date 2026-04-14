import React from 'react';

export default function Header({ title }) {
  return (
    <header className="header">
      <div className="title">{title}</div>
      <div className="header-actions">
        <div className="search-bar">
          <span className="material-symbols-outlined icon">search</span>
          <input type="text" placeholder="Search fleet or dealers..." />
        </div>
        <button className="material-symbols-outlined" style={{color: 'var(--tertiary)', border: 'none', background: 'transparent', cursor: 'pointer'}}>notifications</button>
        <button className="material-symbols-outlined" style={{color: 'var(--tertiary)', border: 'none', background: 'transparent', cursor: 'pointer'}}>help_outline</button>
      </div>
    </header>
  );
}
