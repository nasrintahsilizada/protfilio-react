import React, { useState } from 'react';

export default function TopNav({ onToggleTheme, dark }) {
  return (
    <header className="topnav">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div style={{fontWeight:800}}>Yours</div>
        <nav className="linkrow" aria-label="main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>

      
      <div>
        <button
          onClick={onToggleTheme}
          style={{
            background: 'none',
            border: '1px solid',
            borderColor: dark ? '#666' : '#ccc',
            borderRadius: '6px',
            padding: '6px 12px',
            cursor: 'pointer',
            color: dark ? 'white' : 'black',
          }}
        >
          {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      
  
      </div>
    </header>
  );
}
