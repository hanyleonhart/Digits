'use client';

import React, { useState } from 'react';

interface InfoBoxProps {
  title: string;
  type: 'default' | 'removable' | 'collapsable' | 'loading';
}

export default function InfoBox({ title, type }: InfoBoxProps) {
  const [visible, setVisible] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  if (!visible) return null;

  const getColor = () => {
    switch (type) {
      case 'removable': return '#dff0d8';
      case 'collapsable': return '#ffeeba';
      case 'loading': return '#f8d7da';
      default: return '#f0f0f0';
    }
  };

  return (
    <div style={{ ...styles.box, background: getColor() }}>
      <div style={styles.header}>
        <strong>{title}</strong>
        <div>
          {type === 'collapsable' && (
            <button style={styles.btn} onClick={() => setCollapsed(!collapsed)}>▾</button>
          )}
          {type === 'removable' && (
            <button style={styles.btn} onClick={() => setVisible(false)}>×</button>
          )}
        </div>
      </div>
      {!collapsed && <p style={styles.body}>{type === 'loading' ? 'Loading...' : 'The body of the box'}</p>}
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  box: {
    padding: '15px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  body: {
    fontSize: '14px',
    marginTop: '10px',
  },
  btn: {
    border: 'none',
    background: 'transparent',
    fontSize: '16px',
    cursor: 'pointer',
  },
};